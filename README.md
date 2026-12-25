# SilfraFissure.org

Independent, server-rendered Silfra fissure trip planner. Next.js App Router, TypeScript, local editorial data and Viator listing photos. No accounts, public database or runtime Viator API calls are required. Visitor and page-view counts use Vercel Web Analytics after the site is deployed on Vercel.

## Run locally

Node 22.13+ and npm:

```sh
npm ci
npx next dev --port 3004
```

Open `http://localhost:3004`. `npm run lint`, `npm test` and `npm run build` check the project.

## Launch architecture

- `/` homepage and trip planner
- `/tours`, `/snorkeling`, `/diving`
- `/self-drive`, `/from/reykjavik`
- `/golden-circle`, `/combo-tours`, `/private-tours`
- Decision pages: `/drysuit-vs-wetsuit`, `/requirements`, `/prices`, `/getting-there`, `/best-time-to-visit`
- `/plan`, `/compare`

## Catalog

`data/tours.json` is the reviewed Silfra catalog. Keep unknown fields as `unknown` or `null`. Do not infer suit type, photo inclusion, pickup or certification rules from a listing title when the API data does not confirm them.

Tour cards and guide pages use listing photos from the Viator Partner API, labeled “Tour photo via Viator” and linked to the source tour.

## Deploy later

Use `silfrafissure` as the project root, Node 22.x and the Next.js preset. Connect `silfrafissure.org` when ready. Preview deployments disallow crawling; production allows it. Enable Web Analytics on the Vercel project so `<Analytics />` can count visitors and page views.
