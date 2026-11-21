# EduGeyser Website

The website for [EduGeyser](https://github.com/EduGeyser/EduGeyser), live at [edugeyser.org](https://edugeyser.org) and built with [Docusaurus 3](https://docusaurus.io/).

This repository is a fork of [GeyserMC/GeyserWebsite](https://github.com/GeyserMC/GeyserWebsite). The wiki keeps upstream's structure while documenting EduGeyser: pages are rewritten where EduGeyser differs from Geyser, and the rest still applies as written upstream.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for more information.

## Project Structure

- [`blog/`](/blog/): Blog markdown files
- [`wiki/`](/wiki/): Wiki markdown files
    - [`api/`](/wiki/api/): REST API documentation
    - [`floodgate/`](/wiki/floodgate/): Floodgate and EduFloodgate documentation
    - [`geyser/`](/wiki/geyser/): Geyser and EduGeyser documentation
    - [`other/`](/wiki/other/): Other projects documentation
- [`i18n/`](/i18n/): Translations for the website
- [`openapi/`](/openapi/): OpenAPI specification files used to generate REST API documentation
- [`src/`](/src/): Source of the website
    - [`components/`](/src/components/): React components
    - [`css/`](/src/css/): Styles
    - [`data/`](/src/data/): Data files, such as hosting providers and supported Minecraft versions
    - [`pages/`](/src/pages/): Pages of the website
    - [`plugins/`](/src/plugins/): Docusaurus plugins for this site
    - [`renderer/`](/src/renderer/): Renderer for thumbnails
    - [`theme/`](/src/theme/): Overrides for the base Docusaurus theme, such as Font Awesome icons
    - [`types/`](/src/types/): TypeScript types
- [`static/`](/static/): Static content
    - [`img/`](/static/img/): Images
- [`docusaurus.config.ts`](/docusaurus.config.ts): Docusaurus configuration file
- [`package.json`](/package.json): Node.js project file and scripts
- [`sidebars.ts`](/sidebars.ts): Site sidebar configuration
- [`tsconfig.json`](/tsconfig.json): TypeScript configuration file
- [`yarn.lock`](/yarn.lock): Yarn lock file for Node.js dependencies

## API Documentation Generation

The REST API pages in `wiki/api/` are generated from the OpenAPI files in `openapi/`. Regenerate them when those files change:

```sh
yarn re-gen
```

`yarn re-gen` deletes the generated pages (`yarn clean-all`) and regenerates them (`yarn gen-all`).

## Quick Start

You need Node.js 22 or later. Yarn 4 runs through [Corepack](https://github.com/nodejs/corepack), which is no longer included in Node.js 25 and later. If you are on Node.js 25 or later, install Corepack first:

```sh
npm install --global corepack
```

Then enable Corepack, clone the repository, install the dependencies, and start the development server:

```sh
corepack enable
git clone https://github.com/EduGeyser/EduGeyserWebsite
cd EduGeyserWebsite
yarn
yarn start
```

To check a production build locally, run:

```sh
yarn build
yarn serve
```

Unlike the development server, the production build checks for broken links. If the build runs out of memory, set `NODE_OPTIONS=--max-old-space-size=8192` (the same setting used by the deploy workflow).
