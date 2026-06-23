# SEO

Search engine optimization for OpenCMS.

This plugin adds an **SEO** section to the admin panel and exposes the public
endpoints search engines expect:

- **`GET /api/seo/sitemap.xml`** — an XML sitemap generated from your published
  entries plus the site URL configured in the SEO settings.
- **`GET /api/seo/robots.txt`** — a `robots.txt` served from the SEO settings,
  with a sensible default that points crawlers at the sitemap.
- **Meta defaults** — a default title template, description, Open Graph image and
  Twitter handle that the front-end can fall back to when an entry has no
  per-page metadata.

## Installation

Install it straight from the OpenCMS admin panel:

1. Open **Admin → Marketplace**.
2. Find **SEO** and click **Install**.
3. Open **Admin → SEO** and fill in your site URL and defaults.

The marketplace downloads the packaged plugin (`dist/seo-1.0.0.zip`) from this
repository and installs it into the running CMS. The feature code itself ships
with OpenCMS and stays dormant (returns `403`) until the `seo` plugin is
installed and enabled — installing this package flips it on.

## Settings

| Field                | Description                                                        |
| -------------------- | ------------------------------------------------------------------ |
| `siteUrl`            | Canonical base URL, e.g. `https://example.com`. Used in the sitemap. |
| `siteName`           | Site name used in the default title template.                      |
| `titleTemplate`      | Title pattern, e.g. `%s · Acme`. `%s` is replaced by the page title. |
| `defaultDescription` | Fallback meta description.                                         |
| `robotsTxt`          | Raw `robots.txt` body. Leave empty to use the generated default.   |
| `sitemapEnabled`     | Whether `sitemap.xml` is served.                                   |
| `ogImageUrl`         | Default Open Graph / social share image.                           |
| `twitterHandle`      | Default `@handle` for Twitter cards.                               |
