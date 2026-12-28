---
title: Architecture & Proven Boundaries
description: Four-layer system architecture, threat model mitigations, and explicit V0.14 scope boundaries.
---

## Four-Layer Architecture

<div class="arch-diagram">
  <img src="/gaf-site/architecture.svg" alt="General Agent Framework V0.14 Four-Layer Architecture" />
</div>

## Threat Model & Runtime Controls

| Production Risk | Enforced Mechanism |
|---|---|
| Unauthorized destructive or financial tool execution | `exec` and `external` risk classes are `HARD_GATED` in `ApprovalGate`: tasks freeze in `WAITING_FOR_APPROVAL` even if `auto_approve` is misconfigured. Timeouts never auto-approve. |
| Approval replay against mutated tool arguments | Pending tool authorizations bind to a canonical SHA-256 `operation_hash` (`task_id`, `requester`, `action_class`, `tool_name`) recorded in the evidence chain before execution resumes. |
| Credentials or PII leaking from MCP responses | Layer-1 transport redaction scrubs configured sensitive values before tool output enters model context or storage. Layer-2 evidence redaction unwinds nested JSON escaping (up to depth 3) prior to truncation and hashing. |
| Prompt injection exfiltrating data to external hosts | `OutboundPolicy` fails closed by default, restricting transports to `http`/`https`, checking host/CIDR allowlists, and re-validating redirect targets across HTTP 30x responses. |
| Worker crash losing state or duplicating side effects | Single-process durable SQLite admission, persistent FIFO turn queues, atomic claim/dispatch, and restart-safe approval continuation. |
| Post-hoc alteration of audit records | SQLite `BEFORE UPDATE` / `BEFORE DELETE` triggers abort direct mutations (`evidence is append-only`), backed by canonical `v2:sha256` `prev_hash` chain verification. |

## Included Subsystems (V0.14 Baseline)

- **Governed Tasks & Authorization:** 7-state FSM, RBAC + owner isolation, mandatory rejection reasons, parent-child `respawn` lineage.
- **MCP Client & Server Exporter:** Stdio and HTTP JSON-RPC 2.0 client (`2025-03-26`) plus single-file MCP server export from validated `agent.json` configs.
- **Durable Conversation & Background Jobs:** Persistent transcript, turns, derived context snapshots, concurrency caps, cancellation, and restart recovery.
- **Governed Knowledge & Long-Term Memory:** Explicit publication (`KnowledgeSource` → `Document` → `Chunk` → `IndexVersion`), permission-aware retrieval with citations, and governed `MemoryProposal` approval/archive/forget lifecycles.
- **Deterministic Workflows & Packaging:** Immutable versioned DAG workflows (`ALL_REQUIRED` joins, gates, multi-actor handoffs), declarative Skills, reference Domain Packs (`equipment_maintenance`, `library`), and a tested Tauri + Python sidecar desktop skeleton (`shell/`).

## Explicit Boundaries (What V0.14 Does and Does Not Claim)

Technical due diligence requires stating limits plainly:

- **Proven execution boundary:** Single-process / local durable correctness on SQLite (WAL mode, crash recovery, FIFO turn queues, append-only triggers). Designed for private client VPS deployments, SMB on-premise servers, and desktop sidecars.
- **Not claimed in V0.14:** Multi-node distributed cluster consensus or multi-writer HA SQLite replication.
- **Deployment-stage external tooling:** Hosted LLM providers, BGE/FlagEmbedding semantic models, `restic` backups, Gotify alerts, Casbin RBAC replacements, and TLS reverse proxies are optional deployment-stage integrations. The framework never simulates or misreports unconfigured external services as running.
