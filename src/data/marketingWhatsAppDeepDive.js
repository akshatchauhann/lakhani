/**
 * Long-form marketing + WhatsApp copy for Shopify and Custom website pitches.
 */

export const marketingWhatsAppDeepDiveShopify = {
  eyebrow: 'Channels in depth',
  title: 'Marketing & WhatsApp on Shopify',
  lead:
    'Below is the level of detail we use in discovery and technical planning: what the tools do, how data moves, and what compliance expects—so “Klaviyo” and “WhatsApp API” are not buzzwords on a slide.',

  whatsapp: {
    title: 'WhatsApp Business API (Meta Cloud API)',
    intro:
      'Meta’s Cloud API is the supported way to send high-volume WhatsApp messages from software: your store events and support tools talk to Meta through an approved app or Business Solution Provider (BSP), not from a personal WhatsApp number.',
    facets: [
      {
        subtitle: 'Account & setup',
        points: [
          'A WhatsApp Business Account (WABA) is tied to your Meta Business Manager; the customer-facing number is verified for the brand.',
          'Shopify merchants typically connect via Shopify App Store apps or a BSP—same API underneath, different dashboards and pricing.',
          'Templates are created in Meta Business Suite / partner tools, submitted for category approval (utility vs marketing), then used for outbound messages outside the 24-hour customer service window.',
        ],
      },
      {
        subtitle: 'What we wire for Lakhani',
        points: [
          'Utility / transactional: order confirmed, payment received, packed, shipped, out for delivery, delivered, delayed—triggered from Shopify order and fulfilment webhooks so timing matches real ops.',
          'Opt-in marketing: back-in-stock, launch reminders, festive campaigns—only to shoppers who explicitly opted in and with templates approved as marketing in your markets.',
          'Support path: agents or bots can continue inside a 24-hour session after the customer writes first; structured handoff from email or helpdesk keeps context.',
        ],
      },
      {
        subtitle: 'Rules we design around',
        points: [
          'India and other regions have template registration, DLT-style rules for SMS, and evolving Meta policy—we document locale-specific requirements before launch.',
          'Quality rating and throughput depend on user feedback and blocks; we avoid “spray and pray” volume that tanks the number.',
          'PII (phone numbers) stays in systems with access control; marketing use is consent-scoped and auditable.',
        ],
      },
    ],
  },

  marketing: {
    title: 'Email & SMS marketing (Klaviyo-class)',
    intro:
      'Klaviyo, Omnisend, Mailchimp with Shopify deep links, Attentive/Braze for SMS-heavy programmes—the pattern is the same: a customer engagement platform ingests Shopify-native events and lets marketers build segments, automations, and one-off sends without opening the theme code.',
    facets: [
      {
        subtitle: 'Data that flows from Shopify',
        points: [
          'Customers and marketing consent flags, orders and line items, products and collections, browse and cart behaviour (depending on integration and plan).',
          'Abandoned checkout payloads for recovery flows; post-purchase events for cross-sell, review requests, and replenishment timing.',
          'Tags, metafields, and customer groups when we use them as segment dimensions (e.g. “VIP”, “wholesale”, “first drop”).',
        ],
      },
      {
        subtitle: 'Automations we usually scope',
        points: [
          'Welcome and nurture sequences after signup or first purchase.',
          'Cart and browse abandonment with sensible caps and quiet hours.',
          'Post-purchase thank-you, instructional content, and review asks.',
          'Win-back and sunset paths for lapsed buyers; launch and sale broadcasts with UTM discipline for attribution.',
        ],
      },
      {
        subtitle: 'How we keep it maintainable',
        points: [
          'One ESP as source of truth for send logic; Shopify remains source of truth for orders and inventory.',
          'Naming conventions for campaigns, flows, and segments so your team can find them in six months.',
          'Reporting: email/SMS revenue alongside Shopify—enough to steer creative, not spreadsheet paralysis.',
        ],
      },
    ],
  },
}

export const marketingWhatsAppDeepDiveCustom = {
  eyebrow: 'Channels in depth',
  title: 'Marketing & WhatsApp on a custom stack',
  lead:
    'A bespoke site still needs the same grown-up plumbing: opted-in lists, compliant WhatsApp templates, and marketing automation fed by real behaviour—not batch exports every Friday.',

  whatsapp: {
    title: 'WhatsApp Business API (Meta Cloud API)',
    intro:
      'The Cloud API is identical whether the storefront is Shopify, headless, or static: Meta does not care which CMS you use. What changes is where events originate—your services, OMS, or a connected commerce layer—and how we secure keys and webhooks.',
    facets: [
      {
        subtitle: 'How we connect on custom',
        points: [
          'Server-side integration: your backend (or ours) calls Meta’s send endpoints with approved template names and parameters; delivery and read receipts return via webhook.',
          'Triggers from your domain: order placed, shipment event from courier integration, appointment or store events—mapped explicitly in a runbook.',
          'If Lakhani runs Shopify for checkout elsewhere, we can still route WhatsApp from a single WABA and avoid duplicate messaging—architecture is agreed up front.',
        ],
      },
      {
        subtitle: 'What we deliver in the build',
        points: [
          'Template catalogue aligned to real journeys: transactional first, then tightly scoped marketing templates once opt-in proof exists.',
          'Sandbox and production separation; logging without leaking message bodies in plain text.',
          'Failure handling: retries, dead-letter awareness, and alerts when Meta or partner APIs throttle.',
        ],
      },
      {
        subtitle: 'Compliance & consent',
        points: [
          'Same Meta template and category rules as on Shopify; marketing sends require documented opt-in per audience.',
          'Phone numbers collected on the custom site flow into your CRM or ESP with purpose and consent metadata—not a hidden checkbox.',
        ],
      },
    ],
  },

  marketing: {
    title: 'Email & SMS marketing (Klaviyo-class)',
    intro:
      'We wire a serious ESP or customer engagement tool—Klaviyo, Customer.io, Braze, Omnisend—using APIs and event streams from your site and back office, not CSV duct tape.',
    facets: [
      {
        subtitle: 'Events we model',
        points: [
          'Page and content engagement, form submissions, lead magnets, and product interest signals from the custom front end.',
          'Commerce events if integrated: orders, fulfilment, returns—via API from your OMS or connected Shopify.',
          'Identity stitching: email and phone as keys; optional loyalty or account IDs for segmentation.',
        ],
      },
      {
        subtitle: 'What marketing owns',
        points: [
          'Newsletters, launches, and one-off campaigns with brand templates tested on real devices.',
          'Journeys: welcome, nurture, re-engagement, and post-purchase—with entry/exit rules your team can read.',
          'SMS where you want it: parallel consent, quiet hours, and linkage to the same segments as email where appropriate.',
        ],
      },
      {
        subtitle: 'Custom vs off-the-shelf',
        points: [
          'Heavier tools (Klaviyo, Braze) when you need commerce-grade segments and revenue reporting; lighter tools when volume and complexity are modest.',
          'We document which events are v1 vs later so scope stays honest—no fake “full CDP” on day one unless you mean it.',
        ],
      },
    ],
  },
}
