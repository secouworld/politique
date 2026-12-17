"use strict";

const tableBody = document.querySelector("#leaders");
const searchInput = document.querySelector("#search");
const coverage = document.querySelector("#coverage");
const resultCount = document.querySelector("#result-count");
const error = document.querySelector("#error");
let leaders = [];

function render() {
  const query = searchInput.value.trim().toLocaleLowerCase("fr");
  const visible = leaders.filter((leader) =>
    `${leader.person} ${leader.officeTitle} ${leader.periodLabel}`.toLocaleLowerCase("fr").includes(query)
  );

  tableBody.replaceChildren(...visible.map((leader) => {
    const row = document.createElement("tr");
    const person = document.createElement("td");
    const title = document.createElement("td");
    const period = document.createElement("td");
    const precision = document.createElement("td");
    const sources = document.createElement("td");

    person.textContent = leader.person;
    title.textContent = leader.officeTitle;
    period.textContent = leader.periodLabel;
    precision.textContent = leader.startDate
      ? `Début ${leader.startDatePrecision || "précis"}; fin ${leader.endDate ? "précise" : "à vérifier"}`
      : leader.datePrecision === "year_only" ? "Année seulement" : "À vérifier";
    leader.sources.forEach((source, index) => {
      if (index > 0) sources.append(document.createTextNode(" · "));
      const link = document.createElement("a");
      link.href = source.url;
      link.textContent = index === 0 ? "Élysée" : "Biographie";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      sources.append(link);
    });

    row.append(person, title, period, precision, sources);
    return row;
  }));
  resultCount.textContent = `${visible.length} entrée${visible.length === 1 ? "" : "s"} affichée${visible.length === 1 ? "" : "s"}`;
}

fetch("data/leaders.json")
  .then((response) => {
    if (!response.ok) throw new Error(`Chargement des données impossible (${response.status}).`);
    return response.json();
  })
  .then((data) => {
    leaders = data.leaders;
    coverage.textContent = `Corpus partiel — ${data.metadata.country}. ${data.metadata.limitations.join(" ")}`;
    render();
  })
  .catch((cause) => {
    error.hidden = false;
    error.textContent = `${cause.message} Lancez la page depuis un serveur HTTP local.`;
  });

searchInput.addEventListener("input", render);
