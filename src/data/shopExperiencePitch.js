import { shoes } from '../stockImages.js'

/**
 * Shared mock assets (Unsplash/Pexels) — framed as Lakhani shop UI demos in the pitch.
 */
export const mockAssets = {
  shopHome: shoes.promo1,
  collection: shoes.col2,
  plp: shoes.p3,
  pdp: shoes.p5,
  cart: shoes.p2,
  wishlist: shoes.p4,
  checkout: shoes.hero,
}

export const shopFlowIntro = {
  custom: {
    title: 'Shop page flow — seamless from story to checkout',
    lead:
      'Seamless shopping means one mental model: browse → narrow → trust → bag → pay—without broken rhythm. The brand site sets the mood; the shop below finishes the job. Each step uses clear hierarchy, thumb-friendly controls, and premium touches so buying feels effortless—not like filling a spreadsheet.',
    bridge:
      'Your custom site can link straight into these store screens with matching look and feel. Shoppers should never wonder “where did Lakhani go?” when they move from story to size picker and cart.',
  },
  shopify: {
    title: 'End-to-end shop flow — built for seamless buying',
    lead:
      'Every screen below is part of one continuous journey: discover → narrow → decide → bag → pay → relax. We design and build each step so thumbs move faster, doubts get answered earlier, and premium feels consistent from first product tile to order confirmation.',
    bridge:
      'This is the Shopify storefront layer: templates, data, apps, and checkout tuned so “seamless” is not a buzzword—it’s what your analytics show in lower drop-off and higher completed orders.',
  },
}

/**
 * Page-by-page: working behaviour + premium / out-of-the-box differentiation.
 */
export const shopPagesDetail = {
  custom: [
    {
      key: 'shop-home',
      label: 'Step 1 · Shop home',
      mock: mockAssets.shopHome,
      mockCaption: 'Demo: store landing — hero, featured drops, entry to categories',
      title: 'Shop home & featured zones',
      howItWorks:
        'Shoppers land on a focused storefront: hero for the current story, featured collections, and clear paths to “New in”, “Men”, “Women”, or sale zones without clutter.',
      premiumDiff:
        'Unlike generic themes, the home is merchandised like a window display—one hero narrative, limited competing banners, and motion or imagery that matches the brand site so the handoff feels intentional.',
    },
    {
      key: 'collection',
      label: 'Step 2 · Collections',
      mock: mockAssets.collection,
      mockCaption: 'Demo: category hub — visual tiles into each line',
      title: 'Collection & category pages',
      howItWorks:
        'Users pick a line (e.g. casual, sport, formal). Each hub uses strong imagery, short copy, and a grid of products filtered by what matters for that line.',
      premiumDiff:
        'Out-of-the-box stores often dump every SKU in one grid. Here, layout, filters, and badges are tuned for footwear—occasion, comfort, price—so browsing feels guided, not endless scrolling.',
    },
    {
      key: 'plp',
      label: 'Step 3 · Product listing',
      mock: mockAssets.plp,
      mockCaption: 'Demo: PLP — grid, filters, sort, quick signals',
      title: 'Product listing (PLP)',
      howItWorks:
        'A filterable grid: size, colour, price, material hints. Cards show the hero angle, name, price, and quick signals (e.g. “Bestseller”, “New”). Tap opens the product detail page.',
      premiumDiff:
        'Premium means fast scan + trust: consistent card height, legible type, stock clarity, and mobile filters that don’t cover the whole screen. No “mystery” products—every tile earns its place.',
    },
    {
      key: 'pdp',
      label: 'Step 4 · Product detail',
      mock: mockAssets.pdp,
      mockCaption: 'Demo: PDP — gallery, variants, size, add to bag',
      title: 'Product detail page (PDP)',
      howItWorks:
        'Gallery (swipe/zoom), variant pickers (size/colour), price and offers, size guide, material and care, delivery estimate, reviews if enabled, sticky add-to-cart on mobile.',
      premiumDiff:
        'Default PDPs bury answers below the fold. Ours stage doubt-killers next to the buy button: fit notes, sole flex, return policy, authenticity—so the add-to-cart moment feels informed, not blind.',
    },
    {
      key: 'wishlist',
      label: 'Step 5 · Wishlist',
      mock: mockAssets.wishlist,
      mockCaption: 'Demo: saved items — sync across sessions',
      title: 'Wishlist / saved for later',
      howItWorks:
        'Heart or “Save” adds items to a list (logged-in or cookie-based where allowed). Users return from email or social and pick up where they left off.',
      premiumDiff:
        'Wishlist is treated as a first-class page—not a buried drawer: clear thumbnails, move-to-cart in one tap, and optional reminders that feel helpful, not spammy.',
    },
    {
      key: 'cart',
      label: 'Step 6 · Cart',
      mock: mockAssets.cart,
      mockCaption: 'Demo: cart — line items, edit, trust, proceed',
      title: 'Cart & mini-cart',
      howItWorks:
        'Drawer or page shows line items, qty edits, estimated shipping, promo field, and a single dominant “Checkout” action. Upsells are optional and rule-based (e.g. care kit).',
      premiumDiff:
        'No surprise totals: delivery and return cues sit beside the subtotal. Cart abandonment drops when trust is visible before payment—not only on the last screen.',
    },
    {
      key: 'checkout',
      label: 'Step 7 · Checkout',
      mock: mockAssets.checkout,
      mockCaption: 'Demo: checkout — address, delivery, pay, confirm',
      title: 'Checkout & confirmation',
      howItWorks:
        'Contact + address, delivery speed choice, payment (card, UPI, wallets, COD if offered), order review, then thank-you with order ID and next steps.',
      premiumDiff:
        'Native checkout stays fast and familiar; we reduce fields, pre-fill where safe, and align copy with Lakhani tone. Confirmation closes the loop so support and repeat purchase start on the right foot.',
    },
  ],
  shopify: [
    {
      key: 'shop-home',
      label: 'Step 1 · Shop home',
      mock: mockAssets.shopHome,
      mockCaption: 'Demo: Shopify home template — sections, merchandising',
      title: 'Shop home (Shopify template)',
      howItWorks:
        'Online Store 2.0 sections: hero, featured collections, promo strips, brand trust blocks. Content is editable in admin; layout stays on-brand.',
      premiumDiff:
        'We avoid “theme demo” look: custom section styling, spacing, and typography aligned to Lakhani—so home feels bespoke while staying upgrade-safe.',
    },
    {
      key: 'collection',
      label: 'Step 2 · Collections',
      mock: mockAssets.collection,
      mockCaption: 'Demo: collection template + metafields',
      title: 'Collection pages',
      howItWorks:
        'Automated or manual collections, filters via storefront search/filter apps or native filters, SEO-friendly URLs and descriptions per category.',
      premiumDiff:
        'Editorial headers per collection (season, drop story) via metafields—each category can feel like a mini-landing page, not a plain grid.',
    },
    {
      key: 'plp',
      label: 'Step 3 · PLP',
      mock: mockAssets.plp,
      mockCaption: 'Demo: product grid — faceted search, sort',
      title: 'Product listing (PLP)',
      howItWorks:
        'Product cards pull from Shopify product data; filters map to variants and tags; sorting by price, newness, bestseller; pagination or infinite scroll as you prefer.',
      premiumDiff:
        'Performance-first: optimized images, lazy load, and filter UX tested on 4G. Cards designed for thumb reach and quick comparison—fewer mis-taps, more confident opens.',
    },
    {
      key: 'pdp',
      label: 'Step 4 · PDP',
      mock: mockAssets.pdp,
      mockCaption: 'Demo: PDP — media, variants, metafields, sticky ATC',
      title: 'Product detail page (PDP)',
      howItWorks:
        'Gallery, variant selectors, inventory-aware options, dynamic checkout buttons if needed, apps for reviews/size charts, structured data for Google.',
      premiumDiff:
        'Sticky ATC on mobile, above-the-fold trust, metafields for craft copy—PDP is where we win or lose the sale; we design it like a product briefing, not a spec dump.',
    },
    {
      key: 'wishlist',
      label: 'Step 5 · Wishlist',
      mock: mockAssets.wishlist,
      mockCaption: 'Demo: wishlist app / account integration',
      title: 'Wishlist',
      howItWorks:
        'Implemented via a vetted wishlist app or customer accounts: save, share list, email reminders. Syncs with customer login where applicable.',
      premiumDiff:
        'Wishlist UI matches storefront chrome; saves feel instant; we avoid third-party widgets that look bolted on—same type, same buttons, same calm checkout path later.',
    },
    {
      key: 'cart',
      label: 'Step 6 · Cart',
      mock: mockAssets.cart,
      mockCaption: 'Demo: cart drawer + cart page',
      title: 'Cart',
      howItWorks:
        'Ajax cart drawer for quick edits; full cart page for review; shipping estimates via profiles; discount codes; inventory holds at checkout.',
      premiumDiff:
        'Transparent totals, COD messaging, and optional upsell rules you control—premium is honesty before pay, not dark patterns.',
    },
    {
      key: 'checkout',
      label: 'Step 7 · Checkout',
      mock: mockAssets.checkout,
      mockCaption: 'Demo: Shopify checkout — payments, COD',
      title: 'Checkout',
      howItWorks:
        'Shopify Checkout: accelerated options where available, local payment methods, GST-ready receipts, order confirmation and email flows.',
      premiumDiff:
        'Branded confirmation and post-purchase emails; we tune copy and timing so the experience feels like Lakhani through the last pixel.',
    },
  ],
}
