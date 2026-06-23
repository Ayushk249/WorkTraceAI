# Desktop Recorder

Owner: Person A

Electron desktop app for recording workflows.

Responsibilities:

- Start, pause, and stop workflow recording
- Capture mouse clicks, coordinates, timestamps, active app/window title, and screenshots
- Generate session JSON using the shared schema
- Send session JSON and screenshot references to the FastAPI backend

Main integration point:

```text
POST /api/sessions
```
