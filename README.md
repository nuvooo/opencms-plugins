# OpenCMS Plugins

The official plugin marketplace for [OpenCMS](https://github.com/nuvooo/opencms).

OpenCMS reads `catalog.json` from this repository to populate the in-app
**Marketplace** (Admin → Marketplace). Each entry points at a packaged `.zip`
under [`dist/`](./dist) that the CMS downloads and installs on demand.

## Repository layout

```
catalog.json          # Marketplace index consumed by OpenCMS
plugins/<id>/          # Plugin sources (manifest.json + docs)
dist/<id>-<ver>.zip    # Built, downloadable packages
scripts/build.mjs      # Packages plugins/ into dist/ and refreshes catalog.json
```

## Available plugins

| Plugin            | Description                                                              |
| ----------------- | ------------------------------------------------------------------------ |
| [SEO](./plugins/seo) | sitemap.xml, robots.txt and site-wide meta defaults for search engines. |

## Catalog format

`catalog.json` is the marketplace index. OpenCMS validates it and shows each
plugin in the Marketplace UI.

```jsonc
{
  "version": 1,
  "name": "OpenCMS Plugin Marketplace",
  "plugins": [
    {
      "id": "seo",                       // kebab-case, matches the manifest id
      "name": "SEO",
      "description": "…",
      "version": "1.0.0",
      "icon": "Search",                  // lucide icon name used in the sidebar
      "author": "nuvooo",
      "homepage": "https://github.com/nuvooo/opencms-plugins/tree/main/plugins/seo",
      "downloadUrl": "dist/seo-1.0.0.zip"      // relative to catalog.json
    }
  ]
}
```

`downloadUrl` is resolved **relative to the catalog's own location**, so the same
catalog works whether OpenCMS loads it over `https` from a branch or from a local
`file:` checkout. It may also be an absolute `http(s):`/`file:` URL.

OpenCMS resolves the catalog from the `PLUGIN_MARKETPLACE_URL` environment
variable, which defaults to the raw `catalog.json` in this repository. For local
development you can point it at a checked-out copy with a `file:` URL, e.g.
`PLUGIN_MARKETPLACE_URL=file:///path/to/opencms-plugins/catalog.json`.

## Authoring a new plugin

1. Create `plugins/<id>/manifest.json`:

   ```json
   {
     "id": "<id>",
     "name": "My Plugin",
     "description": "What it does.",
     "version": "1.0.0",
     "icon": "Puzzle",
     "navItems": [{ "path": "/admin/<id>", "label": "My Plugin", "icon": "Puzzle" }]
   }
   ```

2. Add a row to `catalog.json` (or let `build.mjs` fill in the derived fields).
3. Run `node scripts/build.mjs` to produce `dist/<id>-<version>.zip` and refresh
   the catalog.
4. Commit `plugins/`, `dist/` and `catalog.json`.

The `id` must be lowercase kebab-case and must not collide with an OpenCMS core
plugin id (`dashboard`, `entries`, `content-types`, `media`, `locales`,
`api-tokens`, `plugins`, `tenants`).
