import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

const config: Config = {
  title: "Orcastra Docs",
  tagline: "OOUX Design Tool — Objects, Relationships, CTAs & Attributes",
  favicon: "img/favicon.ico",

  url: "https://docs.orcastra.studio",
  baseUrl: "/",

  trailingSlash: false,

  onBrokenLinks: "throw",
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          routeBasePath: "/",
          editUrl:
            "https://github.com/iansoper/ooux-builder/edit/main/website/",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    navbar: {
      title: "Orcastra Docs",
      logo: {
        alt: "Orcastra Logo",
        src: "orcastra-logo-glyph.svg",
        srcDark: "orcastra-logo-glyph.svg",
        href: "/",
        target: "_self",
        width: 32,
        height: 32,
        className: "custom-navbar-logo-class",
        // style: { border: "solid red" },
      },
      items: [
        {
          type: "docSidebar",
          sidebarId: "helpSidebar",
          position: "left",
          label: "Help",
        },
        {
          href: "https://github.com/iansoper/ooux-builder",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Docs",
          items: [
            {
              label: "Overview",
              to: "/",
            },
          ],
        },
        {
          title: "More",
          items: [
            {
              label: "GitHub",
              href: "https://github.com/iansoper/ooux-builder",
            },
            {
              label: "OOUX",
              href: "https://ooux.com",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Ian Soper. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
