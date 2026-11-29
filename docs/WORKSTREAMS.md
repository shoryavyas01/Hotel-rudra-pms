# Hotel Rudra implementation workstreams

These are coordinated workstreams, not autonomous coding agents.

| Workstream | Scope | Deliverable |
|---|---|---|
| PMS foundation | Evaluate and configure Kamra/Frappe | Version-pinned deployment and data model |
| Pricing and approvals | Normal/Peak/Low rates, negotiation guardrails, audit | Server-side policy and approval tests |
| Owner and Staff UX | Responsive portal, role-based workflows | Owner and reception interfaces |
| Android shells | Separate Owner and Staff app flavours | Buildable WebView APKs after portal URL is final |

## Integration checkpoints
- Agree the source of truth for room inventory and booking availability.
- Define API contracts before the portal and Android shells depend on backend endpoints.
- Enforce permissions and pricing rules on the server.
- Run acceptance tests across all workstreams before production cutover.
