## App / Service Integration Request: Klinky

### App name
Klinky

### App slug
`klinky`

### Description
Klinky is a smart link platform for short links, A/B split routing, geo routing, and click tracking. Users create links in Klinky and want to automate link creation, variant updates, and click export from Pipedream workflows.

Website: https://klinky.io
API docs: https://docs.klinky.io/guide/api/links
Auth docs: https://docs.klinky.io/guide/api/authentication

### Authentication
- Type: API key (`keys`)
- Header: `X-API-Key: {api_key}`
- Optional custom field: `base_url` (default `https://klinky-api.fly.dev/api/v1`)
- Credential test: `GET /public/links?page=1&per_page=1`

### Desired actions (V1)
1. Create Link — `POST /public/links`
2. Get Link — `GET /public/links/{id}`
3. List Links — `GET /public/links`
4. Update Link — `PUT /public/links/{id}`
5. Update Variants — `PUT /public/links/{id}/variants`
6. Delete Link — `DELETE /public/links/{id}`
7. Get Clicks — `GET /public/links/{id}/clicks`

### Desired triggers (future)
- New Click (instant) — not available yet; Klinky does not expose outbound click webhooks today. Actions-only for V1.

### Test credentials
We can provide a test API key via secure channel if needed.

### Component PR
We will submit a PR with `components/klinky/` once the app slug is provisioned.

Reference staging repo layout: https://github.com/wilgott/klinky.io/tree/main/integrations/pipedream-klinky

### Logo
Klinky SVG logo available in the staging repo at `components/klinky/klinky.svg`.
