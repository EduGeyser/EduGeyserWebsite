# EduGeyser Website

The website of [EduGeyser](https://github.com/EduGeyser/EduGeyser), online at [edugeyser.org](https://edugeyser.org). It is built with [Docusaurus 3](https://docusaurus.io/).

This repository is a fork of [GeyserMC/GeyserWebsite](https://github.com/GeyserMC/GeyserWebsite). The homepage, the download page and the Education pages in the wiki are EduGeyser's own. Most other wiki pages come from upstream and describe Geyser, which EduGeyser is built on.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for more information.

## Project Structure

- [`blog/`](/blog/): Blog markdown files
- [`wiki/`](/wiki/): Wiki markdown files
    - [`api/`](/wiki/api/): REST API documentation
    - [`floodgate/`](/wiki/floodgate/): Floodgate and EduFloodgate documentation
    - [`geyser/`](/wiki/geyser/): Geyser and EduGeyser documentation
        - [`education/`](/wiki/geyser/education/): Education documentation
    - [`other/`](/wiki/other/): Other projects documentation
- [`i18n/`](/i18n/): Translations for the website
- [`openapi/`](/openapi/): OpenAPI specification files used to generate REST API documentation
- [`src/`](/src/): Source of the website
    - [`components/`](/src/components/): React components
    - [`css/`](/src/css/): Styles
    - [`data/`](/src/data/): Data files, such as hosting providers and supported Minecraft versions
    - [`pages/`](/src/pages/): Pages of the website
    - [`plugins/`](/src/plugins/): Docusaurus plugins of this site
    - [`renderer/`](/src/renderer/): Renderer for thumbnails
    - [`theme/`](/src/theme/): Overrides to the base Docusaurus theme, such as Font Awesome icons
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

`yarn re-gen` deletes the generated pages (`yarn clean-all`) and creates them again (`yarn gen-all`).

## Quick Start

You need Node.js 22 or later. Yarn 4 runs through [Corepack](https://github.com/nodejs/corepack). Node.js 25 and later do not include Corepack, so install it first on those versions:

```sh
npm install --global corepack
```

Then enable Corepack, clone the repository, install the dependencies and start the development server:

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

The production build finds broken links, which the development server does not. If the build runs out of memory, set `NODE_OPTIONS=--max-old-space-size=8192`, as the deploy workflow does.
