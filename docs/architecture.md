# System Architecture

## Current MVP Scope

The current project scope focuses on the workflow from desktop recording to onboarding walkthrough.

```text
Electron recorder
-> session JSON
-> FastAPI backend
-> database/storage
-> AI SOP generation
-> SOP review/editing
-> published onboarding walkthrough
```

## Module Ownership

```text
apps/desktop-recorder:
Person A - Electron workflow recorder

services/api:
Person D - FastAPI backend and integration pipeline

infra/db:
Person B - database schema and migrations

services/ai-worker:
Person C - AI SOP generation

apps/web-dashboard:
Frontend - SOP review and onboarding walkthrough

packages/shared-schema:
Team - shared JSON contracts
```

## End-To-End Flow

```text
1. Expert records a workflow in the Electron desktop app.
2. The recorder captures clicks, coordinates, active window metadata, screenshots, and timestamps.
3. The recorder generates session JSON.
4. The recorder sends the session JSON to the FastAPI backend.
5. The backend validates and stores the session.
6. The backend triggers SOP generation.
7. The AI worker converts session data into a draft SOP.
8. The SOP is stored in the database.
9. The web dashboard displays the SOP for review and editing.
10. A reviewer approves and publishes the SOP.
11. A new employee follows the SOP as an onboarding walkthrough.
```
