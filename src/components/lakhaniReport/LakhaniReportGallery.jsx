import { useState } from 'react'

const SITE = 'https://www.lakhanifootwear.com'

function SafeImg({ src, alt, className, fallbackClass = 'rounded-lg bg-ink/10 ring-1 ring-black/10' }) {
  const [ok, setOk] = useState(true)
  if (!ok) {
    return <div className={`${fallbackClass} ${className}`} aria-hidden />
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setOk(false)}
    />
  )
}

/** Real homepage banners from responsive slider (public CDN). */
const bannerImages = [
  { src: `${SITE}/media/responsivebannerslider/responsivebannerslider/banner-1_2.jpg`, alt: 'Lakhani site homepage banner 1' },
  { src: `${SITE}/media/responsivebannerslider/responsivebannerslider/banner-2_3.jpg`, alt: 'Lakhani site homepage banner 2' },
  { src: `${SITE}/media/responsivebannerslider/responsivebannerslider/banner.jpg`, alt: 'Lakhani site promotional banner' },
  { src: `${SITE}/media/responsivebannerslider/responsivebannerslider/banner1.jpg`, alt: 'Lakhani site alternate banner' },
]

/** Featured product photography (Magento cache paths — same as live PLP). */
const productImages = [
  { src: `${SITE}/media/catalog/product/cache/1/image/9df78eab33525d08d6e5fb8d27136e95/t/-/t-725_cml_2_copy_1.jpg`, alt: 'Touch product on current Lakhani catalogue' },
  { src: `${SITE}/media/catalog/product/cache/1/image/9df78eab33525d08d6e5fb8d27136e95/t/o/tod-204_cml_2_copy.jpg`, alt: 'Touch Outdoor product on current Lakhani catalogue' },
  { src: `${SITE}/media/catalog/product/cache/1/image/9df78eab33525d08d6e5fb8d27136e95/t/o/tod-206_brn_2_copy.jpg`, alt: 'Outdoor footwear product tile' },
  { src: `${SITE}/media/catalog/product/cache/1/image/9df78eab33525d08d6e5fb8d27136e95/t/-/t-7052_dgel_2_copy.jpg`, alt: 'Sports shoe product tile' },
  { src: `${SITE}/media/catalog/product/cache/1/image/9df78eab33525d08d6e5fb8d27136e95/t/-/t-1032_nbrb2.jpg`, alt: 'Product photography from Lakhani site' },
  { src: `${SITE}/media/catalog/product/cache/1/image/9df78eab33525d08d6e5fb8d27136e95/t/-/t-1025_wht2.jpg`, alt: 'Product photography from Lakhani site' },
]

/** Blog / editorial imagery (public). */
const editorialImages = [
  {
    src: `${SITE}/media/post/image/t/h/the_best_outdoor_running_shoes_slippers_and_sports_shoes_for_women_and_men.png`,
    alt: 'Blog hero: outdoor running shoes article',
  },
  {
    src: `${SITE}/media/post/image/h/o/how_to_buy_a_perfect_pair_of_running_and_sports_shoes.jpg`,
    alt: 'Blog hero: how to buy running shoes',
  },
  {
    src: `${SITE}/media/post/image/o/u/outdoor_running_shoes_3.jpg`,
    alt: 'Blog imagery: outdoor running',
  },
  {
    src: `${SITE}/media/post/image/g/o/go_online_to_flaunt_an_enviable_collection_of_men_s_running_shoes.jpg`,
    alt: 'Blog hero: mens running shoes collection',
  },
]

const brandMarks = [
  { src: `${SITE}/skin/frontend/rwd/default/images/touch.png`, label: 'Touch' },
  { src: `${SITE}/media/wysiwyg/coolak-logo.png`, label: 'Coolak' },
  { src: `${SITE}/media/wysiwyg/classic-logo.png`, label: 'Classic' },
  { src: `${SITE}/media/wysiwyg/footwear-lakhani-sm.png`, label: 'Lakhani' },
  { src: `${SITE}/media/wysiwyg/footwear-POGOKIDS-sm.png`, label: 'Pogo Kids' },
  { src: `${SITE}/media/wysiwyg/footwear-madam-liza-sm.png`, label: 'Madam Liza' },
]

/**
 * Full-width visual gallery: real Lakhani assets + captions.
 */
export function LakhaniRealImageGallery() {
  return (
    <div className="space-y-12">
      <div>
        <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">Homepage motion banners</h3>
        <p className="mt-2 max-w-3xl text-sm text-ink/60">
          Pulled from the same <code className="rounded bg-black/[0.06] px-1.5 py-0.5 text-xs">responsivebannerslider</code> assets the live store loads — useful for critiquing crop, copy safe-zones, and mobile legibility.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {bannerImages.map((b) => (
            <figure
              key={b.src}
              className="group overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition hover:shadow-md"
            >
              <SafeImg src={b.src} alt={b.alt} className="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.02]" />
              <figcaption className="border-t border-black/8 px-3 py-2 text-[10px] font-medium uppercase tracking-wider text-ink/45">
                Live asset reference
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">Catalog product photography</h3>
        <p className="mt-2 max-w-3xl text-sm text-ink/60">
          PDP and grid imagery you already own — we would preserve SKUs while upgrading frames, zoom, and consistency between PLP and PDP.
        </p>
        <div className="mt-4 flex gap-3 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:thin] sm:grid sm:grid-cols-3 sm:overflow-visible lg:grid-cols-6">
          {productImages.map((p) => (
            <figure
              key={p.src}
              className="w-[140px] shrink-0 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm sm:w-auto"
            >
              <SafeImg src={p.src} alt={p.alt} className="aspect-square w-full object-cover" />
            </figure>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">Editorial & SEO content art</h3>
        <p className="mt-2 max-w-3xl text-sm text-ink/60">
          Blog headers that can tie into modules on the home and PLP — fewer orphan articles, more “story → shelf” journeys.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {editorialImages.map((e) => (
            <figure key={e.src} className="overflow-hidden rounded-2xl border border-black/10 bg-ink/[0.02] shadow-sm">
              <SafeImg src={e.src} alt={e.alt} className="aspect-[4/3] w-full object-cover" />
              <figcaption className="px-3 py-2 text-[10px] leading-snug text-ink/50">{e.alt}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">House-of-brands marks</h3>
        <p className="mt-2 max-w-3xl text-sm text-ink/60">
          Sub-brand logos as the site already ships them — a redesign would harmonise padding, monochrome rules, and retina sizes without erasing equity.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-6 rounded-2xl border border-black/10 bg-gradient-to-br from-white to-page px-6 py-10 sm:gap-10">
          {brandMarks.map((b) => (
            <div key={b.label} className="flex flex-col items-center gap-2 text-center">
              <SafeImg src={b.src} alt={`${b.label} logo`} className="h-12 w-auto max-w-[120px] object-contain sm:h-14" />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-ink/40">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
