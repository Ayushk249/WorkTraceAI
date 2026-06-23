# FastAPI Backend

Owner: Person D

Backend API that connects the Electron recorder, database, AI SOP generator, and frontend dashboard.

Responsibilities:

- Receive session JSON from the desktop recorder
- Validate incoming payloads
- Store workflows, sessions, events, screenshots, SOPs, and SOP steps
- Trigger SOP generation
- Expose APIs for the web dashboard

Initial endpoints:

```text
GET /health
POST /api/sessions
GET /api/sessions/{session_id}
POST /api/sessions/{session_id}/generate-sop
GET /api/sops/{sop_id}
PATCH /api/sops/{sop_id}
POST /api/sops/{sop_id}/publish
```
