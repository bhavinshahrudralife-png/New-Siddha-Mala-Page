# Siddha Mala collection

This repository includes the reviewed page content, original public photography,
React frontend, FastAPI backend, admin editor, and lead-management endpoints.

## Reviewed page

- Public route: `/siddha-mala-collection/` (the original routes also remain available).
- Light, condensed sans-serif headings and readable phone typography.
- Shorter copy and five FAQs.
- Guidance block and the long composition footnote removed.
- All 16 Rudraksha forms in an automatically scrolling photo gallery.
- Customer stories advance every four seconds without a pause button.
- Approved content: `frontend/src/data/publishedPage.json`.
- Backend seed content: `backend/page_defaults.json`.
- Bundled public uploads: `frontend/public/assets/published/`; their source URLs
  and checksums are recorded in `manifest.json` in that directory.

After changing frontend defaults, run `node scripts/sync_page_defaults.js` from
the repository root to keep the backend seed content synchronized.

## Production settings

Keep the existing production database and environment settings when deploying.
The application seeds content only when no landing page exists. Existing leads,
admin users, stored media records, and other collections remain in MongoDB.

Backend environment variables:

- `MONGO_URL`, `DB_NAME`: the existing production MongoDB connection and database.
- `JWT_SECRET`: retain the existing secret.
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`: retain the existing admin account settings.
- `FRONTEND_URL`: the frontend origin, including its scheme, without a path.
- `INTEGRATION_PROXY_URL`, `EMERGENT_LLM_KEY`: retain the existing managed-media
  integration settings if admin uploads use that service.

Frontend build variables:

- `REACT_APP_BACKEND_URL`: the backend base URL, before `/api`.
- `PUBLIC_URL`: `/siddha-mala-collection` when serving the build under that path;
  use an empty value for a root-domain deployment.

Use the existing production deployment process. The backend ASGI entry point is
`server:app` from `backend/`. The frontend build command is `yarn build` from
`frontend/`; serve its `build/` directory with an SPA fallback and route `/api`
requests to the backend at the configured base URL.

## Leads and private information

GitHub contains the code for collecting, storing, editing, searching and exporting
leads. Actual lead records, admin password hashes, database backups, credentials,
and environment files belong in private infrastructure, not this public repository.

Back up the production MongoDB database before a deployment. Reuse that database
to retain all existing leads. This code update does not migrate or replace a
production database, and a fresh database will not contain existing lead records.

The local preview database is separate from production. Verification uses only
synthetic local enquiries and removes those test records afterward.

## Local preview

Run MongoDB and the backend with local environment settings, then run `yarn start`
from `frontend/`. Local settings must not be committed.

For a preview that references existing public hosted uploads, optional development
variables `PREVIEW_MEDIA_ORIGIN` and `PREVIEW_MEDIA_PATH` enable `/preview-media`.
This proxy is not included in the production build. Bundled page assets do not
require it.
