/**
 * Lakhani custom website — admin dashboard flow (simple language + visuals).
 * Step visuals use embedded UI from DashboardShowcaseCreatives — no stock photos.
 */

export const adminIntro = {
  title: 'Your team’s control room — simple, clear, no code',
  lead:
    'Think of it like the backstage for lakhani.com: one place to log in, see what’s cooking, change text and pictures, preview exactly what shoppers will see, then push live—or set a time for it to go live automatically.',
  note:
    'The CMS buttons might say “Sanity”, “Contentful”, or your own name—we wire the same flow no matter which tool sits underneath. Alongside that, we can connect WhatsApp Business API for compliant messaging, Klaviyo-class email and SMS for segments and journeys, and custom APIs or webhooks when you need Lakhani-specific plumbing.',
}

export const adminGlanceNodes = [
  { title: 'Log in', micro: 'Safe access' },
  { title: 'Home', micro: 'What’s urgent' },
  { title: 'Edit', micro: 'Pages & blocks' },
  { title: 'Photos', micro: 'Media vault' },
  { title: 'Check', micro: 'Preview link' },
  { title: 'Go live', micro: 'Publish' },
  { title: 'Connect', micro: 'WhatsApp & CRM' },
]

/**
 * visual: embedded UI — `dashboard-*` = Lakhani store admin mocks (each step has its own screen);
 * login / preview / publish = enlarged step mocks.
 */
export const adminDetailSteps = [
  {
    step: 1,
    title: 'Safe sign-in — who can do what',
    body:
      'People you invite log in with their work email. Some can only write drafts. Some can edit photos. Only a few can press “publish.” That way a small mistake never becomes a public mistake.',
    better:
      'Many basic tools give everyone the same password. Here, roles are on purpose: less stress, and you always know who changed what.',
    visual: 'login',
    creativeTag: 'login',
  },
  {
    step: 2,
    title: 'Home screen — Shopify-style clarity, Lakhani-owned',
    body:
      'The overview feels like a real commerce admin: today’s sales, orders, what needs packing, and what’s scheduled next — the same mental model as Shopify, but wired to your custom storefront and catalogue rules.',
    better:
      'You’re not learning a generic CMS from scratch; you’re getting familiar patterns (orders, products, customers) with room for bespoke drops, seasons, and campaigns.',
    visual: 'dashboard-overview',
    creativeTag: 'pulse',
  },
  {
    step: 3,
    title: 'Edit pages — building blocks, not chaos',
    body:
      'You pick a page (for example Home or a campaign). Each page is made of blocks you’re allowed to use: big hero, story strip, product spotlight, FAQ, and so on. You change words and images inside the lines—layout stays on-brand.',
    better:
      'Cheap setups let people drag anything anywhere and the site starts to look messy. Blocks keep the design premium while your team still moves fast.',
    visual: 'dashboard-online-store',
    creativeTag: 'compose',
  },
  {
    step: 4,
    title: 'Photo & video library — find files in seconds',
    body:
      'Upload shoes and campaign shots once. Tag them by season or line. The system can resize for web automatically. You can set a “focus point” so faces and shoes stay centred on phones and desktops.',
    better:
      'No more “which folder was that on the drive?” Everything lives in one library and remembers where it’s used.',
    visual: 'dashboard-media',
    creativeTag: 'media',
  },
  {
    step: 5,
    title: 'Seasons & campaigns — turn a look on and off',
    body:
      'A simple panel can switch the site mood for monsoon, festive, or a new drop. You set start and end dates so the old look turns off by itself—no midnight panic.',
    better:
      'Without this, teams beg developers before every festival. With it, marketing owns the calendar.',
    visual: 'dashboard-campaign',
    creativeTag: 'campaign',
  },
  {
    step: 6,
    title: 'Preview — see it before anyone else',
    body:
      'Share a private link that looks exactly like the real site. Boss, agency, or partner can say yes to copy and pictures before anything is public.',
    better:
      'What you approve is what goes live—no “the editor looked different” fights.',
    visual: 'preview',
    creativeTag: 'preview',
  },
  {
    step: 7,
    title: 'Publish now, schedule later, or undo',
    body:
      'Push changes instantly, or pick a date and time. If something looks wrong after launch, you can step back to the last good version. Shoppers see fresh content quickly.',
    better:
      'Launches feel calm: schedule for quiet hours, fix mistakes without drama, everyone knows what’s live.',
    visual: 'publish',
    creativeTag: 'publish',
  },
  {
    step: 8,
    title: 'Optional: quick numbers beside your work',
    body:
      'If you connect analytics, a few simple tiles can show top pages or form sign-ups—enough to decide what to improve next, not a full spreadsheet maze.',
    better:
      'You edit content where you edit content—and get a hint of what worked, without jumping tabs all day.',
    visual: 'dashboard-analytics',
    creativeTag: 'insight',
  },
  {
    step: 9,
    title: 'WhatsApp, marketing apps, and custom hooks',
    body:
      'The same build can talk to the outside world: Meta WhatsApp Business API (Cloud API) for order updates and opt-in campaigns (template-safe)—whether you later pair this site with a Shopify storefront or keep everything custom—plus marketing tools in the Klaviyo mould for email and SMS, and bespoke integrations—ERP, OMS, or internal APIs—when off-the-shelf apps are not enough.',
    better:
      'WhatsApp is the same API surface on Shopify or custom; the difference is how we plug it in—Shopify apps and events versus your own services and webhooks.',
    visual: 'insight',
    creativeTag: 'insight',
  },
]
