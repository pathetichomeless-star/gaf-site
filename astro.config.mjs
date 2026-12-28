import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://pathetichomeless-star.github.io',
  base: '/gaf-site',
  integrations: [
    starlight({
      title: 'General Agent Framework',
      description:
        'Commercial Python governance runtime for MCP and B2B AI agents. Pure standard library core, hard approval gates, fail-closed egress allowlists, and dual-layer tamper-evident SQLite audit logs.',
      customCss: ['./src/styles/custom.css'],
      tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
      sidebar: [
        {
          label: 'Overview',
          items: [
            { label: 'Why This Runtime Exists', slug: 'overview' },
            { label: 'Architecture & Boundaries', slug: 'architecture' },
            { label: 'Verification Evidence', slug: 'verification' },
          ],
        },
        {
          label: 'Commercial Licensing',
          items: [
            { label: 'Pricing & Email Delivery', slug: 'pricing' },
            { label: 'Buyer FAQ & License Terms', slug: 'licensing-faq' },
          ],
        },
      ],
    }),
  ],
});
