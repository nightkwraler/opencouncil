# OpenCouncil frontend

Next.js frontend for OpenCouncil, a community governance application powered by GenLayer Intelligent Contracts.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template and configure the deployed contract:

```bash
cp .env.example .env.local
```

Set `NEXT_PUBLIC_CONTRACT_ADDRESS` to the OpenCouncil contract address. Set `NEXT_PUBLIC_STUDIO_URL` only if using a non-default Studio endpoint.

3. Start the development server:

```bash
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Features

- Connect a GenLayer wallet.
- Submit governance proposals.
- Assess proposals against council rules.
- Vote on eligible proposals.
- Finalize proposals after their voting deadline.
- Review proposal assessments, statuses, and council settings.

## Contract integration

Contract reads and writes are implemented in `lib/contracts/OpenCouncil.ts`. The application expects an OpenCouncil contract deployed to the configured GenLayer network.
