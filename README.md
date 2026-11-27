# OpenCouncil

OpenCouncil is a community-governance application built with GenLayer Intelligent Contracts. Members submit proposals, the contract assesses them against the governance rules in effect when they were submitted, and eligible proposals proceed to on-chain voting.

## Features

- Submit proposals with a title, description, and rationale.
- Assess proposals against a versioned snapshot of council rules.
- Vote yes or no on eligible proposals.
- Finalize proposals after the voting deadline.
- Apply each proposal's saved quorum and approval threshold, even if council settings change later.
- View proposal status, assessments, voting totals, and council settings.

## Repository structure

```text
contracts/       GenLayer Intelligent Contracts
frontend/        Next.js application
deploy/          GenLayer deployment script
```

## Requirements

- Python 3.12 or newer
- Node.js and npm
- GenLayer CLI
- GenLayer Studio or a supported GenLayer network

## Configure and run the frontend

1. Copy `frontend/.env.example` to `frontend/.env.local` if the example file exists.
2. Set `NEXT_PUBLIC_CONTRACT_ADDRESS` to the deployed OpenCouncil contract address.
3. Install dependencies and start the app:

```bash
cd frontend
npm install
npm run dev
```

The frontend is available at http://localhost:3000.

## Deploy the contract

The deployment script at `deploy/deployScript.ts` deploys `contracts/opencouncil.py` and passes the four constructor arguments.

Optional environment variables:

| Variable | Default | Meaning |
|---|---:|---|
| `OPENCOUNCIL_INITIAL_RULES` | A baseline governance rule | Initial council rules |
| `OPENCOUNCIL_QUORUM` | `1` | Minimum number of votes |
| `OPENCOUNCIL_APPROVAL_THRESHOLD` | `50` | Required yes-vote percentage |
| `OPENCOUNCIL_VOTING_DURATION` | `604800` | Voting duration in seconds (7 days) |

Set these values before deploying if the council requires different initial settings.

## Proposal governance snapshots

When a proposal is submitted, OpenCouncil stores the current rules text, rules version, quorum, approval threshold, and voting duration with that proposal. Assessment uses the saved rules snapshot. The voting deadline and final decision use the saved duration and thresholds. Later council setting changes therefore apply to new proposals, not proposals already submitted.

## Security and deployment note

The contract source and frontend must be deployed and configured consistently. Updating the Python source in this repository does not upgrade an already deployed contract. A deployment using the updated storage schema requires a compatible new deployment or an explicitly supported migration/upgrade process.
