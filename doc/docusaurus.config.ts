import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
    title: 'Flutter Supabase Chat Core',
    tagline: 'Real-time chat for Flutter on Supabase',
    favicon: 'img/favicon.ico',

    url: 'https://flutter-supabase-chat-core.insideapp.it',
    baseUrl: '/',
    // GitHub Pages serves every page with a trailing slash and redirects the other form: canonical links,
    // sitemap and internal links must use the same URL.
    trailingSlash: true,

    organizationName: 'insideapp-srl',
    projectName: 'flutter_supabase_chat_core',

    onBrokenLinks: 'throw',
    onBrokenMarkdownLinks: 'warn',

    headTags: [
        {
            tagName: 'link',
            attributes: {
                rel: 'apple-touch-icon',
                sizes: '180x180',
                href: '/img/apple-touch-icon.png',
            },
        },
        {
            tagName: 'script',
            attributes: {type: 'application/ld+json'},
            innerHTML: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'SoftwareSourceCode',
                name: 'flutter_supabase_chat_core',
                description:
                    'Open-source Flutter package that adds real-time chat to an app with a Supabase backend.',
                url: 'https://flutter-supabase-chat-core.insideapp.it/',
                codeRepository: 'https://github.com/insideapp-srl/flutter_supabase_chat_core',
                sameAs: 'https://pub.dev/packages/flutter_supabase_chat_core',
                programmingLanguage: 'Dart',
                runtimePlatform: 'Flutter',
                author: {
                    '@type': 'Organization',
                    '@id': 'https://insideapp.it/#organization',
                    name: 'InsideApp S.r.l.',
                    url: 'https://insideapp.it/',
                },
            }),
        },
    ],

    i18n: {
        defaultLocale: 'en',
        locales: ['en'],
    },
    presets: [
        [
            'classic',
            {
                docs: {
                    sidebarPath: './sidebars.ts',
                    editUrl:
                        'https://github.com/insideapp-srl/flutter_supabase_chat_core/tree/main/doc/',
                    routeBasePath: '/',
                },

                theme: {
                    customCss: './src/css/custom.css',
                },
                blog: false,
            } satisfies Preset.Options,
        ],
    ],

    themeConfig: {
        // Link preview image (example app screenshot).
        image: 'img/social-card.png',
        colorMode: {
            defaultMode: 'dark',
            disableSwitch: false,
            respectPrefersColorScheme: false,
        },
        navbar: {
            title: 'Supabase Chat Core',
            logo: {
                alt: 'Flyer Chat Logo',
                src: 'img/flyer-chat-logo-dark.svg',
                srcDark: 'img/flyer-chat-logo-light.svg',
            },
            items: [
                {
                    type: 'docSidebar',
                    sidebarId: 'docsSidebar',
                    position: 'left',
                    label: 'Docs',
                },
                {to: 'https://flyer.chat/docs/flutter/introduction/', label: 'Chat UI', position: 'left'},
                {
                    href: 'https://github.com/insideapp-srl/flutter_supabase_chat_core',
                    label: 'GitHub',
                    position: 'right',
                },
            ],
        },
        footer: {
            style: 'dark',
            links: [
                {
                    title: 'Docs',
                    items: [
                        {
                            label: 'Getting started',
                            to: '/',
                        },
                    ],
                },
                {
                    title: 'Community',
                    items: [
                        {
                            label: 'InsideApp',
                            href: 'https://insideapp.it/',
                        },
                        {
                            label: 'GitHub',
                            href: 'https://github.com/insideapp-srl/flutter_supabase_chat_core',
                        },
                    ],
                },
            ],
            copyright: `Copyright © ${new Date().getFullYear()} InsideApp S.r.l. Built with Docusaurus.`,
        },
        prism: {
            theme: prismThemes.github,
            darkTheme: prismThemes.dracula,
        },
    } satisfies Preset.ThemeConfig,
};

export default config;
