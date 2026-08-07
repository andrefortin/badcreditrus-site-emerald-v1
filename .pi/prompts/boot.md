---
name: boot
description: Bootstrap global context then chain to project prime — optimized loading
---

# Boot — Global Context (Optimized)

Load minimal global context, then chain to the project prime. Never load all ~600KB of knowledge files blindly.

## Phase 1 — Always Load (lightweight, identity is non-negotiable)

- /home/andre/.pi/agent/workspace/IDENTITY.md
- /home/andre/.pi/agent/workspace/SOUL.md
- /home/andre/.pi/agent/workspace/KNOWLEDGE_INDEX.md  (lean routing map)

## Phase 1b — Session Handoff (top 25 lines only)

```bash
read /home/andre/.pi/agent/workspace/SESSION-STATE.md offset=1 limit=25
```

## Phase 2 — Chain to Project Prime

```bash
test -f .pi/prompts/prime.md && echo "LOCAL_PRIME_EXISTS" || echo "NO_LOCAL_PRIME"
```

Read .pi/prompts/prime.md if present. Route to task-specific knowledge ONLY when a concrete task is stated (KNOWLEDGE_INDEX.md). Do NOT preload knowledge files, trust ratings, or personal details — lazy-load on demand.

## Phase 3 — Data Layout (consult on demand)

Files in git = source of truth; Postgres = derived index. Local Postgres: postgresql://sprawl:sprawl_local_dev@127.0.0.1:5432/sprawl. Vault: ~/batcave/vault. anchor (tailnet): 100.101.225.105. Full table in ~/.pi/agent/prompts/boot-and-prime.md Phase 3.

## Report

Report bootstrap success, identity, and current session handoff, then readiness.
