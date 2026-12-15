# n8n-nodes-storequant

This is an n8n community node. It lets you use [StoreQuant](https://storequant.com) in your n8n workflows.

StoreQuant is the intelligence layer for ecommerce: every brand's Meta ads, Shopify store, tech stack, traffic and
offers, read daily, with the signals that say what changed.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Compatibility](#compatibility) · [Usage](#usage) · [Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community
nodes documentation and install `n8n-nodes-storequant`.

## Operations

**Brand**

- **Search**: find brands by name or domain (filter by country, preset, sort)
- **Get**: one brand with its live ad statistics, traffic and Proven status
- **Get Ads**: the brand's Meta ads, newest first (filter by status and format)
- **Get Tech Stack**: the tools detected on the brand's site, by category
- **Get Store Summary**: the brand's Shopify store: products, stock, launches and theme
- **Get Signals**: grouped signals such as launch bursts, sales, split tests and ad ramps (last 1 to 90 days)
- **Get Changes**: everything that changed on the brand across ads, store, offers and pages (last 1 to 90 days)

**Store**

- **Enrich**: platform, plan, apps, theme, estimated monthly sales and visits, and product counts for up to 50
  storefront domains in one call

**Ad**

- **Search**: Meta ads across every tracked brand by copy, brand, country, format, status, run length and start date

List operations return one item per row and support **Return All**, which follows StoreQuant's cursor pages.

## Credentials

1. Sign in at [app.storequant.com](https://app.storequant.com).
2. Open **Settings > API keys** ([direct link](https://app.storequant.com/settings/api-keys)) and create a key. It
   starts with `ss_live_`.
3. In n8n, create a **StoreQuant API** credential and paste the key. n8n checks it against `GET /v1/me`.

The node sends the key as `Authorization: Bearer <key>` to `https://api.storequant.com`.

## Compatibility

Built with `@n8n/node-cli` and tested against n8n 3.x. Requires n8n 1.0 or later.

## Usage

- **Daily competitor radar**: Schedule Trigger > StoreQuant (Brand > Get Signals, days 1) for each rival > Slack.
- **Lead enrichment**: Google Sheets (list of domains) > StoreQuant (Store > Enrich) > back to the sheet with
  platform, apps and estimated sales.
- **Creative research**: StoreQuant (Ad > Search, filter Min Days Active 30, sort Longest Run) > Notion.

The node is usable as an AI agent tool, so an n8n AI Agent can look up brands, stores and ads on its own.

Brand operations take the brand's UUID or its public slug (for example `ridge`); Brand > Search returns both.

### Workflow templates with the StoreQuant actors on Apify

Ready workflows in [`templates/`](templates) run [StoreQuant's Apify actors](https://apify.com/storequant) through the
official Apify node (`@apify/n8n-nodes-apify`), with your Apify API token. Each one dedupes across runs and alerts or stops when the Apify run fails. In n8n: **Workflows > Import from URL** and paste the file's raw URL
(`https://raw.githubusercontent.com/StoreQuant/n8n-nodes-storequant/main/templates/<file>`).

| Template | Actor | Output |
|---|---|---|
| [`weekly-rival-file-email.json`](templates/weekly-rival-file-email.json) | [Domain to Brand Intelligence](https://apify.com/storequant/domain-to-brand-intelligence), [Facebook & Instagram Ad History](https://apify.com/storequant/meta-ads-library-history), [Ad Transcripts and Hooks Search](https://apify.com/storequant/ad-transcripts-hooks-search), [Advertiser Trigger Feed](https://apify.com/storequant/advertiser-trigger-feed) | The Rival File every Monday by email: a scoreboard of you against your rivals, a Gemini brief (what changed, what each rival is betting on, hooks and ad briefs to make) citing every source, and the rivals' longest-running ads |
| [`competitor-new-meta-ads-to-slack.json`](templates/competitor-new-meta-ads-to-slack.json) | [Facebook & Instagram Ad History](https://apify.com/storequant/meta-ads-library-history) | Competitors' new Facebook and Instagram ads with creative previews, one Slack message per competitor every morning |
| [`competitor-price-changes-to-slack.json`](templates/competitor-price-changes-to-slack.json) | [Shopify Price Tracker](https://apify.com/storequant/shopify-price-tracker) | Competitor price cuts and raises above your threshold, biggest first, with product images, every morning |
| [`new-advertisers-to-slack.json`](templates/new-advertisers-to-slack.json) | [New Advertisers Finder](https://apify.com/storequant/new-advertisers-finder) | Stores that started Meta ads this week, ranked into a daily Slack lead list, each store once |
| [`shopify-stores-using-klaviyo-to-google-sheets.json`](templates/shopify-stores-using-klaviyo-to-google-sheets.json) | [Shopify Store Leads](https://apify.com/storequant/shopify-store-leads) | Shopify stores that installed Klaviyo (or any app), added or updated in a sheet every Monday |
| [`weekly-winning-ads-to-google-sheets.json`](templates/weekly-winning-ads-to-google-sheets.json) | [Winning Ads Finder](https://apify.com/storequant/winning-ads-finder) | The week's winning ads in your niche with inline thumbnails, added or updated in a swipe-file sheet every Monday |
| [`enrich-domains-in-google-sheets.json`](templates/enrich-domains-in-google-sheets.json) | [Domain to Brand Intelligence](https://apify.com/storequant/domain-to-brand-intelligence) | A sheet of domains cleaned, deduplicated and enriched with ads, store, apps, traffic, revenue and ad spend estimates |

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [StoreQuant API documentation](https://api.storequant.com/docs)
- StoreQuant API reference (OpenAPI): `https://api.storequant.com/v1/openapi.json`. It needs your API key, sent as
  `Authorization: Bearer <key>`.
- [StoreQuant n8n workflow templates](https://storequant.com/guides/n8n)

## Version history

- **0.1.3**: Updated README and workflow templates with refreshed actor titles and neutral descriptions.
- **0.1.2**: README: the OpenAPI reference needs an API key.
- **0.1.0**: Brand (search, get, ads, tech stack, store summary, signals, changes), Store (enrich), Ad (search).
