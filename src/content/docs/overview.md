---
title: Why This Runtime Exists
description: Operational failures in client-deployed AI agents and how General Agent Framework addresses them in pure Python.
---

Most agent toolkits focus on prompt chaining or visual flow builders. Those work well for prototypes, but engineering teams and AI agencies run into predictable failure modes once an agent touches real billing APIs, CRMs, or internal SOPs:

1. **Tool call history disappears from agent state.** When an orchestrator only stores chat turns instead of durable tool artifacts, models lose track of prior side effects or retry actions blindly.
2. **Small client changes break fragile glue workflows.** Multi-tool Zapier/webhook chains are difficult to test, version, or hand over cleanly to a client's infrastructure team.
3. **Security questionnaires stall deals.** Enterprise and mid-market buyers ask where data travels, how credentials are masked, who approved a write action, and whether logs can be silently altered.
4. **Heavy dependency stacks complicate on-premise delivery.** Shipping dozens of fast-moving Python packages onto a locked-down client VPS or desktop environment creates long-term maintenance drag.

## Design Choices in V0.14

General Agent Framework (GAF) isolates operational governance into a domain-neutral Python kernel:

- **Pure Python standard library core (`>=3.10`):** All 90 modules in `src/general_agent_framework/` keep module-level imports strictly within the Python standard library, verified by an automated import-boundary check (`scripts/check_import_boundaries.py`). Optional extras (`sqlite-vec`, `markitdown`, `huey`, `psycopg`) are strictly opt-in and report `UNCONFIGURED` when absent.
- **Deterministic controls over prompt rules:** Approval gates, RBAC, owner isolation, outbound URL allowlists, and redaction execute in Python at runtime boundaries—not as instructions in a system prompt.
- **Domain neutrality via Domain Packs:** Business logic (e.g., billing refunds, equipment maintenance, internal knowledge bases, CRM handoffs) lives in isolated Domain Packs with content hashing rather than inside Framework Core.
- **Closed-loop MCP support:** Includes both a pure-stdlib JSON-RPC 2.0 MCP Client (`mcp.py`, stdio and HTTP over `OutboundPolicy`) and a one-command MCP Server exporter (`scripts/export_mcp_server.py`).

## Minimal Public Interface

Below is the actual Python surface used to bind an external high-risk tool behind the approval gate and outbound network policy:

```python
from general_agent_framework.config import AgentConfig, OutputSpec, TaskKind, Tool
from general_agent_framework.core import AgentCore
from general_agent_framework.netpolicy import OutboundPolicy
from general_agent_framework.states import TaskState
from general_agent_framework.store import SqliteDataLayer

config = AgentConfig(
    name="Billing Governance Agent",
    task_kinds=[TaskKind(id="refund", description="Customer refund workflow")],
    tools=[Tool(id="issue_refund", require_approval=True, risk_class="external")],
    sensitive=["acme_live_token_9842_secret"],
    outbound=OutboundPolicy(default="deny", allow=("api.stripe.com",)),
    outputs={"receipt": OutputSpec(kind="tool_result", required_for_completion=True)},
)

core = AgentCore(config)
store = SqliteDataLayer("governance.sqlite")

task = core.create_task("refund", "Refund INV-8841 ($450)", owner="support_agent")
core.transition(task, TaskState.RUNNING)

decision = core.request_action(task, "tool:issue_refund", reason="Refund INV-8841")
assert decision == "require_approval"
assert task.state == TaskState.WAITING_FOR_APPROVAL
store.save_task(task)
```

Next: review [Architecture & Proven Boundaries](/gaf-site/architecture/) or inspect [Verification Evidence](/gaf-site/verification/).
