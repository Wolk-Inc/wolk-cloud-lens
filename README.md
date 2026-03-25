# wolk-cloud-lens

Multi-cloud cost analyser and optimisation recommendation engine for FinOps and platform teams.

`wolk-cloud-lens` provides a TypeScript CLI plus a lightweight Next.js dashboard for estimating savings opportunities from cloud exports, Terraform state files, or manual workload input.

## Features

- Analyze compute, database, storage, and data transfer cost patterns
- Generate priority-ranked recommendations with estimated monthly and annual savings
- Highlight rightsizing, commitments, backup hygiene, storage tiering, and egress opportunities
- Export JSON or Markdown summaries for FinOps reviews
- Review the latest recommendations in a web dashboard

## Quick start

```bash
npm install
npm run analyse -- --file examples/sample-infra.json
npm run report -- --file examples/sample-infra.json --format markdown
npm run dev:web
```

## Commands

- `npm run analyse -- --file <path> --format json`
- `npm run analyse -- --file <path> --format markdown`
- `npm run report -- --file <path> --format markdown`
- `npm run report -- --file <path> --format json`

## Input shape

The CLI expects an array of resource objects. Example fields:

- `type`: `compute | database | storage | network`
- `monthlyCost`
- `utilization`
- `purchaseModel`
- `backupRetentionDays`
- `idleDays`
- `storageClass`
- `monthlyTransferGb`

See [examples/sample-infra.json](examples/sample-infra.json) for a realistic baseline.

## Output

The report includes:

- total monthly savings
- total annual savings
- priority split
- category split
- recommended actions per finding

## Built by Wolk Inc

Enterprise cloud modernization and FinOps delivery for US and Canadian teams.
