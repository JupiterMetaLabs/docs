# docs
documentation


## Zara (AI chat)

Zara's questions go to `/api/zara` on the docs server (`server/`), which holds the Gemini key. The key never reaches the browser. Zara is off by default, and the docs search works without it.

To turn it on, set these on the hosting service:

| Variable | Value |
|---|---|
| `GEMINI_API_KEY` | A new key, stored as a secret |
| `ZARA_ENABLED` | `true` |
| `ZARA_DAILY_LIMIT` | Optional. Questions per day per running container, 1000 by default |

The limits live in memory, so each container counts its own and a restart clears them. Also set a quota or budget on the key at Google.

Test the endpoint with `node --test server/zara.test.mjs`.
