# Smart City Access Policy Demo

A React/Vite hackathon prototype for exploring how sample roles see fictional
Traffic, Water, and Power API responses. No registration or credentials are
used. This is a client-side teaching demo, not an API gateway or security control.

## Run locally
Requires Node.js 20.19+ (or 22.12+).
```sh
npm ci
npm test
npm run dev
```
Open the local URL shown by Vite. To check the production build, run
`npm run build` then `npm run preview`.

## Walk through the demo

1. Open **Explore demo roles** and choose **City Officer**.
2. Open the Traffic API sample and proceed to its fictional data. Water is
   unavailable for this role.
3. Exit and enter as **Auditor** to see the local audit entry, but no API data
   controls.

The session is in memory. Only fictional audit entries persist (up to 200, in
this browser). If upgrading from the previous demo, obsolete app-specific
account, token, and audit keys are discarded on first load; unrelated browser
storage is untouched.

The demo uses system font fallbacks and does not fetch live city or third-party data.

No backend, actual authentication, TLS configuration, rate limiting, city
connectivity, or security/compliance certification is provided. Do not enter
or integrate real operational data. The UI illustrates a policy decision; it
does not enforce server-side access.
