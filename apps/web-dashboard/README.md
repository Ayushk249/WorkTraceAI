# Web Dashboard

Frontend app for SOP review and onboarding walkthroughs.

Responsibilities:

- Display recorded sessions
- Display generated SOP drafts
- Allow users to edit, approve, and publish SOPs
- Render published SOPs as step-by-step onboarding walkthroughs

Main integration points:

```text
GET /api/sessions/{session_id}
GET /api/sops/{sop_id}
PATCH /api/sops/{sop_id}
POST /api/sops/{sop_id}/publish
```
