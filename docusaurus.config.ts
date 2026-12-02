import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { docOgRenderer, blogOgRenderer, pageOgRenderer } from './src/renderer/ImageRenderers';

const defaultLocale = 'en';

// English only. The upstream translations in i18n/ are of upstream's text, not of this site's.
const locales = [defaultLocale];

const customLocaleConfigs: Record<string, Record<string, any>> = {
    crp: {
        label: 'Crowdin',
        direction: 'ltr',
        htmlLang: 'crp',
        calendar: 'gregory',
        path: 'crp',
    },
};

const config: Config = {
    title: 'EduGeyser',
    tagline: 'Connect Minecraft Education Edition to Java Servers',
    favicon: 'img/favicon.ico',

    url: 'https://edugeyser.org',
    baseUrl: '/',

    organizationName: 'EduGeyser',
    projectName: 'EduGeyserWebsite',

    onBrokenLinks: 'throw',

    i18n: {
        defaultLocale,
        locales,
        localeConfigs: Object.fromEntries(
            locales.map((locale) => [
                locale,
                {
                    ...customLocaleConfigs[locale],
                    baseUrl: locale === defaultLocale ? '/' : `/${locale}/`,
                },
            ])
        ),
    },

    markdown: {
        mermaid: true,
        hooks: {
            onBrokenMarkdownLinks: 'warn'
        },
        ...(process.env.DOCUSAURUS_CURRENT_LOCALE === 'crp' ? {
        preprocessor: ({ fileContent }) => {
            const lines = fileContent.split('\n');

            for (let i = 0; i < lines.length; i++) {
                if (lines[i].startsWith('#')) {
                    const lastOpenCurly = lines[i].lastIndexOf('{');
                    const lastCloseCurly = lines[i].lastIndexOf('}');
                    if (lastCloseCurly !== -1 && lastOpenCurly !== -1 && lastCloseCurly > lastOpenCurly) {
                        const curly = lines[i].substring(lastOpenCurly, lastCloseCurly + 1);
                        lines[i] = lines[i].replace(curly, '').replace('\\', '') + ' ' + curly;
                    }
                }
            }

            return lines.join('\n');
        }
        } : {})
    },

    presets: [
        [
            'classic',
            {
                docs: {
                    sidebarPath: require.resolve("./sidebars.ts"),
                    editUrl:
                        'https://github.com/EduGeyser/EduGeyserWebsite/tree/master/',

                    routeBasePath: '/wiki',
                    docItemComponent: "@theme/ApiItem",
                    path: 'wiki',
                },
                blog: {},
                theme: {
                    customCss: './src/css/custom.scss',
                },
            } satisfies Preset.Options,
        ],
    ],

    plugins: [
        [
            'docusaurus-plugin-openapi-docs',
            {
                id: "api",
                docsPluginId: "classic",
                config: {
                    'downloads.geysermc.org': {
                        specPath: "openapi/downloads.json",
                        outputDir: "wiki/api/downloads.geysermc.org",
                        sidebarOptions: {
                            groupPathsBy: "tag",
                        },
                    },
                    'api.geysermc.org': {
                        specPath: "openapi/global.json",
                        outputDir: "wiki/api/api.geysermc.org",
                        sidebarOptions: {
                            groupPathsBy: "tag",
                        },
                    }
                }
            },
        ],
        [
            '@kas-tle/docusaurus-og',
            {
                path: './preview-images',
                imageRenderers: {
                    'docusaurus-plugin-content-docs': docOgRenderer,
                    'docusaurus-plugin-content-pages': pageOgRenderer,
                    'docusaurus-plugin-content-blog': blogOgRenderer,
                },
            },
        ],
        'docusaurus-plugin-sass',
        './src/plugins/create-versions-json.ts',
        [
            './src/plugins/crowdin-sync.ts',
            {
                projectId: 11,
                markdownFolders: [
                    { path: 'wiki', destination: 'docusaurus-plugin-content-docs/current' },
                    { path: 'blog', destination: 'docusaurus-plugin-content-blog' },
                ],
                jsonKeyExclusions: [
                    'providers.provider.',
                    'sidebar.apiSidebar.',
                    'link.item.label.Geyser',
                    'link.item.label.Floodgate',
                    'link.item.label.Crowdin',
                    'link.item.label.Discord',
                    'link.item.label.GitHub',
                    'link.item.label.Reddit',
                    'link.item.label.Twitter',
                    'title',
                    'item.label.Geyser',
                    'item.label.Floodgate'
                ]
            }
        ],
        [
            '@docusaurus/plugin-client-redirects',
            {
                // The Education pages were a section of their own until they moved into the main documentation
                redirects: [
                    { from: '/wiki/geyser/education/setup', to: '/wiki/geyser/setup' },
                    { from: '/wiki/geyser/education/connection-methods', to: '/wiki/geyser/connection-methods' },
                    { from: '/wiki/geyser/education/edufloodgate', to: '/wiki/floodgate/education' },
                    { from: '/wiki/geyser/education/troubleshooting', to: '/wiki/geyser/common-issues' },
                ],
            },
        ],
        './src/plugins/output-locales.ts',
        './src/plugins/modify-webpack.ts',
    ],
    themes: ["docusaurus-theme-openapi-docs", "@docusaurus/theme-mermaid"],

    headTags: process.env.DOCUSAURUS_CURRENT_LOCALE === 'crp' ? [
        {
            tagName: 'script',
            attributes: {
              type: 'text/javascript',
            },
            innerHTML: `
                var _jipt = [];
                _jipt.push(['project', '88ac5ea17501f26d48048e17e149fee3']);
                _jipt.push(['domain', 'geysermc']);
                _jipt.push(['before_dom_insert', function(text, node, attribute) {
                    return text.replace(/.?\{#[^}]+\}/g, '');
                }]);
            `
        },
        {
            tagName: 'script',
            attributes: {
              type: 'text/javascript',
              src: '//cdn.crowdin.com/jipt/jipt.js'
            }
        }
    ] : [],

    themeConfig: {
        image: 'img/site/geyser.webp',
        navbar: {
            title: 'EduGeyser',
            logo: {
                alt: 'EduGeyser logo',
                src: 'img/apple-touch-icon.png',
            },
            items: [
                {
                    type: 'dropdown',
                    label: 'Wiki',
                    className: 'header-wiki-link',
                    position: 'left',
                    to: 'wiki/',
                    items: [
                        {
                            type: 'doc',
                            docId: 'geyser/index',
                            label: 'EduGeyser',
                        },
                        {
                            type: 'doc',
                            docId: 'floodgate/index',
                            label: 'EduFloodgate',
                        },
                        {
                            type: 'doc',
                            docId: 'api/index',
                            label: 'REST APIs',
                        },
                        {
                            type: 'doc',
                            docId: 'other/index',
                            label: 'Other',
                        },
                    ]
                },
                {
                    to: 'blog',
                    label: 'Blog',
                    position: 'left',
                    className: 'header-blog-link'
                },
                {
                    type: 'dropdown',
                    label: 'Utilities',
                    className: 'header-utilities-link',
                    position: 'left',
                    items: [
                        {

                            to: 'utilities/dump-viewer',
                            label: 'Dump Viewer',
                        }
                    ]
                },
                {
                    to: 'download',
                    label: 'Download',
                    position: 'left',
                    className: 'header-download-link'
                },
                // TODO: hidden until the hosting page launches
                // {
                //     to: 'hosting',
                //     label: 'Hosting',
                //     position: 'left',
                //     className: 'header-hosting-link'
                // },
                { // Name on mobile sidebar specified in custom.scss
                    href: 'https://github.com/EduGeyser',
                    position: 'right',
                    className: 'header-github-link'
                },
                { // Name on mobile sidebar specified in custom.scss
                    href: 'https://discord.gg/WUHDqBxwdD',
                    position: 'right',
                    className: 'header-discord-link'
                },
                ...(locales.length > 1 ? [{
                    type: 'localeDropdown',
                    position: 'right',
                } as const] : []),
            ],
        },
        footer: {
            logo: {
                alt: 'EduGeyser logo',
                src: 'img/site/geyser-text.svg',
                href: '/',
                width: 430,
            },
            copyright: `Copyright © ${new Date().getFullYear()} EduGeyser. Built with Docusaurus.<br>This website is not an official Minecraft website and is not associated with Mojang Studios or Microsoft. All product and company names are trademarks or registered trademarks of their respective holders. Use of these names does not imply any affiliation or endorsement by them.`,
            links: [
                {
                    title: 'Wiki',
                    items: [
                        {
                            label: 'EduGeyser',
                            to: 'wiki/geyser/setup',
                        },
                        {
                            label: 'EduFloodgate',
                            to: 'wiki/floodgate/setup',
                        },
                        {
                            label: 'REST APIs',
                            to: 'wiki/api/api.geysermc.org/global-api',
                        },
                        {
                            label: 'Other',
                            to: 'wiki/other/geyserintegratedpack',
                        },
                    ],
                },
                {
                    title: 'Downloads',
                    items: [
                        {
                            label: 'EduGeyser',
                            to: 'download?project=geyser',
                        },
                        {
                            label: 'EduFloodgate',
                            to: 'download?project=floodgate',
                        },
                        {
                            label: 'Other',
                            to: 'download?project=other-projects',
                        }
                    ],
                },
                {
                    title: 'Community',
                    items: [
                        {
                            label: 'Discord',
                            href: 'https://discord.gg/WUHDqBxwdD',
                        },
                        {
                            label: 'GitHub',
                            href: 'https://github.com/EduGeyser',
                        },
                        {
                            label: 'Codeberg mirror',
                            href: 'https://codeberg.org/SendableMetatype/EduGeyser',
                        },
                    ],
                },
                {
                    title: 'More',
                    items: [
                        {
                            label: 'Blog',
                            to: 'blog',
                        },
                        {
                            label: 'Website source',
                            href: 'https://github.com/EduGeyser/EduGeyserWebsite',
                        },
                    ],
                },
            ]
        },
        prism: {
            theme: prismThemes.github,
            darkTheme: prismThemes.dracula,
            additionalLanguages: [
                'bash', 'batch', 'java', 'json', // Docs
                'php', 'powershell', 'csharp', 'ruby' // API examples
            ],
        },
        colorMode: {
            defaultMode: 'dark',
            disableSwitch: false,
            respectPrefersColorScheme: false,
        },
        docs: {
            sidebar: {
                hideable: true,
            }
        },
        algolia: {
            appId: '0DTHI9QFCH',
            apiKey: '3cc0567f76d2ed3ffdb4cc94f0ac9815',
            indexName: 'geysermc',
            contextualSearch: true,
            searchPagePath: 'search',
        },
        metadata: [
            { name: 'theme-color', content: '#25c2a0' },
        ],
    } satisfies Preset.ThemeConfig,

    future: {
        faster: {
            swcJsLoader: true,
            swcJsMinimizer: true,
            // The SWC HTML minifier drops optional </p> tags. docusaurus-og then rewrites each page
            // with a parser that doesn't know they are optional and nests the next list or quote inside the paragraph.
            swcHtmlMinimizer: false,
            lightningCssMinimizer: true,
            mdxCrossCompilerCache: true,
            rspackBundler: true,
            rspackPersistentCache: true,
            ssgWorkerThreads: true,
            gitEagerVcs: true,
        },
        v4: true,
    },
};

export default config;
