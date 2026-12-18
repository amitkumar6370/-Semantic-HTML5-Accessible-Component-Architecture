# Repository Architecture

## Project

**Repository:** `rabtech-accessibility-audit`  
**Purpose:** Organize the accessibility baseline audit of https://www.w3.org/.

## Current repository structure

```text
rabtech-accessibility-audit/
├── client/
│   └── README.md
├── server/
│   └── README.md
├── docs/
│   ├── README.md
│   └── manual-checks.md
├── reports/
│   ├── README.md
│   └── audit-findings.csv
├── tests/
│   └── README.md
├── .gitignore
└── README.md
```

## Folder responsibilities

| Folder / file | Responsibility |
|---|---|
| `client/` | Reserved for frontend source code, UI components, styles, and assets if implementation is required. |
| `server/` | Reserved for backend or API source code if required. |
| `docs/` | Audit methodology, manual-check results, and architecture documentation. |
| `reports/` | Lighthouse exports, audit findings, and supporting evidence. |
| `tests/` | Test cases and accessibility test evidence. |
| `.gitignore` | Excludes dependencies, build output, local editor files, and environment files. |
| `README.md` | Repository overview and usage notes. |

## Architecture observations

- The repository is currently an audit/documentation scaffold; no frontend or backend application source code has been added.
- Audit documentation and test evidence are separated from application source folders.
- Findings are stored in CSV format so they can be reviewed and updated.
- The `client/` and `server/` folders are placeholders and should only receive implementation code if the task requires it.

## Recommended next actions

1. Keep the Lighthouse report export and relevant screenshots in `reports/`.
2. Keep manual test steps and results in `docs/manual-checks.md`.
3. Add reproducible evidence for every confirmed issue.
4. Revisit all items marked `Needs review` before treating them as passed or failed.
