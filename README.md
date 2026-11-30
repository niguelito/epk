# EPK website thing for friend

## Build and deploy

Run `npm ci` and `npm run build`. Deploy the contents of `dist/` to the root of a static web host with directory index support. Each route has its own `index.html`. The host only serves the exported files, and the contact form opens an email draft on the visitor’s device.

Use `npm run dev` for local development.
