
## Overview

This is a lost and found application for organizations.

## Getting Started

### Installation

To begin, install the required dependencies using the following command:

```bash
pnpm i
```

# Development Server

After installing the dependencies, and adding configuration variables and running database migrations

run the development server:

```bash
pnpm dev
```

# Env Variables

Worker bindings live in `cloudflare.config.ts`. For local Worker development, copy
`.dev.vars.example` to `.dev.vars` and fill in the secrets.

# Cloudflare Worker

```bash
pnpm typecheck      # cf workers types + vinext typegen + tsc
pnpm build:vinext   # build the Worker
pnpm start:vinext   # preview the built Worker
pnpm exec cf deploy # deploy the Worker (lost-found)
```

The Worker runs at https://lost.nandan.fyi. Neon Postgres is reachable through the
`HYPERDRIVE` binding, uploads go to the `lost-and-found` R2 bucket (`IMAGES`), and
secrets are set with `cf secret put <NAME>` (listed in `.dev.vars.example`).