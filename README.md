# Mzansi Music Atlas

**Live website:** [mphele.github.io/mzansi-music-atlas](https://mphele.github.io/mzansi-music-atlas/)

Mzansi Music Atlas is a preservation-first way to explore South African music history through people, works, scenes and evidence-backed relationships.

This repository currently contains the first remote usability test. It is intentionally a narrow, low-fidelity slice rather than the final product:

- main route: Boyz N Bucks → Riky Rick and Okmalumkoolkat → original “Amantombazane” → remix → Kid X → “Caracara” → K.O / Cashtime Life;
- network-first exploration with full Atlas entries on selection;
- separate records for a song and its music video;
- field-level evidence states and a prototype source-contribution flow;
- five guided tasks with copyable or downloadable responses;
- no backend, accounts, analytics or automatic data collection.

## Run locally

The site has no dependencies or build step. Open `index.html` directly, or serve the folder with any static web server.

For example, if Python is installed:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Repository map

```text
.
├── index.html              Test shell and Atlas interface
├── styles.css              Responsive low-fidelity presentation
├── app.js                  Test state, Atlas data and interactions
├── .nojekyll               Serve files directly on GitHub Pages
└── docs/
    ├── first-round-findings.md  First usability synthesis and recommendations
    ├── remote-test-guide.md     Research plan and success criteria
    ├── response-log.md          Anonymized result scorecard and patterns
    └── share-message.md         Copy-paste invitation for participants
```

## Research-data warning

The current entries are test content, not a finished public historical record. Known facts, interpretations, candidate identifications and open fields are deliberately separated. Do not promote an uncertain relationship to a confirmed one just to make the graph look complete.

In particular:

- DJ Doowap's later touring association does not establish official Boyz N Bucks membership;
- the route to “Caracara” is shown through the “Amantombazane” remix and Kid X, not as a direct Boyz N Bucks–“Caracara” relationship;
- visually identified music-video appearances remain candidates until a reliable source or first-person confirmation is attached;
- song credits and music-video production credits belong to separate linked records.

## Publishing

The site is designed for GitHub Pages with the `main` branch and repository root as the publishing source. No build workflow is required.
