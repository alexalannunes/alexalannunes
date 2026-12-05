import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "MacBook Air M5 Review (2026): The Best Everyday Laptop for Most People?",
  description:
    "MacBook Air M5 review: M5 chip, 512 GB base storage, up to 18 hours of battery, silent fanless design. Rating 9.0/10. See specs, pros and cons, M4 comparison and FAQ.",
  alternates: {
    canonical: "/reviews/macbook-air-m5",
  },
  openGraph: {
    type: "article",
    url: `${SITE_URL}/reviews/macbook-air-m5`,
    title: "MacBook Air M5 Review (2026): The Best Everyday Laptop for Most People?",
    description:
      "The MacBook Air M5 is the safest laptop to buy in 2026 for most people — silent, light, fast, with all-day battery. Rating 9.0/10.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Review",
  itemReviewed: {
    "@type": "Product",
    name: "MacBook Air 13-inch M5 (2026)",
    brand: { "@type": "Brand", name: "Apple" },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: "1299",
      availability: "https://schema.org/InStock",
    },
  },
  reviewRating: { "@type": "Rating", ratingValue: "9.0", bestRating: "10" },
  author: { "@type": "Person", name: "Alex Alan Nunes" },
  datePublished: "2026-12-05",
  reviewBody:
    "The MacBook Air M5 is the safest laptop to buy in 2026 for most people — silent, light, fast enough for coding, photo editing and light video work, and with all-day battery.",
};

export default function MacBookAirM5ReviewPage() {
  return (
    <main className="min-h-screen bg-pf-bg px-6 py-16 text-pf-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="mx-auto max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide opacity-70">
          <Link href="/reviews" className="underline">
            Reviews
          </Link>{" "}
          / Laptops
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight">
          MacBook Air M5 Review (2026): The Best Everyday Laptop for Most People?
        </h1>
        <p className="mt-4 text-lg opacity-80">
          Updated December 5, 2026 · List price $1,299 (US) · Rating 9.0 / 10
        </p>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-xl font-bold">Verdict: 9.0 / 10</p>
          <p className="mt-2">
            The MacBook Air M5 is the best everyday laptop for most Mac users in 2026. It is
            fast, silent, light and lasts all day. Buy it on sale around $999–$1,049; at full
            price, it is still the default recommendation, just not a must-upgrade if you already
            own an M4.
          </p>
        </div>

        <p className="mt-6 text-sm opacity-70">
          Disclosure: this review is based on published specifications and professional reviews,
          not a hands-on test by this site. Prices were checked on December 4–5, 2026 and change
          frequently. In Brazil, the same 13-inch M5 (16 GB, 512 GB, Midnight) was listed on
          Mercado Livre on December 4, 2026 for R$ 9,199, with a “MAIS VENDIDO” badge, +1,000
          sold and a 4.9 rating (984 reviews) from the Apple Official Store.
        </p>

        <h2 className="mt-12 text-2xl font-bold">Who it is for — and who should skip it</h2>
        <p className="mt-4">
          <strong>Buy it if:</strong> you want one light laptop for work, study, coding and
          travel; you use a Mac every day and want all-day battery without a fan; you edit
          photos, write, browse with many tabs, or do light 4K video work.
        </p>
        <p className="mt-4">
          <strong>Skip it if:</strong> you already own an M4 Air and do not need the AI or
          storage upgrade; you do sustained 3D rendering, long video exports or competitive
          gaming; you want a 120 Hz display or more ports.
        </p>

        <h2 className="mt-12 text-2xl font-bold">Key specifications</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <tbody>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Chip</th><td className="py-2">Apple M5, 10-core CPU (4 performance + 6 efficiency cores), 8-core GPU base / 10-core GPU optional</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Memory</th><td className="py-2">16 GB unified memory base, configurable to 24 GB or 32 GB; 153 GB/s bandwidth</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Storage</th><td className="py-2">512 GB SSD base, configurable to 4 TB; about 2x faster than the M4</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Display</th><td className="py-2">13.6-inch Liquid Retina, 2560 x 1664, 500 nits, 60 Hz</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Battery</th><td className="py-2">53.8 Wh; up to 18 hours video streaming, up to 15 hours wireless web (Apple claim)</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Wireless</th><td className="py-2">Wi-Fi 7 and Bluetooth 6 via Apple N1 chip</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Ports</th><td className="py-2">2x Thunderbolt 4 USB-C, MagSafe 3, 3.5 mm headphone jack</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Camera</th><td className="py-2">12 MP Center Stage camera</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Weight / size</th><td className="py-2">2.7 lb (1.24 kg); 11.97 x 8.46 x 0.44 in</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">OS</th><td className="py-2">macOS Tahoe</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Launch</th><td className="py-2">Announced March 3, 2026; shipped March 11, 2026</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">List price (US)</th><td className="py-2">$1,299 for the 13-inch base model (16 GB, 512 GB, 8-core GPU)</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Recent sale prices (US)</th><td className="py-2">$1,049 on Amazon on Nov 23, 2026; $999 on Black Friday / Cyber Monday 2026</td></tr>
              <tr><th className="py-2 pr-4 align-top">Price in Brazil</th><td className="py-2">R$ 9,199 on Mercado Livre on Dec 4, 2026 (Loja Oficial Apple, +1,000 sold)</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="mt-12 text-2xl font-bold">Pros and cons</h2>
        <div className="mt-4 grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="text-lg font-bold">Pros</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>M5 chip: 10-core CPU, up to 10-core GPU, with a Neural Accelerator in each GPU core</li>
              <li>512 GB base storage, doubled from the M4’s 256 GB, with about 2x faster SSD speeds</li>
              <li>Up to 18 hours of video streaming claimed by Apple; about 15.5 hours in independent web-browsing tests</li>
              <li>Silent, fanless design at 2.7 lb (1.24 kg)</li>
              <li>Wi-Fi 7 and Bluetooth 6, plus two Thunderbolt 4 ports and MagSafe 3</li>
              <li>Supports two external displays</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold">Cons</h3>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>Display is still 60 Hz, not 120 Hz</li>
              <li>Fanless design throttles under sustained heavy workloads</li>
              <li>Base 13-inch model has an 8-core GPU, not the 10-core GPU</li>
              <li>RAM and storage are not upgradeable after purchase</li>
              <li>Only $100 more than the M4 at launch, but the M4 is now cheaper on sale</li>
            </ul>
          </div>
        </div>

        <h2 className="mt-12 text-2xl font-bold">What is good</h2>
        <p className="mt-4">
          <strong>Performance where it matters.</strong> The M5 is up to 15% faster in
          multithreaded CPU work, up to 30% faster in graphics and up to 45% faster in ray
          tracing than the M4. In Tom’s Guide lab testing, the M5 scored 17,276 in Geekbench 6
          multi-core, up from 14,921 for the M4, and transcoded 4K video to 1080p about 20
          seconds faster. For AI work, Apple claims 4x faster peak GPU compute than the M4.
        </p>
        <p className="mt-4">
          <strong>Storage finally feels right.</strong> Base storage doubles from 256 GB to
          512 GB, and the SSD is about twice as fast as the M4’s. That alone removes the biggest
          compromise of the previous base model.
        </p>
        <p className="mt-4">
          <strong>Battery is still the headline.</strong> Apple claims up to 18 hours of video
          and 15 hours of web browsing. Tom’s Guide measured 15 hours 28 minutes for the
          13-inch in its web-surfing test. In practice, that is a full workday plus evening,
          without a charger.
        </p>
        <p className="mt-4">
          <strong>Silent and light.</strong> At 2.7 lb with no fan, it disappears in a bag and
          makes no noise in a meeting, a library or a plane. The 12 MP Center Stage camera and
          four-speaker system are good enough for daily calls.
        </p>
        <p className="mt-4">
          <strong>Connectivity is modern.</strong> Wi-Fi 7 and Bluetooth 6, two Thunderbolt 4
          ports, MagSafe 3, and support for two external displays — one up to 8K at 60 Hz or 5K
          at 120 Hz.
        </p>

        <h2 className="mt-12 text-2xl font-bold">What is not so good</h2>
        <p className="mt-4">
          <strong>The display did not change.</strong> It is still a sharp, bright 13.6-inch
          Liquid Retina panel, but at 60 Hz. If you come from a 120 Hz phone or monitor,
          scrolling will feel less smooth.
        </p>
        <p className="mt-4">
          <strong>No fan means throttling.</strong> Under sustained heavy loads — long video
          exports, extended 3D work, long gaming sessions — the chip slows down to manage heat.
          That is where the MacBook Pro pulls ahead.
        </p>
        <p className="mt-4">
          <strong>The base GPU is the smaller one.</strong> The $1,299 base 13-inch model has
          an 8-core GPU. The 10-core GPU costs more, and it is the version in many of the
          fastest benchmark results.
        </p>
        <p className="mt-4">
          <strong>Nothing is upgradeable later.</strong> RAM and storage are soldered. Choose
          16 GB / 512 GB as a minimum, and 24 GB if you keep many apps, tabs and virtual
          machines open at once.
        </p>

        <h2 className="mt-12 text-2xl font-bold">MacBook Air M5 vs MacBook Air M4</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10"><th className="py-2 pr-4"></th><th className="py-2 pr-4">MacBook Air M4 (2025)</th><th className="py-2">MacBook Air M5 (2026)</th></tr>
            </thead>
            <tbody>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Chip</th><td className="py-2 pr-4">M4, 10-core CPU</td><td className="py-2">M5, 10-core CPU, Neural Accelerator in each GPU core</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Base storage</th><td className="py-2 pr-4">256 GB</td><td className="py-2">512 GB, about 2x faster SSD</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Memory bandwidth</th><td className="py-2 pr-4">120 GB/s</td><td className="py-2">153 GB/s</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Wireless</th><td className="py-2 pr-4">Wi-Fi 6E, Bluetooth 5.3</td><td className="py-2">Wi-Fi 7, Bluetooth 6</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Battery</th><td className="py-2 pr-4">Up to 18 hours video</td><td className="py-2">Up to 18 hours video</td></tr>
              <tr><th className="py-2 pr-4 align-top">List price (13-inch)</th><td className="py-2 pr-4">$999 at launch</td><td className="py-2">$1,299 for the base model in Apple’s store</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          <strong>Bottom line:</strong> if you are buying new, get the M5 for the storage,
          speed and Wi-Fi 7. If you already own an M4, keep it — the upgrade is modest for
          everyday work.
        </p>

        <h2 className="mt-12 text-2xl font-bold">MacBook Air M5 vs MacBook Neo</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10"><th className="py-2 pr-4"></th><th className="py-2 pr-4">MacBook Air M5</th><th className="py-2">MacBook Neo</th></tr>
            </thead>
            <tbody>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">List price (US)</th><td className="py-2 pr-4">$1,299</td><td className="py-2">$699 (256 GB), $799 (512 GB)</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Sale price (Nov 2026)</th><td className="py-2 pr-4">$1,049 on Amazon</td><td className="py-2">$649 on Amazon</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Chip</th><td className="py-2 pr-4">M5, 10-core CPU</td><td className="py-2">A18 Pro, 6-core CPU</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Memory</th><td className="py-2 pr-4">16 GB</td><td className="py-2">8 GB</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Storage</th><td className="py-2 pr-4">512 GB</td><td className="py-2">256 GB</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Display</th><td className="py-2 pr-4">13.6-inch, 2560 x 1664, 500 nits</td><td className="py-2">13-inch Liquid Retina</td></tr>
              <tr className="border-b border-white/10"><th className="py-2 pr-4 align-top">Battery</th><td className="py-2 pr-4">Up to 18 hours video, 15 hours web</td><td className="py-2">Up to 16 hours video, 11 hours web</td></tr>
              <tr><th className="py-2 pr-4 align-top">Ports</th><td className="py-2 pr-4">2x Thunderbolt 4, MagSafe 3</td><td className="py-2">1x USB 3 and 1x USB 2 USB-C</td></tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          <strong>Bottom line:</strong> the Neo is the budget Mac. The M5 Air is roughly twice
          as fast in multi-core work, has double the memory and storage, faster ports and longer
          web battery life. Pay the difference if this is your main work laptop.
        </p>

        <h2 className="mt-12 text-2xl font-bold">FAQ</h2>
        <h3 className="mt-6 text-lg font-bold">Is the MacBook Air M5 good for programming?</h3>
        <p className="mt-2">
          Yes. The 10-core CPU, 16 GB of unified memory, fast SSD and silent fanless design suit
          coding, running local servers, Docker and multiple monitors. For very long builds or
          heavy virtual machines, consider 24 GB of RAM or a MacBook Pro.
        </p>
        <h3 className="mt-6 text-lg font-bold">How long does the MacBook Air M5 battery last?</h3>
        <p className="mt-2">
          Apple claims up to 18 hours of video streaming and 15 hours of wireless web browsing.
          Independent tests measured about 15.5 hours of web browsing for the 13-inch model.
        </p>
        <h3 className="mt-6 text-lg font-bold">Is the MacBook Air M5 better than the M4?</h3>
        <p className="mt-2">
          Yes, but modestly. It is faster, especially for AI and graphics, has double the base
          storage with a faster SSD, and adds Wi-Fi 7 and Bluetooth 6. The design, display and
          battery life are essentially the same.
        </p>
        <h3 className="mt-6 text-lg font-bold">Does the MacBook Air M5 have a fan?</h3>
        <p className="mt-2">
          No. It is fanless, so it is silent. Under sustained heavy workloads it can throttle,
          unlike the fan-cooled MacBook Pro.
        </p>
        <h3 className="mt-6 text-lg font-bold">Is the MacBook Air M5 good for video editing?</h3>
        <p className="mt-2">
          Yes for light to moderate 4K editing, photo editing and short exports. For long,
          sustained exports or heavy 3D work, a MacBook Pro will hold its speed longer.
        </p>
        <h3 className="mt-6 text-lg font-bold">What is the best MacBook Air M5 configuration to buy?</h3>
        <p className="mt-2">
          For most people, the base 13-inch with 16 GB and 512 GB, ideally on sale around
          $999–$1,049. Add the 10-core GPU and 1 TB only if you edit video or play games
          regularly.
        </p>

        <h2 className="mt-12 text-2xl font-bold">Final verdict</h2>
        <p className="mt-4">
          <strong>Rating: 9.0 / 10.</strong> The MacBook Air M5 does not reinvent the Air. It
          fixes its biggest weakness — base storage — and adds the speed, AI performance and
          connectivity to stay the default laptop for most people in 2026. Its only real rivals
          are its own predecessor on sale, the cheaper MacBook Neo, and the MacBook Pro for
          sustained heavy work.
        </p>
        <p className="mt-6 text-sm opacity-70">
          Sources: Apple specifications via published reviews checked December 4–5, 2026,
          including MacRumors M4 vs M5 guide, Tom’s Guide results via BiteZine, MacObserver
          Amazon price checks (Nov 23 and Nov 25, 2026), and Mercado Livre Brazil search on
          Dec 4, 2026. Prices are US list/sale prices unless noted and change frequently —
          re-check before buying.
        </p>
        <p className="mt-8">
          <Link href="/reviews" className="underline">
            ← Back to all reviews
          </Link>
        </p>
      </article>
    </main>
  );
}
