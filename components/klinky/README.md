# Klinky

Create and manage Klinky smart links from Pipedream workflows.

## Overview

Klinky helps automation teams generate short links, manage destination variants, rebalance traffic, and export click events without leaving Pipedream.

## Getting Started

1. Create a Klinky account at [klinky.io](https://klinky.io)
2. Create a secret API key (`klinky_sk_...`) in **Settings → API Keys**
3. Connect your Klinky account in Pipedream when adding any Klinky action
4. Use the actions below in your workflows

## Authentication

- **Base URL**: `https://klinky-api.fly.dev/api/v1`
- **Header**: `X-API-Key: {api_key}`

Docs: [docs.klinky.io/guide/api/authentication](https://docs.klinky.io/guide/api/authentication)

## Actions

- **Create Link** — single destination, A/B split, or geo-routed links
- **Get Link** — fetch one link by ID
- **List Links** — paginated link list
- **Update Link** — metadata, active state, geo rules, conversion settings
- **Update Variants** — replace destinations and weights
- **Delete Link** — soft-delete a link
- **Get Clicks** — export click events with optional date filters

## Troubleshooting

- **401 Unauthorized**: verify your API key and plan includes API access
- **403 Forbidden**: write operations require a secret key (`klinky_sk_...`)
- **Variant weight errors**: all variant weights must sum to 100
- **Invalid app slug**: the Klinky app must be registered by the Pipedream team before private publish works

## Links

- Product: [klinky.io](https://klinky.io)
- API docs: [docs.klinky.io/guide/api/links](https://docs.klinky.io/guide/api/links)
- Integration page: [klinky.io/integrations/pipedream](https://klinky.io/integrations/pipedream)
