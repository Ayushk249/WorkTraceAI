# AI Worker

Owner: Person C

Service/module for converting recorded workflow sessions into draft SOPs.

Responsibilities:

- Load session JSON and screenshots
- Clean noisy events
- Group raw events into meaningful step candidates
- Send structured context to an LLM
- Return structured SOP JSON
- Save generated SOP data back through the backend/database layer

Expected output:

```json
{
  "title": "Create Weekly Report",
  "summary": "Draft SOP generated from a recorded workflow.",
  "steps": [
    {
      "stepNumber": 1,
      "title": "Open the report file",
      "instruction": "Open the required report file in the relevant application.",
      "screenshotRef": "screenshots/evt_001.png",
      "confidence": 0.82
    }
  ]
}
```
