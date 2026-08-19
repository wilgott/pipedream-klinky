# Owner Steps — Pipedream Integration

These are the actions only you (the owner) need to take. The component code is complete and ready to publish.

## Prerequisites

- Pipedream account at [pipedream.com](https://pipedream.com)
- Node.js 18+ and the Pipedream CLI

---

## Step 1 — Create your Pipedream account and install the CLI

1. Sign up at [pipedream.com](https://pipedream.com)
2. Install the CLI:
   ```bash
   npm install -g @pipedream/sdk
   # or follow: https://pipedream.com/docs/cli/install
   ```
3. Authenticate:
   ```bash
   pd login
   ```

---

## Step 2 — File the [APP] GitHub issue

Pipedream must register the app slug before private testing works.

1. Open the issue template:
   [https://github.com/PipedreamHQ/pipedream/issues/new?template=app---service-integration.md](https://github.com/PipedreamHQ/pipedream/issues/new?template=app---service-integration.md)
2. Copy the contents of `APP_REGISTRATION_ISSUE.md` into the form
3. Submit and wait for the Pipedream team to provision the `klinky` app slug and auth fields (typically a few business days)

---

## Step 3 — Privately publish and test all 7 actions

Once the `klinky` slug is provisioned, run from the repo root:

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

Build and test each action in Pipedream using **My Actions**.

---

## Step 4 — Submit a registry PR

1. Fork [PipedreamHQ/pipedream](https://github.com/PipedreamHQ/pipedream)
2. Copy `components/klinky/` from this repo into your fork under `components/klinky/`
3. Run the monorepo lint (see their CONTRIBUTING guide — they use `pnpm`)
4. Open a PR with all 7 actions, `klinky.app.mjs`, and the app README
5. Address review feedback until merged

After merge, Klinky appears at `pipedream.com/apps/klinky`.

---

## Owner checklist

- [ ] Pipedream account created and CLI authenticated
- [ ] `[APP] Klinky` GitHub issue filed at PipedreamHQ/pipedream
- [ ] App slug `klinky` provisioned by Pipedream team
- [ ] All 7 actions privately published (`--dev`) and tested
- [ ] Registry PR submitted to PipedreamHQ/pipedream
- [ ] PR merged and `pipedream.com/apps/klinky` live
