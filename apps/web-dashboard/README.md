# Web Dashboard Current Status

**This is currently a frontend-only prototype.**
It uses mock data and local React state. Backend APIs and database persistence are not connected yet.

## Purpose

The dashboard supports the workflow after a recording has been created. It helps users track recorded workflows, review generated SOPs, approve SOP drafts, publish SOPs, and preview published walkthroughs.

## Current Features

* Overview page with summary statistics
* Recordings page with:

  * recorded workflows
  * platform/source information
  * SOP generation status
  * search and sorting
  * retry action for failed SOP generation
* Generated SOPs page with:

  * searchable SOP cards
  * SOP status display
  * review flow for generated SOP drafts
  * editable workflow name
  * editable step titles and descriptions
  * reviewer notes
  * screenshot issue flagging
  * save draft action
  * approve action
  * publish action
* Walkthroughs page with:

  * published walkthrough list
  * walkthrough detail view
  * previous and next step navigation
  * export button placeholder

## Current Status

The dashboard currently uses mock data from `src/data/mockData.js` and local React state.

Any SOP edits, approval actions, publishing actions, retry actions, and workflow name changes are only stored in the frontend while the page is running. These changes will reset when the page is refreshed.

The current frontend state structure is designed to simulate future backend/database integration. Recordings and SOPs are managed from shared state in the frontend, and SOPs are linked to their source recording by `recordingId`.

## Workflow Logic

The current prototype follows this flow:

1. A workflow recording appears in the Recordings page.
2. SOP generation status is tracked from the recording.
3. Generated SOPs can be reviewed and edited.
4. Saving a draft updates the local frontend state.
5. Approving an SOP changes its status to Approved.
6. Publishing an approved SOP changes its status to Published.
7. Published SOPs appear in the Walkthroughs page.

The retry action currently simulates re-running SOP generation from existing recording data. It does not mean recording the workflow again.

## Run Locally

From this folder:

```bash
npm install
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Notes for Future Integration

In the backend-integrated version:

* Recording data should be loaded from the backend/database.
* Generated SOPs should be linked to their source recording.
* SOP edits, approval, publishing, and retry actions should be saved through backend APIs.
* Workflow name updates should be persisted and reflected across recordings, SOPs, and walkthroughs.
* Published SOPs should be available as step-by-step walkthroughs.
* Delete, remove, or unpublish actions should be added where appropriate.
* Export should generate a real downloadable SOP or walkthrough document.
