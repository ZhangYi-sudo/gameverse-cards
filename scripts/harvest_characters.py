#!/usr/bin/env python3
"""
Harvest real video game characters from Wikidata SPARQL API and build a clean,
compact dataset for GameVerse Cards (游界万抽).
"""
import json
import os
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SCRATCH = ROOT / "scripts" / "raw_wikidata.json"

ENDPOINT = "https://query.wikidata.org/sparql"
HEADERS = {
    "User-Agent": "GameVerseCardsBot/1.0 (https://github.com/ZhangYi-sudo; educational project)",
    "Accept": "application/sparql-results+json",
}

def sparql_query(query: str, retries: int = 3):
    url = ENDPOINT + "?" + urllib.parse.urlencode({"query": query, "format": "json"})
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=60) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                return data["results"]["bindings"]
        except Exception as e:
            print(f"  [retry {attempt+1}/{retries}] SPARQL error: {e}")
            time.sleep(3 * (attempt + 1))
    raise RuntimeError("SPARQL query failed after retries")


def fetch_main_characters():
    """Fetch video game characters (Q1569167) excluding real humans."""
    all_rows = []
    # Query in two tiers to avoid timeout: sl >= 3 (rich metadata) and sl in [1,2]
    queries = [
        ("tier_high", """
SELECT ?item
       (SAMPLE(?zhs) AS ?lzhs) (SAMPLE(?zhcn) AS ?lzhcn) (SAMPLE(?zh) AS ?lzh) (SAMPLE(?en) AS ?len)
       (SAMPLE(?sl) AS ?sitelinks)
       (SAMPLE(?g) AS ?gender)
       (SAMPLE(?workZh) AS ?wzh) (SAMPLE(?workEn) AS ?wen)
       (MIN(?yr) AS ?minYear)
       (SAMPLE(?devEn) AS ?dev)
       (SAMPLE(?country) AS ?ctry)
       (SAMPLE(?genreEn) AS ?genre)
       (SAMPLE(?dZh) AS ?descZh) (SAMPLE(?dEn) AS ?descEn)
WHERE {
  ?item wdt:P31 wd:Q1569167 .
  ?item wikibase:sitelinks ?sl .
  FILTER(?sl >= 3)
  MINUS { ?item wdt:P31 wd:Q5 }
  OPTIONAL { ?item rdfs:label ?zhs . FILTER(LANG(?zhs) = 'zh-hans') }
  OPTIONAL { ?item rdfs:label ?zhcn . FILTER(LANG(?zhcn) = 'zh-cn') }
  OPTIONAL { ?item rdfs:label ?zh . FILTER(LANG(?zh) = 'zh') }
  OPTIONAL { ?item rdfs:label ?en . FILTER(LANG(?en) = 'en') }
  OPTIONAL { ?item schema:description ?dZh . FILTER(LANG(?dZh) = 'zh') }
  OPTIONAL { ?item schema:description ?dEn . FILTER(LANG(?dEn) = 'en') }
  OPTIONAL { ?item wdt:P21 ?g . }
  OPTIONAL {
    ?item wdt:P1441 ?work .
    OPTIONAL { ?work rdfs:label ?workZh . FILTER(LANG(?workZh) = 'zh') }
    OPTIONAL { ?work rdfs:label ?workEn . FILTER(LANG(?workEn) = 'en') }
    OPTIONAL { ?work wdt:P577 ?dt . BIND(YEAR(?dt) AS ?yr) }
    OPTIONAL { ?work wdt:P178 ?devNode . ?devNode rdfs:label ?devEn . FILTER(LANG(?devEn) = 'en') }
    OPTIONAL { ?work wdt:P495 ?country . }
    OPTIONAL { ?work wdt:P136 ?gn . ?gn rdfs:label ?genreEn . FILTER(LANG(?genreEn) = 'en') }
  }
}
GROUP BY ?item
ORDER BY DESC(?sitelinks)
"""),
        ("tier_mid", """
SELECT ?item
       (SAMPLE(?zhs) AS ?lzhs) (SAMPLE(?zhcn) AS ?lzhcn) (SAMPLE(?zh) AS ?lzh) (SAMPLE(?en) AS ?len)
       (SAMPLE(?sl) AS ?sitelinks)
       (SAMPLE(?g) AS ?gender)
       (SAMPLE(?workZh) AS ?wzh) (SAMPLE(?workEn) AS ?wen)
       (MIN(?yr) AS ?minYear)
       (SAMPLE(?dZh) AS ?descZh) (SAMPLE(?dEn) AS ?descEn)
WHERE {
  ?item wdt:P31 wd:Q1569167 .
  ?item wikibase:sitelinks ?sl .
  FILTER(?sl >= 1 && ?sl < 3)
  MINUS { ?item wdt:P31 wd:Q5 }
  ?item rdfs:label ?en . FILTER(LANG(?en) = 'en')
  OPTIONAL { ?item rdfs:label ?zhs . FILTER(LANG(?zhs) = 'zh-hans') }
  OPTIONAL { ?item rdfs:label ?zhcn . FILTER(LANG(?zhcn) = 'zh-cn') }
  OPTIONAL { ?item rdfs:label ?zh . FILTER(LANG(?zh) = 'zh') }
  OPTIONAL { ?item schema:description ?dZh . FILTER(LANG(?dZh) = 'zh') }
  OPTIONAL { ?item schema:description ?dEn . FILTER(LANG(?dEn) = 'en') }
  OPTIONAL { ?item wdt:P21 ?g . }
  OPTIONAL {
    ?item wdt:P1441 ?work .
    OPTIONAL { ?work rdfs:label ?workZh . FILTER(LANG(?workZh) = 'zh') }
    OPTIONAL { ?work rdfs:label ?workEn . FILTER(LANG(?workEn) = 'en') }
    OPTIONAL { ?work wdt:P577 ?dt . BIND(YEAR(?dt) AS ?yr) }
  }
}
GROUP BY ?item
ORDER BY DESC(?sitelinks)
"""),
        ("subclasses", """
SELECT ?item
       (SAMPLE(?zhs) AS ?lzhs) (SAMPLE(?zhcn) AS ?lzhcn) (SAMPLE(?zh) AS ?lzh) (SAMPLE(?en) AS ?len)
       (SAMPLE(?sl) AS ?sitelinks)
       (SAMPLE(?g) AS ?gender)
       (SAMPLE(?workZh) AS ?wzh) (SAMPLE(?workEn) AS ?wen)
       (MIN(?yr) AS ?minYear)
       (SAMPLE(?dZh) AS ?descZh) (SAMPLE(?dEn) AS ?descEn)
WHERE {
  VALUES ?cls { wd:Q66312135 wd:Q33093124 wd:Q17564712 wd:Q116036777 wd:Q107122340 wd:Q905926 wd:Q913318 wd:Q845913 wd:Q1062345 }
  ?item wdt:P31 ?cls .
  ?item wikibase:sitelinks ?sl .
  FILTER(?sl >= 1)
  MINUS { ?item wdt:P31 wd:Q5 }
  OPTIONAL { ?item rdfs:label ?zhs . FILTER(LANG(?zhs) = 'zh-hans') }
  OPTIONAL { ?item rdfs:label ?zhcn . FILTER(LANG(?zhcn) = 'zh-cn') }
  OPTIONAL { ?item rdfs:label ?zh . FILTER(LANG(?zh) = 'zh') }
  OPTIONAL { ?item rdfs:label ?en . FILTER(LANG(?en) = 'en') }
  OPTIONAL { ?item schema:description ?dZh . FILTER(LANG(?dZh) = 'zh') }
  OPTIONAL { ?item schema:description ?dEn . FILTER(LANG(?dEn) = 'en') }
  OPTIONAL { ?item wdt:P21 ?g . }
  OPTIONAL {
    ?item wdt:P1441 ?work .
    OPTIONAL { ?work rdfs:label ?workZh . FILTER(LANG(?workZh) = 'zh') }
    OPTIONAL { ?work rdfs:label ?workEn . FILTER(LANG(?workEn) = 'en') }
    OPTIONAL { ?work wdt:P577 ?dt . BIND(YEAR(?dt) AS ?yr) }
  }
}
GROUP BY ?item
"""),
        ("pokemon_top", """
SELECT ?item
       (SAMPLE(?zhs) AS ?lzhs) (SAMPLE(?zhcn) AS ?lzhcn) (SAMPLE(?zh) AS ?lzh) (SAMPLE(?en) AS ?len)
       (SAMPLE(?sl) AS ?sitelinks)
       (MIN(?yr) AS ?minYear)
       (SAMPLE(?dZh) AS ?descZh) (SAMPLE(?dEn) AS ?descEn)
WHERE {
  ?item wdt:P31 wd:Q3966183 .
  ?item wikibase:sitelinks ?sl .
  FILTER(?sl >= 12)
  OPTIONAL { ?item rdfs:label ?zhs . FILTER(LANG(?zhs) = 'zh-hans') }
  OPTIONAL { ?item rdfs:label ?zhcn . FILTER(LANG(?zhcn) = 'zh-cn') }
  OPTIONAL { ?item rdfs:label ?zh . FILTER(LANG(?zh) = 'zh') }
  OPTIONAL { ?item rdfs:label ?en . FILTER(LANG(?en) = 'en') }
  OPTIONAL { ?item schema:description ?dZh . FILTER(LANG(?dZh) = 'zh') }
  OPTIONAL { ?item schema:description ?dEn . FILTER(LANG(?dEn) = 'en') }
  OPTIONAL { ?item wdt:P571 ?dt . BIND(YEAR(?dt) AS ?yr) }
}
GROUP BY ?item
ORDER BY DESC(?sitelinks)
LIMIT 180
"""),
    ]

    by_qid = {}
    for name, q in queries:
        print(f"Fetching {name}...")
        rows = sparql_query(q)
        print(f"  -> {len(rows)} rows")
        for r in rows:
            qid = r["item"]["value"].split("/")[-1]
            entry = {
                "qid": qid,
                "zh": r.get("lzhcn", {}).get("value") or r.get("lzhs", {}).get("value") or r.get("lzh", {}).get("value") or "",
                "en": r.get("len", {}).get("value") or "",
                "sl": int(r.get("sitelinks", {}).get("value", 0)),
                "gender": r.get("gender", {}).get("value", "").split("/")[-1],
                "workZh": r.get("wzh", {}).get("value") or "",
                "workEn": r.get("wen", {}).get("value") or "",
                "year": int(r["minYear"]["value"]) if "minYear" in r and r["minYear"]["value"].lstrip("-").isdigit() else None,
                "dev": r.get("dev", {}).get("value") or "",
                "country": r.get("ctry", {}).get("value", "").split("/")[-1],
                "genre": r.get("genre", {}).get("value") or "",
                "descZh": r.get("descZh", {}).get("value") or "",
                "descEn": r.get("descEn", {}).get("value") or "",
                "source": name,
            }
            if name == "pokemon_top":
                entry["workZh"] = "宝可梦"
                entry["workEn"] = "Pokémon"
                entry["dev"] = "Game Freak"
                entry["country"] = "Q17"
                entry["genre"] = "role-playing video game"
                if not entry["year"]:
                    entry["year"] = 1996
            if qid not in by_qid or entry["sl"] > by_qid[qid]["sl"]:
                by_qid[qid] = entry
        time.sleep(1.5)

    out = list(by_qid.values())
    out.sort(key=lambda x: -x["sl"])
    SCRATCH.parent.mkdir(parents=True, exist_ok=True)
    with open(SCRATCH, "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=1)
    print(f"Saved {len(out)} unique raw entries to {SCRATCH}")

if __name__ == "__main__":
    fetch_main_characters()
