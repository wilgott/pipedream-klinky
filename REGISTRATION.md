# Register and publish the Klinky Pipedream integration

The code is ready in this folder. You only need to complete the platform registrations below.

## 1. Create a Pipedream account

1. Sign up at [pipedream.com](https://pipedream.com)
2. Install the CLI: [docs/cli/install](https://pipedream.com/docs/cli/install)
3. Run `pd login`

## 2. File the app registration issue (required first)

Pipedream must register the app slug before private testing works.

Open a GitHub issue using their template:

https://github.com/PipedreamHQ/pipedream/issues/new?template=app---service-integration.md

Use the draft in `APP_REGISTRATION_ISSUE.md` in this repo.

Wait for Pipedream to provision the `klinky` app slug and auth fields.

## 3. Private publish and test

After the slug is provisioned:

```bash
cd integrations/pipedream-klinky
pd publish components/klinky/actions/create-link/create-link.mjs --dev
pd publish components/klinky/actions/get-link/get-link.mjs --dev
pd publish components/klinky/actions/list-links/list-links.mjs --dev
pd publish components/klinky/actions/update-link/update-link.mjs --dev
pd publish components/klinky/actions/update-variants/update-variants.mjs --dev
pd publish components/klinky/actions/delete-link/delete-link.mjs --dev
pd publish components/klinky/actions/get-clicks/get-clicks.mjs --dev
```

Build test workflows in Pipedream using **My Actions**.

## 4. Submit to the public registry

1. Fork [PipedreamHQ/pipedream](https://github.com/PipedreamHQ/pipedream)
2. Copy `components/klinky/` from this repo into your fork
3. Run the monorepo lint (`pnpm` per their CONTRIBUTING guide)
4. Open a PR with all 7 actions + app README
5. Address review feedback until merged

After merge, Klinky appears at `pipedream.com/apps/klinky`.

## 5. Optional: standalone GitHub repo

If you want a public repo separate from klinky.io (mirroring n8n):

```bash
cd integrations/pipedream-klinky
git init
git add .
git commit -m "Initial release of pipedream-klinky"
gh repo create wilgott/pipedream-klinky --public --source=. --remote=origin --push
```

## What is already done

- `klinky.app.mjs` with API key auth and shared HTTP methods
- 7 V1 actions matching the n8n operation contract
- Shared variant/geo helpers in `common/utils.mjs`
- Example workflow recipes in `examples/workflows/`
- App README for marketplace listing

## Owner-only checklist

- [ ] Pipedream account created
- [ ] `[APP] Klinky` GitHub issue filed
- [ ] App slug `klinky` provisioned by Pipedream team
- [ ] All 7 actions privately published and tested
- [ ] Registry PR submitted to PipedreamHQ/pipedream
- [ ] PR merged and marketplace page live
