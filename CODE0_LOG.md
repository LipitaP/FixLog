# Code0 log

## 1. Understanding the error matching flow

- **What I asked:** "Explain the flow from pasting an error to finding a match"
- **What Code0 suggested:** Traced the flow from App.jsx through the API helper to the /match route, masking, normalisation, hashing and the database lookup.
- **How I checked it:** Compared it with the code, with help from Claude.
- **What I accepted or rejected:** It placed api.js under server/src (it is in client/src), and said file paths are replaced with placeholders (the code removes them).
- **Outcome:** A checked picture of the request flow.

![code0-flow-question](screenshots/code0-flow-question.png)
![code0-flow-answer](screenshots/code0-flow-answer.png)

## 2. Secret masking review

- **What I asked:** Which secrets maskSecrets would miss
- **What Code0 suggested:** Several gaps, including hyphenated API keys, cloud keys, raw JWTs, client_secret and URL tokens.
- **How I checked it:** Claude tested the examples against the rule, and I ran the unit tests.
- **What I accepted or rejected:** Fixed hyphenated API keys. Rejected client_secret and ?token=, which were already masked. Cloud keys and raw JWTs remain a limitation.
- **Outcome:** Added a test; all 5 tests pass.

![code0-masking-question](screenshots/code0-masking-question.png)
![code0-masking-answer](screenshots/code0-masking-answer.png)

## 3. Authentication security review

- **What I asked:** Review auth.js and requireAuth.js for security weaknesses
- **What Code0 suggested:** Rate limiting, JWT algorithm and secret checks, and other hardening.
- **How I checked it:** Claude tested the JWT claims and the same limiter settings (11th failed request returned 429).
- **What I accepted or rejected:** Added rate limiting. The algorithm risk was overstated, and a missing secret does not allow forged tokens.
- **Outcome:** Repeated failed logins are limited to 10 per 15 minutes.

![code0-security-question](screenshots/code0-security-question.png)
![code0-security-answer-1](screenshots/code0-security-answer-1.png)
![code0-security-answer-2](screenshots/code0-security-answer-2.png)
