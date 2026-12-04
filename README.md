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

## BIS+ demo subscription (planned)

Build a clearly labeled, interactive BIS+ subscription preview as part of the next demo release.

- Add a BIS+ plan page describing premium discovery features.
- Add a subscription checkout/confirmation screen with a demo-only payment flow; do not collect or process real payment details.
- Show a sample price (illustrative only, e.g. 299 RUB/month) and a clear "demo — no charge" label.
- Include a demo subscription state in the UI: free, BIS+ active, and cancel/expired states, with a way to reset the demo.
- Preview premium features such as expanded interest filters, richer recommendations, and profile statistics.
- Keep core safety features and basic discovery available to everyone. Identity verification must not require a paid subscription.
- Do not request, upload, or store passport images or other identity documents in the demo. Real identity checks require a vetted verification provider, explicit consent, privacy/legal review, and secure handling of verification results.
- Mark all demo subscription and verification states as simulated; do not imply that a user has actually paid or been identity-verified.

## Safety baseline

BIS is designed around public events and respectful community participation. Any production release needs clear age rules, privacy controls, reporting, moderation and safeguards against unwanted contact.
