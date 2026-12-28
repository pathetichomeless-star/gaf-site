---
title: Buyer FAQ & License Terms
description: Commercial license boundaries, redistribution rules, delivery verification, and technical scope FAQ.
---

## License Summary (Plain English)

Purchasing a General Agent Framework license grants you a **perpetual, non-exclusive commercial license** to use and modify the V0.14 source code according to your tier:

- **Permitted:**
  - Modify the source code freely for your own products or client engagements (`1` project for Single Project; `unlimited` client deployments for Agency Unlimited and Enterprise).
  - Deploy onto private client servers, VPS instances, on-premise networks, or compiled desktop sidecar packages.
  - White-label dashboards and client-facing apps (Agency Unlimited and Enterprise tiers).
- **Not Permitted:**
  - Publishing the raw framework source code in any public GitHub/GitLab repository or open-source mirror.
  - Reselling, sublicensing, or repackaging the framework itself as a competing boilerplate, starter kit, or developer framework.
  - Handing over standalone raw framework source to an end-client for unrelated reuse outside the delivered application.

The full license text (`COMMERCIAL_LICENSE.md`) is bundled inside the delivered archive.

## Frequently Asked Questions

### Why is the source code delivered privately by email instead of GitHub?
Keeping distribution private protects commercial licensees and prevents low-effort clones from republishing the framework unchanged. Every delivery includes a `SHA-256` hash so your team can verify archive integrity upon receipt.

### Do I need OpenAI, LangChain, or Docker to run the core?
No. The core runtime requires only Python 3.10+ standard library. You can pair it with OpenAI-compatible APIs, local Ollama models, external MCP servers, or deterministic non-AI workflows.

### What is the proven production scale?
V0.14 is engineered and verified for **single-process / local durable execution** on SQLite (WAL mode, crash recovery, FIFO queues, append-only triggers). If your workload requires multi-region active-active Kubernetes clustering out of the box, this is not the right tool.

### How do I verify the archive after it arrives in my inbox?
Verify the checksum with `shasum -a 256 GAF-v0.14-Commercial-Pack.zip`, unzip locally, and follow `START_HERE.md` to run `mcp_governance_demo.py`, `verify_framework.py`, and `verify.sh`.

### Can I upgrade from Single Project ($499) to Agency Unlimited ($899) later?
Yes. Email your original purchase receipt to [`pathetichomeless@gmail.com`](mailto:pathetichomeless@gmail.com) and pay only the `$400` difference to upgrade your license and receive the Agency assets.
