---
name: prime
description: Gain a general understanding of the codebase by reading the *.md files.
---

# Prime

Execute the `Run`, `Read` and `Report` sections to understand the codebase then summarize your understanding.

## Run

git ls-files

## Read

./README.md (if exists)
./TODO.md (if exists)
./docs/*.md (if exists)
./app/package.json (if exists)

## Report

Summarize your understanding of the codebase.


## 🧭 Sprawl Data Layout

Shared conventions — source of truth = files in git (`~/batcave/<project>/`); Postgres is a derived index. Boot lean (IDENTITY/SOUL/KNOWLEDGE_INDEX only + SESSION-STATE top 25 — see ~/.pi/agent/prompts/boot-and-prime.md).

| What | Where |
|------|-------|
| Project code | `~/batcave/<project>/` (git) |
| Knowledge workspace | `~/.pi/agent/workspace/` (KNOWLEDGE_INDEX.md routes task→section via grep + offset/limit) |
| Obsidian vault | `~/batcave/vault/` (git sprawl-vault) |
| Local Postgres (derived index) | `postgresql://sprawl:sprawl_local_dev@127.0.0.1:5432/sprawl` (container sprawl-postgres) |
| anchor (tailnet, always-on brain) | `anchor` = 100.101.225.105 — Postgres `postgresql://sprawl:sprawl_local_dev@anchor:5432/sprawl`, vault clone /root/sprawl/vault |
| Mission Control | http://localhost:8920 |
| MQ broker | LavinMQ amqps://swarm:***@172.235.134.122:5671 |
