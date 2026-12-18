"use strict";

const tableBody = document.querySelector("#leaders");
const searchInput = document.querySelector("#search");
const countrySelect = document.querySelector("#country");
const yearFromInput = document.querySelector("#year-from");
const yearToInput = document.querySelector("#year-to");
const clearFiltersButton = document.querySelector("#clear-filters");
const exportCsvButton = document.querySelector("#export-csv");
const coverage = document.querySelector("#coverage");
const resultCount = document.querySelector("#result-count");
const error = document.querySelector("#error");
let leaders = [];
let visibleLeaders = [];

function csvCell(value) {
  let text = String(value ?? "");
  if (/^[\t\r\n ]*[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replaceAll('"', '""')}"`;
}

function downloadVisibleCsv() {
  if (visibleLeaders.length === 0) return;

  const rows = [
    ["Pays", "Titulaire", "Fonction", "Période source", "Précision", "Statut", "Sources"],
    ...visibleLeaders.map((leader) => [
      leader.country || leader._countryName || "Pays non précisé",
      leader.person,
      leader.officeTitle,
      leader.periodLabel,
      leader.datePrecision === "year_only" ? "Année seulement" : leader.datePrecision || "À vérifier",
      leader.status || "",
      leader.sources.map((source) => `${source.title || "Source"}: ${source.url}`).join(" | "),
    ]),
  ];
  const csv = `\uFEFF${rows.map((row) => row.map(csvCell).join(",")).join("\r\n")}\r\n`;
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `politique-dirigeants-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function getYears(leader) {
  if (Number.isInteger(leader.startYear) || Number.isInteger(leader.endYear)) {
    return { start: leader.startYear ?? null, end: leader.endYear ?? null };
  }
  const years = [...leader.periodLabel.matchAll(/\b(?:18|19|20)\d{2}\b/g)]
    .map((match) => Number(match[0]));
  return years.length
    ? { start: years[0], end: years.at(-1) }
    : { start: null, end: null };
}

function populateCountryFilter() {
  const countries = [...new Map(
    leaders.map((leader) => {
      const code = leader.countryCode || leader._countryCode || "";
      const name = leader.country || leader._countryName || "Pays non précisé";
      return [code || name, { code, name }];
    })
  ).values()].sort((a, b) => a.name.localeCompare(b.name, "fr"));

  for (const country of countries) {
    const option = document.createElement("option");
    option.value = country.code || country.name;
    option.textContent = country.name;
    countrySelect.append(option);
  }
}

function render() {
  const query = searchInput.value.trim().toLocaleLowerCase("fr");
  const country = countrySelect.value;
  const yearFrom = yearFromInput.value ? Number(yearFromInput.value) : null;
  const yearTo = yearToInput.value ? Number(yearToInput.value) : null;

  visibleLeaders = leaders.filter((leader) => {
    const countryCode = leader.countryCode || leader._countryCode || "";
    const countryName = leader.country || leader._countryName || "Pays non précisé";
    if (country && country !== (countryCode || countryName)) return false;
    const searchable = `${countryName} ${leader.person} ${leader.officeTitle} ${leader.periodLabel}`
      .toLocaleLowerCase("fr");
    if (query && !searchable.includes(query)) return false;

    const years = getYears(leader);
    if (yearFrom !== null && (years.end === null || years.end < yearFrom)) return false;
    if (yearTo !== null && (years.start === null || years.start > yearTo)) return false;
    return true;
  });

  tableBody.replaceChildren(...visibleLeaders.map((leader) => {
    const row = document.createElement("tr");
    const countryCell = document.createElement("td");
    const personCell = document.createElement("td");
    const titleCell = document.createElement("td");
    const periodCell = document.createElement("td");
    const precisionCell = document.createElement("td");
    const sourcesCell = document.createElement("td");

    countryCell.textContent = leader.country || leader._countryName || "Pays non précisé";
    personCell.textContent = leader.person;
    titleCell.textContent = leader.officeTitle;
    periodCell.textContent = leader.periodLabel;
    precisionCell.textContent = leader.datePrecision === "year_only"
      ? "Année seulement"
      : leader.startDate || leader.endDate
        ? "Date partielle ou exacte (voir source)"
        : "À vérifier";

    leader.sources.forEach((source, index) => {
      if (index > 0) sourcesCell.append(document.createTextNode(" · "));
      const link = document.createElement("a");
      link.href = source.url;
      link.textContent = source.title || (index === 0 ? "Source officielle" : "Source");
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      sourcesCell.append(link);
    });

    row.append(countryCell, personCell, titleCell, periodCell, precisionCell, sourcesCell);
    return row;
  }));
  resultCount.textContent = `${visibleLeaders.length} entrée${visibleLeaders.length === 1 ? "" : "s"} affichée${visibleLeaders.length === 1 ? "" : "s"} sur ${leaders.length}`;
  exportCsvButton.disabled = visibleLeaders.length === 0;
}

async function loadCorpora() {
  const files = ["data/leaders.json", "data/uk-prime-ministers.json"];
  const responses = await Promise.all(files.map(async (file) => {
    const response = await fetch(file);
    if (!response.ok) throw new Error(`Chargement impossible pour ${file} (${response.status}).`);
    return response.json();
  }));

  leaders = responses.flatMap((data) => data.leaders.map((leader) => ({
    ...leader,
    _countryName: leader.country || data.metadata.country,
    _countryCode: leader.countryCode || data.metadata.countryCode,
  }))).sort((a, b) => {
    const aYear = getYears(a).start ?? Number.POSITIVE_INFINITY;
    const bYear = getYears(b).start ?? Number.POSITIVE_INFINITY;
    return aYear - bYear || a._countryName.localeCompare(b._countryName, "fr");
  });
  if (leaders.length === 0) throw new Error("Aucune entrée de chronologie n’a été chargée.");

  populateCountryFilter();
  coverage.textContent = [
    `Deux corpus nationaux partiels : France (${responses[0].leaders.length} entrées de l’index de l’Élysée)`,
    `et Royaume-Uni (${responses[1].leaders.length} mandats de Premier ministre listés par GOV.UK).`,
    "Les deux sources donnent principalement des années; aucun jour exact n’est déduit."
  ].join(" ");
  render();
}

for (const input of [searchInput, countrySelect, yearFromInput, yearToInput]) {
  input.addEventListener("input", render);
  input.addEventListener("change", render);
}
clearFiltersButton.addEventListener("click", () => {
  searchInput.value = "";
  countrySelect.value = "";
  yearFromInput.value = "";
  yearToInput.value = "";
  render();
});
exportCsvButton.addEventListener("click", downloadVisibleCsv);

loadCorpora().catch((cause) => {
  error.hidden = false;
  error.textContent = `${cause.message} Lancez la page depuis un serveur HTTP local.`;
});
