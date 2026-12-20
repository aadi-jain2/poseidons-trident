"use client";
import { useState } from "react";
import { references } from "@/content/references";
import { renderWithSpecies } from "@/lib/species";
import { Arrow } from "./Common";

export default function Bibliography() {
  const [query, search] = useState("");
  const filtered = references.filter((r) =>
    [r.authors, r.title, r.venue, r.year, r.doi, ...r.keywords]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="find">
        <label htmlFor="query">Search papers</label>
        <input
          id="query"
          value={query}
          onChange={(e) => search(e.target.value)}
          placeholder="Author, keyword, year or DOI"
          type="search"
        />
        <span role="status">
          {filtered.length} of {references.length}
        </span>
      </div>
      {!filtered.length && (
        <p>
          No papers match.{" "}
          <button onClick={() => search("")}>Show all papers</button>
        </p>
      )}
      <ol className="papers">
        {filtered.map((r) => (
          <li id={r.id} key={r.id} value={r.ieeeNumber}>
            <h3>
              <a href={r.url}>
                {renderWithSpecies(r.title)} <Arrow direction="diagonal" />
              </a>
            </h3>
            <p>
              {r.authors} · {r.year}
            </p>
            <p>
              {r.venue} {r.volume}
              {r.issue && " (" + r.issue + ")"}
              {r.pages && ", " + r.pages}
            </p>
            <a className="doi" href={r.url}>
              doi.org/{r.doi}
            </a>
            {r.note && <p className="relevance">{r.note}</p>}
          </li>
        ))}
      </ol>
    </>
  );
}
