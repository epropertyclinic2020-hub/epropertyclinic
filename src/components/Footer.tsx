"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { NAGPUR_LOCALITIES } from "@/lib/utils";
import {
  SITE_NAME,
  SITE_TAGLINE,
  BUSINESS_ADDRESS,
  BUSINESS_MAPS_URL,
  BUSINESS_PHONE_DISPLAY,
  BUSINESS_PHONE_E164,
  SOCIAL_LINKS,
  RENTAL_PORTAL_URL,
  buildWhatsAppUrl,
} from "@/lib/site";
import { subscribeNeedHelpContext } from "@/lib/need-help-context";

export default function Footer() {
  const pathname = usePathname();
  const [helpOtpScreen, setHelpOtpScreen] = useState(false);

  useEffect(() => {
    setHelpOtpScreen(window.location.search.includes("step=otp"));
    return subscribeNeedHelpContext((ctx) => {
      setHelpOtpScreen(ctx?.screen === "otp");
    });
  }, [pathname]);

  const isOtpSignup = pathname === "/signup" && helpOtpScreen;

  if (
    pathname?.startsWith("/admin") ||
    pathname === "/maintenance" ||
    pathname?.startsWith("/app/landlord/listings/new") ||
    pathname === "/signup" ||
    isOtpSignup
  ) {
    return null;
  }

  const hasExtraNeedHelpSpace =
    pathname === "/" ||
    pathname === "/findhome" ||
    pathname === "/login" ||
    pathname === "/signup";

  return (
    <footer
      className={`mt-24 border-t border-hairline-soft bg-canvas text-ink ${
        hasExtraNeedHelpSpace ? "pb-32 md:pb-12" : "pb-20 md:pb-12"
      }`}
    >
      <div className="mx-auto max-w-content px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {/* Col 1 & 2: Editorial Wordmark & Summary */}
          <div className="space-y-6 sm:col-span-2">
            <Link href="/" className="inline-block">
              <span className="block text-[32px] font-[540] leading-none tracking-[-0.03em] text-ink">
                {SITE_NAME}
              </span>
              <span className="type-caption mt-2 block text-ink">
                {SITE_TAGLINE}
              </span>
            </Link>

            <p className="max-w-sm text-[16px] font-[330] leading-[1.45] tracking-[-0.008em] text-ink">
              Nagpur&apos;s trusted real estate partner for{" "}
              <span className="font-[480]">Property &amp; Flat Sell / Schemes</span> and{" "}
              <span className="font-[480]">Home Rent Services</span> across prime Nagpur
              localities.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn-secondary px-4 py-2 text-[14px]"
              >
                Facebook <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn-secondary px-4 py-2 text-[14px]"
              >
                YouTube <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn-secondary px-4 py-2 text-[14px]"
              >
                Instagram <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Col 3: Services & Portals */}
          <div className="space-y-4">
            <h2 className="type-caption text-ink">Services &amp; Portals</h2>
            <ul className="space-y-2.5 text-[16px] font-[330] leading-[1.45] text-ink">
              <li>
                <Link href="/#schemes" className="hover:underline underline-offset-4">
                  Property &amp; Flat Sell
                </Link>
              </li>
              <li>
                <a
                  href={RENTAL_PORTAL_URL}
                  className="inline-flex items-center gap-2 hover:underline underline-offset-4"
                >
                  Find Rented Home
                  <span className="rounded-full bg-block-lime px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.05em] text-ink">
                    Portal
                  </span>
                </a>
              </li>
              <li>
                <Link href="/search" className="hover:underline underline-offset-4">
                  Explore Rentals
                </Link>
              </li>
              <li>
                <Link
                  href="/signup?role=landlord"
                  className="hover:underline underline-offset-4"
                >
                  List Rental Property
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:underline underline-offset-4">
                  Owner &amp; Tenant Sign In
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:underline underline-offset-4">
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Nagpur Localities */}
          <div className="space-y-4">
            <h2 className="type-caption text-ink">Nagpur Localities</h2>
            <ul className="space-y-2.5 text-[16px] font-[330] leading-[1.45] text-ink">
              {NAGPUR_LOCALITIES.slice(0, 7).map((loc) => (
                <li key={loc}>
                  <Link
                    href={`/search?locality=${encodeURIComponent(loc)}`}
                    className="hover:underline underline-offset-4"
                  >
                    {loc}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Nagpur Office */}
          <div className="space-y-4">
            <h2 className="type-caption text-ink">Nagpur Office</h2>
            <div className="space-y-3.5 text-[16px] font-[330] leading-[1.45] text-ink">
              <a
                href={BUSINESS_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:underline underline-offset-4"
              >
                {BUSINESS_ADDRESS}
              </a>

              <a
                href={`tel:${BUSINESS_PHONE_E164}`}
                className="inline-flex items-center gap-2 font-[480] hover:underline underline-offset-4"
              >
                <Phone size={15} aria-hidden="true" />
                {BUSINESS_PHONE_DISPLAY}
              </a>

              <div className="pt-1">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Property Clinic Nagpur, I would like to enquire about a property / flat."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn-primary px-5 py-2.5 text-[15px]"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  WhatsApp desk
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-hairline-soft pt-8 sm:flex-row sm:items-center">
          <p className="type-caption text-ink">
            © {new Date().getFullYear()} {SITE_NAME} · Nagpur, Maharashtra
          </p>
          <div className="flex flex-wrap items-center gap-5 text-[14px] font-[330] text-ink">
            <Link href="/about" className="hover:underline underline-offset-4">
              About
            </Link>
            <Link href="/privacy" className="hover:underline underline-offset-4">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:underline underline-offset-4">
              Terms of Service
            </Link>
            <Link href="/grievance" className="hover:underline underline-offset-4">
              Grievance Officer
            </Link>
            <Link href="/how-it-works" className="hover:underline underline-offset-4">
              How It Works
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
