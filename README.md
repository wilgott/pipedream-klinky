# Klinky Pipedream Integration

Pipedream actions for Klinky smart link automation.

This folder mirrors the n8n integration layout but uses Pipedream's component model: one `.mjs` file per action, copied into the [Pipedream monorepo](https://github.com/PipedreamHQ/pipedream) for public registry listing.

## Install (private testing)

After Pipedream registers the `klinky` app slug:

```bash
pd publish components/klinky/actions/create-link/create-link.mjs --dev
```

Repeat for each action, or publish all 7 from `REGISTRATION.md`.

## Credentials

| Field | Value |
| --- | --- |
| Base URL | `https://klinky-api.fly.dev/api/v1` |
| API Key | `klinky_sk_...` secret key |

## Actions

Same V1 contract as n8n:

| Action | API |
| --- | --- |
| Create Link | `POST /public/links` |
| Get Link | `GET /public/links/{id}` |
| List Links | `GET /public/links` |
| Update Link | `PUT /public/links/{id}` |
| Update Variants | `PUT /public/links/{id}/variants` |
| Delete Link | `DELETE /public/links/{id}` |
| Get Clicks | `GET /public/links/{id}/clicks` |

## Structure

```
components/klinky/
├── klinky.app.mjs          # auth + shared HTTP methods
├── common/                 # constants + variant/geo helpers
└── actions/                # one folder per action
```

## Registration

See [REGISTRATION.md](./REGISTRATION.md). Your only manual steps:

1. Create Pipedream account
2. File `[APP] Klinky` issue (draft in `APP_REGISTRATION_ISSUE.md`)
3. Private publish + test after slug provisioned
4. Submit PR to PipedreamHQ/pipedream

## Links

- Product: [klinky.io](https://klinky.io)
- Docs: [docs.klinky.io](https://docs.klinky.io/)
- n8n equivalent: [github.com/wilgott/n8n-nodes-klinky](https://github.com/wilgott/n8n-nodes-klinky)
