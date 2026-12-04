# BIS — Be there. Meet your people.

BIS is an event discovery and community concept for finding company at concerts, sports events, festivals and public activities.

## Current MVP

- Responsive Russian-language landing and event discovery page
- Event cards with detail dialogs
- Category filters and text search
- Session-only "join the group" interaction
- Community and safety information
- Guest-first browsing; no forced sign-up wall

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current limitations

This first version is a frontend prototype. Event data is demo content in `app/page.tsx`. Sign-in, persistent profiles, database, chat, event submission and moderation are not connected yet. Do not treat demo attendee counts or event listings as live information.

## Planned next steps

1. Confirm product rules and event data model.
2. Add a database and secure server-side API.
3. Add authentication and profile controls.
4. Add event creation, reporting and moderation workflows.
5. Add real attendee groups and messaging only after safety and privacy controls are designed.

## Safety baseline

BIS is designed around public events and respectful community participation. Any production release needs clear age rules, privacy controls, reporting, moderation and safeguards against unwanted contact.
