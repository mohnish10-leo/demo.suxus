const collections = [
  {
    title: "Casual Shirts",
    items: [
      "Checked Shirts",
      "Double Pocket Checks",
      "Mock Linen Shirts",
      "Chinese Collar Shirts",
      "Printed Shirts",
      "Half Sleeve Shirts",
    ],
  },
  {
    title: "Cotton Pants",
    items: ["Plain Cotton Pants", "Printed Cotton Pants"],
  },
  {
    title: "Denims",
    items: [
      "Slim Fit Knitted Denim Jeans",
      "Dusty Tone Knitting Jeans",
      "Knitting Spray Shades Jeans",
      "Denim Cargo Pants",
    ],
  },
  {
    title: "More Categories",
    items: [
      "Semi Casuals",
      "Formals",
      "T-Shirts",
      "Hoodies",
      "Tracks and Bermuda",
    ],
  },
];

const founderStory = {
  heading: "Founder Says...!",
  text:
    "Faizal Ahamed CM founded Suxus, a men's apparel brand, with a borrowed capital of Rs 5 lakh. Today, he has 19 showrooms in Tamil Nadu and plans to have 420 more by 2030.",
};

const customerReviews = [
  {
    name: "Venkatesh balasubramaniyan",
    city: "Chennai, Tamilnadu",
    message:
      "All products in the collection are good and reasonably priced, and the customer support staff in the shop is also friendly.",
  },
  {
    name: "Vignesh",
    city: "Chennai, Tamilnadu",
    message:
      "This is my first purchase from this shop. The customer service is excellent-polite and superb.",
  },
  {
    name: "Mnaikandan",
    city: "Madurai, Tamilnadu",
    message: "Best place for middle-class people with affordable prices...!",
  },
  {
    name: "Prabhakaran K",
    city: "Tirunelveli, Tamilnadu",
    message: "A wide variety of collections, friendly staff, and very genuine service.",
  },
  {
    name: "Ajay Pranav",
    city: "Madurai, Tamilnadu",
    message:
      "Quality shirts at reasonable prices. This has been my favorite shop for the last five years.",
  },
];

const franchiseHighlights = [
  "18 years in the clothing industry.",
  "19+ stores across major cities in Tamil Nadu.",
  "Professional support team for franchise operations.",
  "Focus on high-quality collections at affordable prices.",
  "Operational model designed for low-maintenance execution.",
];

const principles = [
  {
    title: "Transparency and Partnership",
    text: "Suxus states that franchise feedback is actively collected through surveys and round-table discussion.",
  },
  {
    title: "Quality and Trends",
    text: "Collections are positioned around current trends while maintaining practical quality standards.",
  },
  {
    title: "Customer Engagement",
    text: "Customer engagement is treated as a core driver for store growth and repeat business.",
  },
];

const faqs = [
  {
    q: "How do I become a franchise partner?",
    a: "Apply online or through the franchise office. The process includes document review and qualification checks before evaluation.",
  },
  {
    q: "What is the franchise investment range?",
    a: "Published information indicates the range starts from 50 lakhs, depending on showroom size.",
  },
  {
    q: "What training is provided?",
    a: "Training is listed as two weeks with a mix of classroom and in-store sessions.",
  },
  {
    q: "Is operational support available?",
    a: "Yes. Franchisees are assigned support resources to help maintain operating standards.",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-[#f21a28]/30">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />
      <div className="mesh" />

      <header className="sticky top-0 z-50 border-b border-white/15 bg-[#170707]/80 backdrop-blur-xl">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" className="flex items-center gap-3">
            <img
              src="https://suxus.co.in/wp-content/uploads/2024/03/logo.png"
              alt="Suxus Menswear logo"
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="text-sm font-medium tracking-[0.22em] text-white">SUXUS MENS WEAR</span>
          </a>
          <div className="hidden items-center gap-6 text-sm text-slate-100 md:flex">
            <a href="#collections" className="hover:text-[#ff5a65]">
              Collections
            </a>
            <a href="#founder" className="hover:text-[#ff5a65]">
              Founder
            </a>
            <a href="#reviews" className="hover:text-[#ff5a65]">
              Reviews
            </a>
            <a href="#franchise" className="hover:text-[#ff5a65]">
              Franchise
            </a>
            <a href="#contact" className="hover:text-[#ff5a65]">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <section id="home" className="mx-auto grid w-full max-w-7xl gap-12 px-5 pb-14 pt-16 lg:grid-cols-2 lg:px-8 lg:pt-24">
        <div className="space-y-6">
          <p className="inline-flex rounded-full border border-[#f21a28]/45 bg-[#f21a28]/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[#ffb3b8]">
            Suxus Menswear
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Quality Fashion for Every Man
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            High-quality menswear collections designed for everyday comfort and value pricing, with stores across Tamil Nadu.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#collections"
              className="rounded-xl bg-[#f21a28] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#ff3f4c]"
            >
              Explore Collections
            </a>
            <a
              href="#franchise"
              className="rounded-xl border border-white/25 px-5 py-3 text-sm font-medium text-slate-100 transition hover:border-[#f21a28] hover:text-[#ffadb3]"
            >
              Franchise Details
            </a>
          </div>
        </div>

        <div className="showcase-3d rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
          <div className="cube-wrap">
            <div className="cube">
              <span className="face front">SUXUS</span>
              <span className="face back">MEN</span>
              <span className="face right">WEAR</span>
              <span className="face left">STYLE</span>
              <span className="face top">TREND</span>
              <span className="face bottom">VALUE</span>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="panel rounded-xl p-4">
              <p className="text-xs uppercase tracking-wide text-slate-300">Store Timing</p>
              <p className="mt-1 text-sm text-white">09:30 AM - 10:30 PM</p>
            </div>
            <div className="panel rounded-xl p-4">
              <p className="text-xs uppercase tracking-wide text-slate-300">Price Range</p>
              <p className="mt-1 text-sm text-white">Rs. 30 - Rs. 399</p>
            </div>
          </div>
        </div>
      </section>

      <section id="collections" className="mx-auto w-full max-w-7xl px-5 py-14 lg:px-8">
        <div className="mb-8 space-y-2">
          <p className="text-sm uppercase tracking-[0.16em] text-[#ff9098]">Collections</p>
          <h2 className="text-3xl font-semibold text-white">Current product categories</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {collections.map((collection) => (
            <article key={collection.title} className="panel reveal rounded-2xl border border-white/10 p-6">
              <h3 className="text-lg font-medium text-white">{collection.title}</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                {collection.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="founder" className="mx-auto w-full max-w-7xl px-5 py-14 lg:px-8">
        <div className="panel rounded-3xl border border-white/10 p-8 lg:p-10">
          <p className="text-sm uppercase tracking-[0.16em] text-[#ff9098]">Founder Story</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">{founderStory.heading}</h2>
          <p className="mt-4 max-w-4xl text-sm leading-relaxed text-slate-200">{founderStory.text}</p>
        </div>
      </section>

      <section id="reviews" className="mx-auto w-full max-w-7xl px-5 py-14 lg:px-8">
        <div className="mb-8 space-y-2">
          <p className="text-sm uppercase tracking-[0.16em] text-[#ff9098]">Customer Reviews</p>
          <h2 className="text-3xl font-semibold text-white">Look at our customer reviews</h2>
          <p className="text-sm text-slate-300">
            We are very proud of the service we provide and stand by every product we carry. Read our testimonials from our happy customers.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {customerReviews.map((review) => (
            <article key={review.name} className="panel reveal rounded-2xl border border-white/10 p-6">
              <h3 className="text-base font-medium text-white">{review.name}</h3>
              <p className="mt-1 text-xs uppercase tracking-wide text-[#ffb3b8]">{review.city}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">{review.message}</p>
              <p className="mt-3 text-sm text-[#ffc662]">?????</p>
            </article>
          ))}
        </div>
      </section>

      <section id="franchise" className="mx-auto w-full max-w-7xl px-5 py-14 lg:px-8">
        <div className="panel rounded-3xl border border-white/10 p-8 lg:p-10">
          <p className="text-sm uppercase tracking-[0.16em] text-[#ff9098]">Franchise</p>
          <h2 className="mt-2 text-3xl font-semibold text-white">Franchise growth and support overview</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {franchiseHighlights.map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-black/15 px-4 py-3 text-sm text-slate-100">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {principles.map((item) => (
            <article key={item.title} className="panel reveal rounded-2xl border border-white/10 p-6">
              <h3 className="text-lg font-medium text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto w-full max-w-7xl px-5 py-14 lg:px-8">
        <div className="mb-8 space-y-2">
          <p className="text-sm uppercase tracking-[0.16em] text-[#ff9098]">FAQ</p>
          <h2 className="text-3xl font-semibold text-white">Common franchise questions</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {faqs.map((item) => (
            <article key={item.q} className="panel rounded-2xl border border-white/10 p-6">
              <h3 className="text-base font-medium text-white">{item.q}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto w-full max-w-7xl px-5 pb-16 pt-14 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="panel rounded-2xl border border-white/10 p-7">
            <p className="text-sm uppercase tracking-[0.16em] text-[#ff9098]">Contact</p>
            <h2 className="mt-2 text-2xl font-semibold text-white">Customer care and channels</h2>
            <div className="mt-5 space-y-3 text-sm text-slate-100">
              <p>Customer Care: +91 89251 24448</p>
              <p>Email: admin@suxus.co.in</p>
              <p>Working Days: Monday - Sunday</p>
              <p>Working Hours: 09:30 AM - 10:30 PM</p>
              <p>WhatsApp Chat: +91 89251 24448</p>
            </div>
          </article>

          <form className="panel rounded-2xl border border-white/10 p-7">
            <p className="text-sm uppercase tracking-[0.16em] text-[#ff9098]">Quick Enquiry</p>
            <div className="mt-4 grid gap-3">
              <input
                type="text"
                placeholder="Your Name"
                className="rounded-lg border border-white/15 bg-black/20 px-4 py-3 text-sm text-white outline-none ring-[#f21a28]/40 placeholder:text-slate-400 focus:ring"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="rounded-lg border border-white/15 bg-black/20 px-4 py-3 text-sm text-white outline-none ring-[#f21a28]/40 placeholder:text-slate-400 focus:ring"
              />
              <input
                type="text"
                placeholder="Your Phone Number"
                className="rounded-lg border border-white/15 bg-black/20 px-4 py-3 text-sm text-white outline-none ring-[#f21a28]/40 placeholder:text-slate-400 focus:ring"
              />
              <textarea
                placeholder="Message"
                rows={4}
                className="rounded-lg border border-white/15 bg-black/20 px-4 py-3 text-sm text-white outline-none ring-[#f21a28]/40 placeholder:text-slate-400 focus:ring"
              />
              <button
                type="button"
                className="mt-2 rounded-xl bg-[#f21a28] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#ff3f4c]"
              >
                Send Enquiry
              </button>
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-6 text-center text-sm text-slate-400 lg:px-8">
        (c) 2026 SUXUS MENS WEAR. All rights reserved.
        Developer: Mohnish S | mohnish1030@gmail.com | 6374533636
      </footer>
    </main>
  );
}
