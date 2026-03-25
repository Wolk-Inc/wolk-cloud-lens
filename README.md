# wolk-cloud-lens

Multi-cloud cost analyser and optimisation recommendation engine for FinOps and platform teams.

`wolk-cloud-lens` provides a TypeScript CLI plus a lightweight Next.js dashboard for estimating savings opportunities from cloud exports, Terraform state files, or manual workload input.

## Features

- Analyze compute, database, storage, and data transfer cost patterns
- Generate priority-ranked recommendations with estimated savings
- Export JSON, Markdown, and HTML-friendly summaries
- Review the latest recommendations in a web dashboard

## Quick start

```bash
npm install
npm run analyse -- --file examples/sample-infra.json
npm run dev:web
```

## Commands

- `npm run analyse -- --file <path>`
- `npm run report -- --file <path> --format markdown`

## Built by Wolk Inc

Enterprise cloud modernization and FinOps delivery for US and Canadian teams.
