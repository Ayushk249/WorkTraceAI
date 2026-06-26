# Web Dashboard Current Status

**This is currently a frontend-only prototype.**

The dashboard uses mock data and local React state. Backend APIs, database persistence, and real export generation are not connected yet.

## Purpose

The dashboard supports the workflow after a recording has been created. It allows users to track recorded workflows, review generated SOPs, edit SOP drafts, approve SOPs, publish approved SOPs, and preview published walkthroughs.

## Current Features

### Overview Page

* Displays summary statistics for recordings and SOPs
* Shows recent recordings and recent SOPs
* Provides quick access to the main dashboard sections

### Recordings Page

* Displays recorded workflows
* Shows platform/source information
* Shows SOP generation status
* Supports search and sorting
* Includes a retry action for failed SOP generation

### Generated SOPs Page

* Displays searchable SOP cards
* Shows SOP status
* Supports SOP review flow for generated SOP drafts
* Allows editing of workflow name
* Allows editing of step titles and descriptions
* Allows reviewer notes to be added
* Allows screenshot issues to be flagged
* Supports save draft action
* Supports approve action
* Supports publish action

### Walkthroughs Page

* Displays published walkthroughs
* Provides walkthrough detail view
* Supports previous and next step navigation

## Current Status

The dashboard currently uses mock data from `src/data/mockData.js` and local React state.

Any SOP edits, approval actions, publishing actions, retry actions, and workflow name changes are only stored in the frontend while the page is running. These changes will reset when the page is refreshed.

The current frontend state structure is designed to simulate future backend and database integration. Recordings and SOPs are managed from shared frontend state, and SOPs are linked to their source recordings by `recordingId`.

## Workflow Logic

The current prototype follows this flow:

1. A workflow recording appears in the Recordings page.
2. SOP generation status is tracked from the recording.
3. Generated SOPs can be reviewed and edited.
4. Saving a draft updates the local frontend state.
5. Approving an SOP changes its status to `Approved`.
6. Publishing an approved SOP changes its status to `Published`.
7. Published SOPs appear in the Walkthroughs page.
8. Users can preview the published walkthrough step by step.

The retry action currently simulates re-running SOP generation from existing recording data. It does not mean recording the workflow again.

## Limitations

This prototype does not currently include:

* Backend API integration
* Database persistence
* Real user authentication
* Real recording capture integration
* Real screenshot storage
* Real PDF or document export
* Delete, remove, or unpublish actions

The login page is currently implemented as a frontend-only demo login. It is used to show the intended entry flow, but it is not connected to real authentication yet.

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
* Generated SOPs should be linked to their source recordings.
* SOP edits, approval actions, publishing actions, retry actions, and workflow name updates should be saved through backend APIs.
* Workflow name updates should be persisted and reflected across Recordings, Generated SOPs, and Walkthroughs.
* Published SOPs should be available as step-by-step walkthroughs.
* Real authentication should replace the current frontend-only login.
* Delete, remove, or unpublish actions should be added where appropriate.
* Export should generate a real downloadable SOP or walkthrough document, such as a PDF.
* The final product is implemented as a desktop app, so export generation should be handled through the desktop app or backend service.
