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

# Web Dashboard Current Status

This folder contains the current WorkTrace web dashboard UI prototype.

## Purpose

The dashboard supports the reviewer and manager workflow after a workflow recording has been created. It is used to view recorded sessions, review generated SOPs, approve SOP drafts, publish SOPs, and preview published walkthroughs.

## Current Features

* Overview page with summary statistics
* Recordings page with:

  * recorded workflow sessions
  * source information
  * search and sorting
  * SOP generation status
  * retry action for failed generation
* Generated SOPs page with:

  * searchable SOP cards
  * SOP status display
  * review flow for SOP drafts
  * approve action
  * publish action
* SOP review page with:

  * editable step titles and descriptions
  * reviewer notes
  * screenshot issue flagging
  * original draft comparison
  * save draft action
* Walkthroughs page with:

  * published walkthrough list
  * walkthrough detail view
  * previous and next step navigation
  * export button placeholder

## Current Status

This is a frontend prototype built with React and Vite.

The dashboard currently uses mock data from `src/data/mockData.js`. Backend API integration, database persistence, real recording data, real SOP generation, and real export functionality are not connected yet.

The current data structure is designed to simulate future backend/database integration. Recordings and SOPs are managed from a shared state in the frontend, and SOPs are linked to their source recording by `recordingId`.

## Run Locally

From this folder:

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Notes for Future Integration

In the backend-integrated version:

* Recording sessions should be loaded from the backend/database.
* Generated SOPs should be linked to their source recording session.
* SOP edits, approval, publishing, and retry actions should be saved through backend APIs.
* Published SOPs should be available as step-by-step walkthroughs.
* Delete or remove actions should be added for recordings, SOP drafts, and published walkthroughs when appropriate.
* Export should generate a real downloadable SOP or walkthrough document.
