# OpenCouncil development notes

## Quick commands

```bash
genvm-lint check contracts/opencouncil.py
pytest tests/direct/ -v
gltest tests/integration/ -v -s
genlayer network
genlayer deploy
cd frontend && npm run dev
```

## Project structure

- `contracts/opencouncil.py`: GenLayer governance contract.
- `frontend/`: Next.js application and wallet integration.
- `deploy/deployScript.ts`: OpenCouncil deployment script.
- `tests/`: contract and GenLayer behavior tests.

## Governance contract

OpenCouncil supports proposal submission, intelligent assessment, yes/no voting, and finalization. A proposal stores snapshots of the governance rules, rules version, quorum, approval threshold, and voting duration at submission time. Assessment and finalization must use those proposal-specific values rather than mutable council settings.

When changing the contract, preserve the snapshot invariant:
- `assess_proposal` reads `proposal.rules_snapshot` and `proposal.rules_version`.
- The voting deadline uses `proposal.voting_duration_snapshot`.
- `finalize_proposal` uses `proposal.quorum_snapshot` and `proposal.approval_threshold_snapshot`.

The contract's storage schema is part of its deployment compatibility. A source change that adds stored fields does not upgrade an existing deployment automatically.

## Frontend integration

Contract calls are centralized in `frontend/lib/contracts/OpenCouncil.ts`. The proposal page is `frontend/app/page.tsx`. Wallet state is provided by `frontend/lib/genlayer/WalletProvider.tsx`.

## Development workflow

1. Edit `contracts/opencouncil.py`.
2. Run the GenVM linter and direct tests.
3. Run integration tests against GenLayer Studio when available.
4. Build the frontend with `cd frontend && npm run build`.
5. Verify the deployment script references only `contracts/opencouncil.py` and passes all four constructor arguments.

Use the current GenLayer SDK documentation when checking API behavior: https://docs.genlayer.com/.
