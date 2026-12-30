"use client";

import { useState, useEffect, useRef } from "react";
import Link, { useLinkStatus } from "next/link";
import {
  MapPin,
  Phone,
  MessageCircle,
  Home,
  ArrowRight,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Landmark,
  Compass,
  Sparkles,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import type { Property } from "@/types";
import {
  SITE_NAME,
  SITE_CITY,
  BUSINESS_ADDRESS,
  BUSINESS_AREA,
  BUSINESS_MAPS_URL,
  BUSINESS_POSTAL_CODE,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_E164,
  RENTAL_PORTAL_URL,
  INSTAGRAM_HANDLE,
  SOCIAL_LINKS,
  buildWhatsAppUrl,
} from "@/lib/site";
import { NAGPUR_LOCALITIES } from "@/lib/utils";
import { useDemoPropertyPhotos } from "@/lib/useDemoPropertyPhotos";

type SchemeCategory =
  | "All"
  | "Flats & Apartments"
  | "Plots & Layouts"
  | "Commercial"
  | "Independent House";
type InventoryCategory = SchemeCategory | "Rental";
const INVENTORY_CATEGORIES: InventoryCategory[] = [
  "All",
  "Flats & Apartments",
  "Plots & Layouts",
  "Commercial",
  "Independent House",
  "Rental",
];

function RentalPortalArrow() {
  const { pending } = useLinkStatus();
  return (
    <ArrowRight
      size={16}
      aria-hidden="true"
      className={pending ? "motion-safe:animate-pulse opacity-50" : undefined}
    />
  );
}

interface NagpurScheme {
  id: string;
  slug?: string;
  title: string;
  category: Exclude<SchemeCategory, "All">;
  locality: string;
  config: string;
  priceLabel: string;
  status: string;
  highlights: string[];
  image: string;
  images?: string[];
  description?: string;
}

const NAGPUR_SCHEMES: NagpurScheme[] = [
  {
    id: "pc-nag-01",
    title: "Ambazari Crest Residences",
    category: "Flats & Apartments",
    locality: "South Ambazari Road, Nagpur",
    config: "2 & 3 BHK Luxury Flats · 1,180 – 1,680 sq.ft.",
    priceLabel: "₹68 Lakhs onwards",
    status: "Ready Possession",
    highlights: ["RERA Approved", "Covered Parking", "Near Ambazari Lake & Metro"],
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "pc-nag-02",
    title: "Dharampeth Signature Floors",
    category: "Flats & Apartments",
    locality: "Dharampeth, Nagpur",
    config: "3 & 4 BHK Boutique Apartments · 1,750 – 2,350 sq.ft.",
    priceLabel: "₹1.25 Cr onwards",
    status: "New Scheme",
    highlights: ["Prime West Nagpur", "Lift & Power Backup", "Clear Title"],
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "pc-nag-03",
    title: "Wardha Road MIHAN Greens",
    category: "Plots & Layouts",
    locality: "Wardha Road / MIHAN, Nagpur",
    config: "NMRDA Sanctioned Plots · 1,200 – 2,400 sq.ft.",
    priceLabel: "₹32 Lakhs onwards",
    status: "NMRDA + RL",
    highlights: ["RL Sanctioned", "Cement Roads & Drainage", "Near AIIMS & MIHAN"],
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "pc-nag-04",
    title: "Besa – Beltarodi Skyview Scheme",
    category: "Flats & Apartments",
    locality: "Besa – Beltarodi, Nagpur",
    config: "2 & 3 BHK Modern Flats · 1,050 – 1,480 sq.ft.",
    priceLabel: "₹46 Lakhs onwards",
    status: "Under Construction",
    highlights: ["Clubhouse & Garden", "Bank Loan Approved", "Growing South Nagpur Hub"],
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "pc-nag-05",
    title: "Ramdaspeth Medical & Business Square",
    category: "Commercial",
    locality: "Ramdaspeth / Sitabuldi, Nagpur",
    config: "Clinics, Offices & Showrooms · 450 – 1,800 sq.ft.",
    priceLabel: "₹55 Lakhs onwards",
    status: "Ready to Move",
    highlights: ["High Footfall Frontage", "Clinic & Office Ready", "Dedicated Parking"],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80&auto=format&fit=crop",
  },
  {
    id: "pc-nag-06",
    title: "Bajaj Nagar & Laxmi Nagar Corner Enclave",
    category: "Flats & Apartments",
    locality: "Bajaj Nagar, Nagpur",
    config: "2 & 3 BHK Resale & New Flats · 1,100 – 1,550 sq.ft.",
    priceLabel: "₹62 Lakhs onwards",
    status: "Verified Resale / New",
    highlights: ["Walkable to VNIT & Schools", "Clear Ownership", "Immediate Registry"],
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80&auto=format&fit=crop",
  },
];

const MARQUEE_ITEMS = [
  "RERA APPROVED SCHEMES",
  "NMRDA & RL SANCTIONED PLOTS",
  "SOUTH AMBAZARI ROAD",
  "DHARAMPETH & RAMDASPETH",
  "WARDHA ROAD & MIHAN",
  "BESA & BELTARODI",
  "VERIFIED HOME RENTALS",
  "DIRECT WHATSAPP DESK",
];

function SchemeCardPhotos({
  scheme,
  href,
}: {
  scheme: NagpurScheme;
  href: string;
}) {
  const demoPhotos = useDemoPropertyPhotos(scheme.category, scheme.id);
  const photos =
    demoPhotos ??
    Array.from(new Set([scheme.image, ...(scheme.images ?? [])].filter(Boolean)));
  const [photoIndex, setPhotoIndex] = useState(0);
  const activeIndex = Math.min(photoIndex, photos.length - 1);
  const hasMultiplePhotos = photos.length > 1;
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  function movePhoto(direction: number) {
    setPhotoIndex(
      (index) =>
        (Math.min(index, photos.length - 1) + direction + photos.length) %
        photos.length
    );
  }

  return (
    <div
      className={`relative h-56 overflow-hidden rounded-t-[8px] bg-surface-soft${
        hasMultiplePhotos ? " touch-pan-y" : ""
      }`}
      onTouchStart={
        hasMultiplePhotos
          ? (event) => {
              const touch = event.touches[0];
              touchStart.current =
                event.touches.length === 1
                  ? { x: touch.clientX, y: touch.clientY }
                  : null;
            }
          : undefined
      }
      onTouchEnd={
        hasMultiplePhotos
          ? (event) => {
              const start = touchStart.current;
              touchStart.current = null;
              if (!start) return;

              const touch = event.changedTouches[0];
              const dx = start.x - touch.clientX;
              const dy = start.y - touch.clientY;
              if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) {
                event.preventDefault();
                movePhoto(dx > 0 ? 1 : -1);
              }
            }
          : undefined
      }
      onTouchCancel={() => {
        touchStart.current = null;
      }}
    >
      <Link href={href} className="group relative block h-full">
        <img
          src={photos[activeIndex] ?? scheme.image}
          alt={`${scheme.title} in ${scheme.locality}`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full bg-primary px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.05em] text-on-primary">
            {scheme.category}
          </span>
          <span className="rounded-full bg-canvas px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.05em] text-ink">
            {scheme.status}
          </span>
        </div>
      </Link>

      {demoPhotos && (
        <span className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-full bg-primary/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.05em] text-on-primary">
          Demo photos
        </span>
      )}

      {hasMultiplePhotos && (
        <>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => movePhoto(-1)}
            className="absolute left-2.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-primary/70 text-on-primary transition-opacity hover:bg-primary"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => movePhoto(1)}
            className="absolute right-2.5 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-primary/70 text-on-primary transition-opacity hover:bg-primary"
          >
            <ChevronRight size={16} />
          </button>
          <div className="pointer-events-none absolute inset-x-2 bottom-2.5 flex justify-center">
            <div className="pointer-events-auto flex flex-wrap justify-center rounded-full bg-primary/60 px-1.5 py-0.5">
              {photos.map((photo, index) => (
                <button
                  key={photo}
                  type="button"
                  aria-label={`Show photo ${index + 1} of ${photos.length}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => setPhotoIndex(index)}
                  className="grid size-5 place-items-center"
                >
                  <span
                    className={`h-1.5 rounded-full transition-all ${
                      index === activeIndex
                        ? "w-3 bg-canvas"
                        : "w-1.5 bg-canvas/55"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function BrokerHomePage({
  recommendedVideos,
}: {
  recommendedVideos: React.ReactNode;
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<InventoryCategory>("All");
  const [schemes, setSchemes] = useState<NagpurScheme[]>(NAGPUR_SCHEMES);
  const [rentals, setRentals] = useState<Property[] | null>(null);
  const [rentalsLoading, setRentalsLoading] = useState(false);
  const [rentalPortalHref, setRentalPortalHref] = useState("/findhome");

  // Quick WhatsApp Enquiry Form State
  const [inqName, setInqName] = useState("");
  const [inqPhone, setInqPhone] = useState("");
  const [inqService, setInqService] = useState("Property / Flat Sell in Nagpur");
  const [inqLocality, setInqLocality] = useState("South Ambazari Road");
  const [inqBudget, setInqBudget] = useState("");

  useEffect(() => {
    const host = window.location.hostname.toLowerCase();
    if (host === "epropertyclinic.in" || host === "www.epropertyclinic.in") {
      setRentalPortalHref(RENTAL_PORTAL_URL);
    } else {
      setRentalPortalHref("/findhome");
    }

    fetch("/api/sale-schemes")
      .then((r) => r.json())
      .then((data) => {
        if (
          data?.success &&
          Array.isArray(data.schemes) &&
          data.schemes.length > 0
        ) {
          setSchemes(data.schemes);
        }
      })
      .catch(() => {});
  }, []);

  const filteredSchemes =
    selectedCategory === "All"
      ? schemes
      : schemes.filter((s) => s.category === selectedCategory);

  async function selectCategory(category: InventoryCategory) {
    setSelectedCategory(category);
    if (category !== "Rental" || rentals !== null || rentalsLoading) return;

    setRentalsLoading(true);
    try {
      const response = await fetch("/api/properties?limit=9", {
        credentials: "omit",
      });
      const data = await response.json();
      if (response.ok && data.success && Array.isArray(data.properties)) {
        setRentals(data.properties);
      }
    } catch {
      // A subsequent Rental selection can retry the public feed.
    } finally {
      setRentalsLoading(false);
    }
  }

  const rentalStatus = rentalsLoading
    ? "Loading rental properties…"
    : rentals === null
      ? "Unable to load rental properties. Select Rental to try again."
      : "No rental properties are currently available.";

  const handleWhatsAppFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello *Property Clinic Nagpur*,`,
      `I would like to enquire about: *${inqService}*`,
      `• Preferred Locality: ${inqLocality}, Nagpur`,
      inqBudget ? `• Budget: ${inqBudget}` : null,
      inqName ? `• Name: ${inqName}` : null,
      inqPhone ? `• Contact: ${inqPhone}` : null,
    ].filter(Boolean);

    window.open(
      buildWhatsAppUrl(lines.join("\n")),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* ── 1. WHITE CANVAS HERO ── */}
      <section
        id="home"
        className="scroll-mt-20 bg-canvas py-12 sm:py-16 lg:py-24"
      >
        <div className="mx-auto max-w-content px-6 lg:px-10">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.85fr)] lg:gap-12">
            {/* Editorial Headline Column */}
            <div className="min-w-0 space-y-6 lg:space-y-8">
              <a
                href={BUSINESS_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="type-caption inline-flex items-center gap-2 rounded-full bg-surface-soft px-3.5 py-2 text-ink transition-colors hover:bg-hairline"
              >
                <MapPin size={13} aria-hidden="true" />
                <span>
                  {BUSINESS_AREA}, {SITE_CITY} – {BUSINESS_POSTAL_CODE}
                </span>
              </a>

              <h1 className="type-display-xl max-w-[14ch] text-balance text-ink">
                Healthy property, built for Nagpur.
              </h1>

              <p className="type-body-lg max-w-[46ch] text-ink">
                RERA-approved residential flat schemes, verified resale homes,
                NMRDA plots, and commercial spaces — plus our dedicated{" "}
                <span className="font-[480]">Find Rented Home</span> portal for
                verified rentals across Nagpur.
              </p>

              {/* Signature Monochrome Pill Pair */}
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Property Clinic Nagpur, I want details about Property & Flat Schemes for sale in Nagpur."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn-primary w-full sm:w-auto"
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>

                <Link
                  href={rentalPortalHref}
                  className="pill-btn-secondary w-full sm:w-auto"
                >
                  <Home size={17} aria-hidden="true" />
                  <span>Find rented home</span>
                  <RentalPortalArrow />
                </Link>

                <a
                  href={`tel:${BUSINESS_PHONE_E164}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-4 py-2 text-[16px] font-[480] text-ink underline-offset-4 hover:underline sm:justify-start"
                >
                  <Phone size={15} aria-hidden="true" />
                  <span>{BUSINESS_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>

            {/* Right Hairline Quick Enquiry Card */}
            <div className="min-w-0">
              <div className="rounded-lg border border-hairline bg-canvas p-6 sm:p-8">
                <div className="mb-5 flex items-start justify-between gap-4 border-b border-hairline-soft pb-4">
                  <div className="space-y-1.5">
                    <span className="type-caption block text-ink">
                      Instant Nagpur Desk
                    </span>
                    <h2 className="text-[24px] font-[700] leading-[1.3] text-ink">
                      Quick property enquiry
                    </h2>
                  </div>
                  <span
                    className="icon-btn-circular shrink-0"
                    aria-hidden="true"
                  >
                    <MessageCircle size={18} />
                  </span>
                </div>

                <form onSubmit={handleWhatsAppFormSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="inq-service"
                      className="type-caption mb-1.5 block text-ink"
                    >
                      I am looking for
                    </label>
                    <select
                      id="inq-service"
                      value={inqService}
                      onChange={(e) => setInqService(e.target.value)}
                      className="input-heritage"
                    >
                      <option value="Property / Flat Sell in Nagpur">
                        Buy Flat / Apartment in Nagpur
                      </option>
                      <option value="New Residential Scheme in Nagpur">
                        New Residential Flat Scheme
                      </option>
                      <option value="NMRDA / RERA Plot in Nagpur">
                        Residential Plot (Wardha Rd / MIHAN / Besa)
                      </option>
                      <option value="Commercial Property in Nagpur">
                        Commercial Office / Clinic / Shop
                      </option>
                      <option value="Home Rent Service in Nagpur">
                        Home Rent Service in Nagpur
                      </option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-locality"
                        className="type-caption mb-1.5 block text-ink"
                      >
                        Locality
                      </label>
                      <select
                        id="inq-locality"
                        value={inqLocality}
                        onChange={(e) => setInqLocality(e.target.value)}
                        className="input-heritage"
                      >
                        {NAGPUR_LOCALITIES.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="inq-budget"
                        className="type-caption mb-1.5 block text-ink"
                      >
                        Budget
                      </label>
                      <input
                        id="inq-budget"
                        type="text"
                        placeholder="e.g. ₹45L – ₹75L"
                        value={inqBudget}
                        onChange={(e) => setInqBudget(e.target.value)}
                        className="input-heritage"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="type-caption mb-1.5 block text-ink"
                      >
                        Your name
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        placeholder="Full name"
                        value={inqName}
                        onChange={(e) => setInqName(e.target.value)}
                        className="input-heritage"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="inq-phone"
                        className="type-caption mb-1.5 block text-ink"
                      >
                        Mobile
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        placeholder="+91 98XXX XXXXX"
                        value={inqPhone}
                        onChange={(e) => setInqPhone(e.target.value)}
                        className="input-heritage"
                      />
                    </div>
                  </div>

                  <button type="submit" className="pill-btn-primary w-full py-3">
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Send enquiry on WhatsApp</span>
                  </button>
                </form>

                <p className="mt-4 text-center text-[13px] font-[330] text-ink">
                  Direct line:{" "}
                  <span className="font-[480]">{BUSINESS_PHONE_DISPLAY}</span> ·
                  Zero obligation advisory
                </p>
              </div>
            </div>
          </div>

          {/* Video Showcase Shelf inside White Hero Frame */}
          <div className="mt-12 lg:mt-16">{recommendedVideos}</div>
        </div>
      </section>

      {/* ── 2. INVERSE BLACK MARQUEE STRIP (36px) ── */}
      <div
        className="editorial-marquee-wrap flex h-[36px] w-full items-center overflow-hidden bg-inverse-canvas text-inverse-ink"
        aria-label="Featured Nagpur locations and services"
      >
        <div className="editorial-marquee-track items-center gap-10 pr-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="type-caption flex items-center gap-10 whitespace-nowrap text-inverse-ink"
            >
              <span>{item}</span>
              <span aria-hidden="true">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── 3. WHITE FEATURE SECTION + LILAC PROMO BANNER ── */}
      <section className="mx-auto max-w-content px-6 py-16 lg:px-10 lg:py-24">
        {/* Lilac Promo Banner — single reserved Magenta Promo CTA */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 rounded-md bg-block-lilac px-6 py-4 md:flex-row md:items-center">
          <div className="space-y-1">
            <span className="type-caption block text-ink">
              Weekend Site Visits · Nagpur
            </span>
            <p className="text-[16px] font-[480] leading-[1.4] text-ink">
              Tour RERA-approved flats and NMRDA layouts with our advisory team.
            </p>
          </div>
          <a
            href={buildWhatsAppUrl(
              "Hello Property Clinic Nagpur, I would like to book a weekend site visit."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn-magenta shrink-0 whitespace-nowrap"
          >
            Book a site visit
          </a>
        </div>

        {/* Clean Two-Column White Feature Tiles */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between gap-8 rounded-lg border border-hairline bg-canvas p-8 lg:p-10">
            <div className="space-y-4">
              <span className="type-caption inline-block rounded-full bg-surface-soft px-3 py-1.5 text-ink">
                01 · Buy &amp; Sell
              </span>
              <h2 className="type-headline text-ink">
                Property &amp; flat schemes across Nagpur.
              </h2>
              <p className="text-[18px] font-[320] leading-[1.45] tracking-[-0.014em] text-ink">
                Verified 2/3/4 BHK flats, new builder schemes, NMRDA sanctioned
                plots, and commercial spaces across South Ambazari Road,
                Dharampeth, Ramdaspeth, Wardha Road, Besa &amp; MIHAN.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#schemes" className="pill-btn-primary">
                Browse schemes
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hello Property Clinic, I want to sell or buy a property/flat in Nagpur."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn-secondary"
              >
                WhatsApp advisor
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 rounded-lg border border-hairline bg-surface-soft p-8 lg:p-10">
            <div className="space-y-4">
              <span className="type-caption inline-block rounded-full bg-canvas px-3 py-1.5 text-ink">
                02 · Rental Portal
              </span>
              <h2 className="type-headline text-ink">
                Dedicated Nagpur home rent portal.
              </h2>
              <p className="text-[18px] font-[320] leading-[1.45] tracking-[-0.014em] text-ink">
                Explore verified rental flats and houses on{" "}
                <span className="font-[480]">findhome.epropertyclinic.in</span>,
                list your rental property for free, and manage enquiries from
                one clean dashboard.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href={rentalPortalHref} className="pill-btn-primary">
                <Search size={16} aria-hidden="true" />
                Open rental portal
                <RentalPortalArrow />
              </Link>
              <Link
                href="/signup?role=landlord"
                className="pill-btn-secondary"
              >
                List rental property
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. LIME COLOR-BLOCK SECTION — SYSTEMS / SCHEMES & RENTALS ── */}
      <section id="schemes" className="scroll-mt-20 md:px-6 lg:px-10">
        <div className="color-block-section color-block-lime space-y-10">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <span className="type-eyebrow block text-ink">
              Featured Nagpur Inventory
            </span>
            <h2 className="type-display-lg text-balance text-ink">
              Property &amp; flat schemes built to last.
            </h2>
            <p className="type-subhead mx-auto max-w-[42ch] text-ink">
              Filter by category and open WhatsApp on any listing for floor
              plans, site visits, and exact pricing.
            </p>
          </div>

          {/* Pill Toggle Tabs (Selected = black primary pill) */}
          <div
            className="flex flex-wrap items-center justify-center gap-2"
            role="group"
            aria-label="Filter inventory by category"
          >
            {INVENTORY_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => selectCategory(cat)}
                  className={`min-h-[44px] rounded-full px-5 py-2 text-[15px] font-[480] leading-snug transition-transform active:scale-[0.97] ${
                    isSelected
                      ? "bg-primary text-on-primary"
                      : "bg-canvas text-ink hover:bg-surface-soft"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {selectedCategory === "Rental" && !rentals?.length && (
            <p
              role="status"
              className="py-8 text-center text-[18px] font-[340] text-ink"
            >
              {rentalStatus}
            </p>
          )}

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {selectedCategory === "Rental"
              ? rentals?.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))
              : filteredSchemes.map((scheme) => {
                  const detailHref = `/schemes/${encodeURIComponent(
                    scheme.slug || scheme.id
                  )}`;
                  const waHref = buildWhatsAppUrl(
                    `Hello Property Clinic Nagpur, I would like details, floor plan & price for "${scheme.title}" (${scheme.locality} — ${scheme.config}).`
                  );
                  return (
                    <article
                      key={scheme.id}
                      className="flex flex-col justify-between overflow-hidden rounded-lg bg-canvas transition-all duration-200 hover:-translate-y-0.5 hover:shadow-soft"
                    >
                      <div>
                        <SchemeCardPhotos scheme={scheme} href={detailHref} />

                        <div className="space-y-3 p-6">
                          <div className="space-y-1.5">
                            <p className="type-caption flex items-center gap-1.5 text-ink">
                              <MapPin size={12} aria-hidden="true" />
                              <span>{scheme.locality}</span>
                            </p>
                            <Link
                              href={detailHref}
                              className="block underline-offset-4 hover:underline"
                            >
                              <h3 className="text-[22px] font-[700] leading-[1.28] text-ink">
                                {scheme.title}
                              </h3>
                            </Link>
                            <p className="text-[16px] font-[330] leading-[1.4] text-ink">
                              {scheme.config}
                            </p>
                          </div>

                          <ul className="space-y-1.5 pt-1">
                            {scheme.highlights.map((h) => (
                              <li
                                key={h}
                                className="flex items-center gap-2 text-[14px] font-[340] text-ink"
                              >
                                <Check
                                  size={14}
                                  className="shrink-0 text-semantic-success"
                                  aria-hidden="true"
                                />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline-soft px-6 py-4">
                        <div>
                          <p className="type-caption text-ink">Starting Price</p>
                          <p className="mt-1 text-[18px] font-[700] text-ink">
                            {scheme.priceLabel}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Link
                            href={detailHref}
                            className="pill-btn-secondary px-4 py-2 text-[14px]"
                          >
                            Details
                          </Link>
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pill-btn-primary px-4 py-2 text-[14px]"
                          >
                            <MessageCircle size={14} aria-hidden="true" />
                            WhatsApp
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
          </div>
        </div>
      </section>

      {/* White Canvas Breathing Space */}
      <div className="h-16 md:h-24" aria-hidden="true" />

      {/* ── 5. NAVY COLOR-BLOCK SECTION — SHIP RENTALS STORY (Only dark block above footer) ── */}
      <section className="md:px-6 lg:px-10">
        <div className="color-block-section color-block-navy">
          <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="space-y-6">
              <span className="type-eyebrow block text-inverse-ink">
                findhome.epropertyclinic.in
              </span>
              <h2 className="type-display-lg text-balance text-inverse-ink">
                Rent or list verified Nagpur homes without the noise.
              </h2>
              <p className="type-body-lg max-w-[44ch] text-inverse-ink">
                Our dedicated rental portal connects owners and tenants directly
                across Nagpur — with transparent rent details, photo galleries,
                and instant enquiry tracking.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={rentalPortalHref}
                  className="pill-btn-secondary border-none bg-canvas text-ink"
                >
                  Open rental portal
                  <RentalPortalArrow />
                </Link>
                <Link
                  href="/signup?role=landlord"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-on-inverse-soft px-5 py-2.5 text-[16px] font-[480] text-inverse-ink transition-opacity hover:opacity-90"
                >
                  <span>List property</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                ["01", "Direct Listings", "Owner & admin verified properties"],
                ["02", "Fast Search", "Filter by Nagpur locality & budget"],
                ["03", "Shortlist", "Save favorites and compare easily"],
                ["04", "Quick Visits", "Schedule viewings on WhatsApp"],
              ].map(([num, title, desc]) => (
                <div
                  key={num}
                  className="space-y-2 rounded-md border border-white/15 bg-white/[0.06] p-5"
                >
                  <span className="type-caption block text-inverse-ink/80">
                    {num}
                  </span>
                  <h3 className="text-[18px] font-[540] text-inverse-ink">
                    {title}
                  </h3>
                  <p className="text-[14px] font-[320] leading-[1.4] text-inverse-ink/85">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* White Canvas Breathing Space */}
      <div className="h-16 md:h-24" aria-hidden="true" />

      {/* ── 6. MINT COLOR-BLOCK SECTION — WHY PROPERTY CLINIC NAGPUR ── */}
      <section className="md:px-6 lg:px-10">
        <div className="color-block-section color-block-mint space-y-10">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <span className="type-eyebrow block text-ink">
              Why Property Clinic
            </span>
            <h2 className="type-display-lg text-balance text-ink">
              Clear guidance from first call to handover.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "Clear-Title & RERA",
                desc: "Thorough verification of NMRDA, RL, RERA, and ownership documents before every deal.",
              },
              {
                icon: Landmark,
                title: "New Schemes & Resale",
                desc: "Curated builder flat schemes, ready-to-move apartments, and high-growth Nagpur plots.",
              },
              {
                icon: Compass,
                title: "Rental Portal",
                desc: "Dedicated findhome.epropertyclinic.in portal for Nagpur rentals & owner listings.",
              },
              {
                icon: Sparkles,
                title: "Healthy Future Advisory",
                desc: "Honest pricing, bank loan assistance, and end-to-end registry & handover support.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="space-y-4 rounded-lg bg-canvas p-6"
                >
                  <span className="icon-btn-circular" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <h3 className="text-[20px] font-[700] leading-[1.3] text-ink">
                    {item.title}
                  </h3>
                  <p className="text-[16px] font-[330] leading-[1.45] text-ink">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* White Canvas Breathing Space */}
      <div className="h-16 md:h-24" aria-hidden="true" />

      {/* ── 7. CREAM COLOR-BLOCK SECTION — PRIME NAGPUR LOCALITIES ── */}
      <section id="localities" className="scroll-mt-20 md:px-6 lg:px-10">
        <div className="color-block-section color-block-cream space-y-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="type-eyebrow block text-ink">
                Hyperlocal Nagpur Coverage
              </span>
              <h2 className="type-display-lg text-ink">
                Buy, sell &amp; rent across prime localities.
              </h2>
            </div>
            <Link href="/search" className="pill-btn-secondary shrink-0">
              Explore rental search
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {NAGPUR_LOCALITIES.map((loc) => (
              <a
                key={loc}
                href={buildWhatsAppUrl(
                  `Hello Property Clinic Nagpur, I am looking for property / flat options in ${loc}, Nagpur.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-canvas px-4 py-2 text-[15px] font-[480] text-ink transition-colors hover:bg-primary hover:text-on-primary"
              >
                <MapPin size={13} aria-hidden="true" />
                <span>{loc}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* White Canvas Breathing Space */}
      <div className="h-16 md:h-24" aria-hidden="true" />

      {/* ── 8. CORAL COLOR-BLOCK SECTION — OFFICE & SOCIAL CONNECT ── */}
      <section id="contact" className="scroll-mt-20 md:px-6 lg:px-10">
        <div className="color-block-section color-block-coral">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <span className="type-eyebrow block text-ink">
                Visit Property Clinic Nagpur
              </span>
              <h2 className="type-display-lg text-balance text-ink">
                {SITE_NAME} — {BUSINESS_AREA}, {SITE_CITY}
              </h2>
              <a
                href={BUSINESS_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="type-body-lg block max-w-[46ch] text-ink underline-offset-4 hover:underline"
              >
                {BUSINESS_ADDRESS}
              </a>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`tel:${BUSINESS_PHONE_E164}`}
                  className="pill-btn-primary"
                >
                  <Phone size={16} aria-hidden="true" />
                  {BUSINESS_PHONE_DISPLAY}
                </a>
                <a
                  href={buildWhatsAppUrl(
                    "Hello Property Clinic Nagpur, I would like to schedule an office visit / property consultation."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn-secondary border-none bg-canvas text-ink"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="space-y-3 rounded-lg bg-canvas p-6 lg:col-span-5">
              <p className="type-caption mb-3 text-ink">
                Follow Property Clinic
              </p>
              {[
                {
                  href: SOCIAL_LINKS.facebook,
                  label: "Facebook · @epropertyclinic",
                },
                {
                  href: SOCIAL_LINKS.youtube,
                  label: "YouTube · Property Clinic Tours",
                },
                {
                  href: SOCIAL_LINKS.instagram,
                  label: `Instagram · @${INSTAGRAM_HANDLE}`,
                },
              ].map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] items-center justify-between gap-3 rounded-full bg-surface-soft px-5 py-2.5 text-[15px] font-[480] text-ink transition-colors hover:bg-primary hover:text-on-primary"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
