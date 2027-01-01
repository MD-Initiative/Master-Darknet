import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import robots from 'astro-robots';
import sitemap from '@astrojs/sitemap';
import './src/styles/custom.css';
import starlightBlog from 'starlight-blog';
import mdx from '@astrojs/mdx';
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

export default defineConfig({
  site: 'https://masterdarknet.com',
  // base: '/',

  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },

  integrations: [starlight({
    title: 'Master-Darknet',
    description: 'Explore and master the art of the darknet with practical and theory guides on Tor, Tails OS, anonymity, and operational security.',

    plugins: [
      starlightBlog({
        blog: {
          base: "/blog"
        }
      })
    ],

    social: [
      {
        icon: 'github',
        label: 'GitHub',
        href: 'https://github.com/MD-Initiative/Master-Darknet',
      },
    ],

    sidebar: [
      {
        label: 'Documentation',
        collapsed: true,
        items: [
          {
            autogenerate: {
              directory: 'guides',
              collapsed: true,
            }
          }
        ]
     }
    ],

    components: {
      Footer: './src/components/starlight/Footer.astro',
      SocialIcons: './src/components/SocialIcons.astro',
    },

    customCss: [
      './src/styles/custom.css'
    ],

    head: [
      {
        tag: 'meta',
        attrs: {
          property: 'og:image',
          content: 'https://masterdarknet.com/og.png',
        },
      },

      {
        tag: 'meta',
        attrs: {
          property: 'og:image:width',
          content: '1200',
        },
      },

      {
        tag: 'meta',
        attrs: {
          property: 'og:image:height',
          content: '630',
        },
      },

      {
        tag: 'meta',
        attrs: {
          name: 'twitter:card',
          content: 'summary_large_image',
        },
      },

      {
        tag: 'meta',
        attrs: {
          name: 'twitter:image',
          content: 'https://masterdarknet.com/og.png',
        },
      },
      {
        tag: 'link',
        attrs: {
          rel: 'icon',
          type: 'image/png',
          href: '/favicon-96x96.png',
          sizes: '96x96',
        },
      },

      {
        tag: 'link',
        attrs: {
          rel: 'icon',
          type: 'image/svg+xml',
          href: '/favicon.svg',
        },
      },

      {
        tag: 'link',
        attrs: {
          rel: 'shortcut icon',
          href: '/favicon.ico',
        },
      },

      {
        tag: 'link',
        attrs: {
          rel: 'apple-touch-icon',
          sizes: '180x180',
          href: '/apple-touch-icon.png',
        },
      },

      {
        tag: 'link',
        attrs: {
          rel: 'manifest',
          href: '/site.webmanifest',
        },
      },

      {
        tag: "script",
        attrs: {
          async: true,
          src: "https://www.googletagmanager.com/gtag/js?id=G-CG24V4GJEC"
        }
      },
      {
        tag: "script",
        attrs: {
          src: "/ga.js"
        }
      },
      {
        tag: "meta",
        attrs: {
          name: "google-site-verification",
          content: "XfM4YGF68xXZnflK1KM_HC8cyHQNNmdkfW1O_7A_J50"
        }
      }
    ]


  }), robots(), sitemap()],
});