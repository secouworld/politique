#!/usr/bin/env python3
"""Import the GOV.UK past-prime-ministers index as year-precision records."""

from __future__ import annotations

import argparse
import datetime as dt
import html
import json
import re
import sys
import urllib.error
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

SOURCE_URL = "https://www.gov.uk/government/history/past-prime-ministers"
OGL_URL = "https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/"


def clean(value: str) -> str:
    return re.sub(r"\s+", " ", html.unescape(value)).strip()


class PrimeMinisterParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.cards: list[dict[str, object]] = []
        self.card: dict[str, object] | None = None
        self.depth = 0
        self.mode: str | None = None
        self.buffer: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attributes = dict(attrs)
        classes = (attributes.get("class") or "").split()
        if tag == "div" and self.card is None and "gem-c-image-card" in classes:
            self.card = {"name": "", "periods": [], "url": None}
            self.depth = 1
            return
        if self.card is None:
            return
        if tag == "div":
            self.depth += 1
        if tag == "h3":
            self.mode = "name"
            self.buffer = []
        elif tag == "li":
            self.mode = "period"
            self.buffer = []
        elif tag == "a":
            href = attributes.get("href") or ""
            if (
                self.card["url"] is None
                and href.startswith("/government/history/past-prime-ministers/")
            ):
                self.card["url"] = href

    def handle_data(self, data: str) -> None:
        if self.mode is not None:
            self.buffer.append(data)

    def handle_endtag(self, tag: str) -> None:
        if self.card is None:
            return
        if tag == "h3" and self.mode == "name":
            self.card["name"] = clean("".join(self.buffer))
            self.mode = None
            self.buffer = []
        elif tag == "li" and self.mode == "period":
            period = clean("".join(self.buffer))
            if period:
                periods = self.card["periods"]
                assert isinstance(periods, list)
                periods.append(period)
            self.mode = None
            self.buffer = []
        elif tag == "div":
            self.depth -= 1
            if self.depth == 0:
                if self.card["name"] and self.card["periods"]:
                    self.cards.append(self.card)
                self.card = None


def slug(value: str) -> str:
    value = value.lower().replace("'", "")
    value = re.sub(r"[^a-z0-9]+", "-", value).strip("-")
    return value


def import_records(date: str) -> dict[str, object]:
    request = urllib.request.Request(
        SOURCE_URL,
        headers={"User-Agent": "Secouworld-political-history-catalogue/1.0"},
    )
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            if response.status != 200:
                raise RuntimeError(f"GOV.UK returned HTTP {response.status}")
            page = response.read().decode("utf-8")
    except (urllib.error.URLError, TimeoutError, UnicodeDecodeError) as error:
        raise RuntimeError(f"Unable to read the official GOV.UK source: {error}") from error

    parser = PrimeMinisterParser()
    parser.feed(page)
    if not parser.cards:
        raise RuntimeError("No Prime Minister records were parsed; output was not changed.")

    leaders: list[dict[str, object]] = []
    for card in parser.cards:
        name = str(card["name"])
        periods = card["periods"]
        assert isinstance(periods, list)
        biography_path = card["url"]
        for period in periods:
            match = re.search(r"(?P<start>\d{4})\s+to\s+(?P<end>\d{4})", period)
            if not match:
                raise RuntimeError(f"Unrecognized source period for {name}: {period}")
            start_year = int(match.group("start"))
            end_year = int(match.group("end"))
            identifier = f"gb-pm-{slug(name)}-{start_year}-{end_year}"
            sources = [
                {
                    "role": "official_index",
                    "title": "GOV.UK — Past Prime Ministers",
                    "url": SOURCE_URL,
                }
            ]
            if biography_path:
                sources.append(
                    {
                        "role": "official_biography",
                        "title": f"GOV.UK — {name}",
                        "url": f"https://www.gov.uk{biography_path}",
                    }
                )
            party = re.sub(r"\s+\d{4}\s+to\s+\d{4}\s*$", "", period).strip()
            notes = (
                "The source provides years, not exact appointment or departure dates. "
                "This is a head-of-government entry, not a head-of-state entry."
            )
            if party:
                notes += f" Party label transcribed from the source: {party}."
            leaders.append(
                {
                    "id": identifier,
                    "country": "United Kingdom",
                    "countryCode": "GB",
                    "person": name,
                    "officeTitle": "Prime Minister of the United Kingdom",
                    "periodLabel": period,
                    "startDate": None,
                    "endDate": None,
                    "startYear": start_year,
                    "endYear": end_year,
                    "datePrecision": "year_only",
                    "status": "historical_year_range",
                    "sources": sources,
                    "notes": notes,
                }
            )

    leaders.sort(key=lambda item: (item["startYear"], item["person"]))
    if len({item["id"] for item in leaders}) != len(leaders):
        raise RuntimeError("Duplicate record IDs found; output was not changed.")
    return {
        "metadata": {
            "country": "United Kingdom",
            "countryCode": "GB",
            "countryFormation": None,
            "countryFormationNote": (
                "No single formation date is asserted. The UK's constitutional history "
                "includes multiple unions and territorial changes."
            ),
            "scope": (
                "GOV.UK's past Prime Ministers index. This documents heads of government, "
                "not monarchs or all heads of state."
            ),
            "completeness": "partial",
            "officialIndex": SOURCE_URL,
            "datePrecision": "year_only",
            "checkedOn": date,
            "reuseLicence": "Open Government Licence v3.0",
            "reuseLicenceUrl": OGL_URL,
            "limitations": [
                "The official list supplies year ranges, not exact start and end dates.",
                "The source is a list of Prime Ministers, not a complete list of UK leaders or heads of state.",
                "The entry for the serving government is not inferred from a past-officeholder list.",
            ],
        },
        "leaders": leaders,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--output",
        type=Path,
        default=Path(__file__).resolve().parents[1] / "data" / "uk-prime-ministers.json",
    )
    parser.add_argument("--checked-on", default=dt.date.today().isoformat())
    args = parser.parse_args()
    try:
        data = import_records(args.checked_on)
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(
            json.dumps(data, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )
    except (OSError, RuntimeError) as error:
        print(f"Import failed: {error}", file=sys.stderr)
        return 1
    print(f"Wrote {len(data['leaders'])} year-only records to {args.output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
