import Image from "next/image";
import {
  Building2,
  Check,
  Eye,
  House,
  MapPinned,
  RefreshCw,
  Target,
  TrendingUp,
} from "lucide-react";

const services = [
  [
    "Residential Properties",
    "Helping you find homes that match your lifestyle and budget.",
    House,
  ],
  [
    "Commercial Properties",
    "Connecting businesses and investors with the right commercial opportunities.",
    Building2,
  ],
  [
    "Premium Plots & Land",
    "Identifying promising land investment opportunities.",
    MapPinned,
  ],
  [
    "Property Resale",
    "Assisting buyers and sellers with smooth and transparent resale transactions.",
    RefreshCw,
  ],
  [
    "Real Estate Investment",
    "Helping investors explore opportunities with the right market insights.",
    TrendingUp,
  ],
] as const;

const benefits = [
  [
    "Customer-First Approach",
    "Your requirements and satisfaction are our priority.",
  ],
  [
    "Market Expertise",
    "Local market understanding across Mumbai, Pune and Nagpur.",
  ],
  [
    "Transparent Guidance",
    "Honest communication and clarity throughout the process.",
  ],
  [
    "Curated Opportunities",
    "Property options aligned with your needs and investment goals.",
  ],
  [
    "End-to-End Assistance",
    "Support from property discovery to the next steps of your transaction.",
  ],
];

const principles = [
  [
    "Our Vision",
    "To become a trusted name in the real estate industry by making property buying, selling and investing simpler, smarter and more transparent.",
    Eye,
    "color-block-cream",
  ],
  [
    "Our Mission",
    "To connect people with the right real estate opportunities through professional guidance, strong market relationships and a commitment to customer satisfaction.",
    Target,
    "color-block-pink",
  ],
] as const;

const team = [
  ["AW", "Mr. Ankush Walthare", "Co-Founder"],
  ["NP", "Ms. Nikita Pandharkar", "Chief Executive Officer (CEO)"],
  ["NB", "Mr. Nitin Bhusari", "Chief Financial Officer (CFO)"],
  ["PP", "Ms. Priya Patil", "Head of Marketing"],
  ["SA", "Mr. Shubham Adakane", "Head of Marketing"],
];

const initials =
  "grid shrink-0 place-items-center rounded-md bg-primary font-mono font-medium text-on-primary";

export default function PropertyClinicAbout() {
  return (
    <div className="bg-canvas py-6 text-ink md:py-10">
      {/* ── LILAC HERO COLOR BLOCK ── */}
      <section className="md:px-6 lg:px-10">
        <div className="color-block-section color-block-lilac grid items-center gap-8 md:grid-cols-[1.15fr_1fr] lg:gap-12">
          <div className="space-y-5">
            <p className="type-eyebrow text-ink">About Us · Eproperty Clinic</p>
            <h1 className="type-display-lg text-balance text-ink">
              Your trusted partner in real estate.
            </h1>
            <p className="type-body-lg max-w-[44ch] text-ink">
              At Eproperty Clinic, we believe that finding the right property is
              more than just a transaction — it&apos;s about finding the right
              opportunity, making informed decisions and building a better
              future.
            </p>
          </div>
          <div className="relative min-h-[260px] overflow-hidden rounded-md bg-canvas md:min-h-[380px]">
            <Image
              src="/demo/property-photos/premium-apartment/exterior.webp"
              alt="Modern apartment buildings beside a landscaped walkway"
              fill
              sizes="(min-width: 1280px) 580px, (min-width: 768px) 48vw, 100vw"
              className="object-cover"
              preload
            />
          </div>
        </div>
      </section>

      {/* ── WHITE EDITORIAL INTRO ── */}
      <section className="mx-auto max-w-content px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-8 text-[18px] font-[320] leading-[1.5] tracking-[-0.014em] text-ink md:grid-cols-2 md:gap-12">
          <p>
            We are a real estate consultancy committed to helping individuals,
            families and investors make confident property decisions. With our
            presence across Mumbai, Pune and Nagpur, we bring together market
            knowledge, personalized guidance and a customer-first approach to
            simplify your real estate journey.
          </p>
          <p>
            Whether you are looking to buy your dream home, invest in premium
            plots, explore commercial properties or sell your existing property,
            our team is here to guide you at every step.
          </p>
        </div>
      </section>

      {/* ── MINT COLOR BLOCK: WHAT WE DO ── */}
      <section aria-labelledby="about-services" className="md:px-6 lg:px-10">
        <div className="color-block-section color-block-mint space-y-10">
          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <span className="type-eyebrow block text-ink">Capabilities</span>
            <h2 id="about-services" className="type-display-lg text-ink">
              What we do
            </h2>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {services.map(([title, description, Icon]) => (
              <li
                key={title}
                className="flex flex-col items-start gap-3.5 rounded-lg bg-canvas p-6"
              >
                <span className="icon-btn-circular" aria-hidden="true">
                  <Icon size={19} />
                </span>
                <h3 className="text-[19px] font-[700] leading-tight text-ink">
                  {title}
                </h3>
                <p className="text-[15px] font-[330] leading-[1.45] text-ink">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="h-16 md:h-24" aria-hidden="true" />

      {/* ── LIME COLOR BLOCK: WHY CHOOSE ── */}
      <section className="md:px-6 lg:px-10">
        <div className="color-block-section color-block-lime grid gap-8 md:grid-cols-[1fr_1.5fr] md:items-center lg:gap-12">
          <div className="space-y-3">
            <span className="type-eyebrow block text-ink">Our Standard</span>
            <h2 className="type-display-lg text-balance text-ink">
              Why choose Eproperty Clinic?
            </h2>
          </div>

          <ul className="space-y-4 rounded-lg bg-canvas p-6 sm:p-8">
            {benefits.map(([title, description]) => (
              <li
                key={title}
                className="flex items-start gap-3.5 border-b border-hairline-soft pb-3.5 text-[16px] font-[330] leading-[1.45] text-ink last:border-b-0 last:pb-0"
              >
                <span
                  className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-canvas text-semantic-success"
                  aria-hidden="true"
                >
                  <Check size={16} strokeWidth={2.4} />
                </span>
                <p>
                  <span className="font-[700]">{title}:</span> {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CREAM & PINK: VISION & MISSION ── */}
      <section className="mx-auto max-w-content px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-6 md:grid-cols-2">
          {principles.map(([title, description, Icon, tone]) => (
            <section
              key={title}
              className={`rounded-lg p-8 lg:p-12 ${tone}`}
            >
              <span className="mb-6 inline-grid size-12 place-items-center rounded-full bg-canvas text-ink">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h2 className="type-headline text-ink">{title}</h2>
              <p className="type-body-lg mt-3 text-ink">{description}</p>
            </section>
          ))}
        </div>
        <p className="type-caption mt-8 text-center text-ink">
          Eproperty Clinic · Finding the right property. Building the right
          future.
        </p>
      </section>

      {/* ── FOUNDER FEATURE (WHITE HAIRLINE CARD) ── */}
      <section className="mx-auto max-w-content px-6 lg:px-10">
        <div className="grid gap-8 rounded-lg border border-hairline bg-canvas p-8 md:grid-cols-[1fr_1.7fr] lg:p-12">
          <div className="space-y-4">
            <div aria-hidden="true" className={`size-24 text-3xl ${initials}`}>
              LM
            </div>
            <div className="space-y-1">
              <h2 className="type-caption text-ink">About the Founder</h2>
              <h3 className="text-[32px] font-[540] leading-tight tracking-[-0.02em] text-ink">
                Lochan MeerA
              </h3>
              <p className="text-[16px] font-[330] text-ink">
                Founder – Eproperty Clinic
              </p>
            </div>
          </div>
          <div className="space-y-4 text-[17px] font-[320] leading-[1.5] text-ink md:border-l md:border-hairline-soft md:pl-8">
            <p>
              Driven by a vision to simplify the real estate journey, Lochan
              MeerA founded Eproperty Clinic with the belief that every property
              decision deserves the right guidance, transparency and expertise.
            </p>
            <p>
              With an entrepreneurial mindset and a deep understanding of the
              real estate business, he aims to create a customer-focused
              platform that connects people with the right property
              opportunities.
            </p>
            <p>
              Under his leadership, Eproperty Clinic continues to build its
              presence across Mumbai, Pune and Nagpur, catering to the diverse
              real estate needs of homebuyers, property investors and sellers.
            </p>
            <p>
              His vision is to make real estate more accessible, transparent and
              opportunity-driven while building lasting relationships based on
              trust and professional integrity.
            </p>
            <p className="rounded-md bg-surface-soft p-4 text-[16px] font-[340] text-ink">
              <span className="font-[700]">His philosophy:</span> Real estate is
              not just about buying and selling properties; it&apos;s about
              creating opportunities, building relationships and shaping futures.
            </p>
          </div>
        </div>
      </section>

      {/* ── MEET OUR TEAM ── */}
      <section
        aria-labelledby="about-team"
        className="mx-auto max-w-content space-y-10 px-6 py-16 text-center lg:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-2xl space-y-3">
          <span className="type-eyebrow block text-ink">Leadership</span>
          <h2 id="about-team" className="type-display-lg text-ink">
            Meet our team
          </h2>
          <p className="type-body-lg text-ink">
            Behind every successful property journey is a team committed to
            making things happen across leadership, finance, marketing and
            operations.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {team.map(([monogram, name, designation]) => (
            <li
              key={name}
              className="flex flex-col items-center gap-3 rounded-lg border border-hairline bg-canvas p-6"
            >
              <div
                aria-hidden="true"
                className={`mb-1 size-14 text-lg ${initials}`}
              >
                {monogram}
              </div>
              <h3 className="text-[18px] font-[700] leading-tight text-ink">
                {name}
              </h3>
              <p className="text-[14px] font-[330] text-ink">{designation}</p>
            </li>
          ))}
        </ul>
        <p className="type-caption text-ink">
          Together, we build trust. Together, we create opportunities.
        </p>
      </section>
    </div>
  );
}
