import {useEffect, useMemo, useState} from 'react';
import {ArrowRight, Menu, Star, X} from 'lucide-react';
import {
  BRIDAL_PACKAGES,
  GUEST_REVIEWS,
  IMAGES,
  SALON_SERVICES,
  SERVICE_CATEGORIES,
  STUDIO_LOCATION,
} from './data/salonData.ts';
import type {BookingRecord, ServiceCategory} from './data/salonData.ts';
import {BookingModal} from './components/BookingModal.tsx';
import {GallerySection} from './components/GallerySection.tsx';
import {LocationMapSection} from './components/LocationMapSection.tsx';
import {ResilientImage} from './components/ResilientImage.tsx';

const STORAGE_KEY = 'aura_luxe_demo_bookings_v1';

interface CategorySpotlight {
  category: ServiceCategory;
  title: string;
  startingAt: string;
  subtitle: string;
  image: string;
}

const CATEGORY_SPOTLIGHTS: CategorySpotlight[] = [
  {
    category: 'Hair',
    title: 'Hair & Color',
    startingAt: 'From ₹1,400',
    subtitle: 'Tailored cuts, dimensional balayage & silk smoothing',
    image: IMAGES.hairBalayage,
  },
  {
    category: 'Skin',
    title: 'Skin & Facials',
    startingAt: 'From ₹1,600',
    subtitle: 'Hydra-glow infusions, peels & lymphatic sculpting',
    image: IMAGES.skinFacial,
  },
  {
    category: 'Bridal',
    title: 'Bridal Couture',
    startingAt: 'From ₹12,000',
    subtitle: 'Luminous wedding artistry in our private suite',
    image: IMAGES.bridalPortrait,
  },
  {
    category: 'Nails & Spa',
    title: 'Nails & Head Spa',
    startingAt: 'From ₹1,350',
    subtitle: 'Rosemary scalp rituals & sheer gel manicures',
    image: IMAGES.headSpaRitual,
  },
];

function loadStoredBookings(): BookingRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | ServiceCategory
  >('All');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingInitialService, setBookingInitialService] = useState<
    string | undefined
  >(undefined);
  const [bookingInitialTab, setBookingInitialTab] = useState<'book' | 'saved'>(
    'book'
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookings, setBookings] = useState<BookingRecord[]>(loadStoredBookings);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuota);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota errors in restricted browsing modes.
    }
  }, [bookings]);

  const filteredServices = useMemo(() => {
    if (selectedCategory === 'All') return SALON_SERVICES;
    return SALON_SERVICES.filter(
      (service) => service.category === selectedCategory
    );
  }, [selectedCategory]);

  const openBooking = (serviceId?: string, tab: 'book' | 'saved' = 'book') => {
    setBookingInitialService(serviceId);
    setBookingInitialTab(tab);
    setBookingModalOpen(true);
    setMobileMenuOpen(false);
  };

  const handleSelectSpotlight = (category: ServiceCategory) => {
    setSelectedCategory(category);
    const menuEl = document.getElementById('menu-card');
    if (menuEl) {
      menuEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleCreateBooking = (record: BookingRecord) => {
    setBookings((prev) => [record, ...prev]);
  };

  const handleDeleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((item) => item.id !== id));
  };

  const solidHeader = isScrolled || mobileMenuOpen;

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C1815]">
      {quotaExceeded ? (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      ) : null}

      {/* Top Bar Contract: Exact 3 zones, floats gracefully over full-bleed hero */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          solidHeader
            ? 'border-b border-[#E2D8C9] bg-[#FAF7F2]/95 text-[#1C1815] backdrop-blur-md shadow-sm'
            : 'border-b border-white/10 bg-gradient-to-b from-[#14100D]/60 to-transparent text-[#FAF7F2]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-8 px-6 lg:px-8">
          <a
            href="#top"
            className="font-display shrink-0 whitespace-nowrap text-2xl font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89566]"
          >
            Aura Luxe
          </a>

          <nav
            aria-label="Primary navigation"
            className={`hidden items-center gap-7 text-sm font-medium md:flex ${
              solidHeader ? 'text-[#5C534A]' : 'text-[#FAF7F2]/85'
            }`}
          >
            <a
              href="#services"
              className={`nav-link shrink-0 whitespace-nowrap transition-colors ${
                solidHeader ? 'hover:text-[#1C1815]' : 'hover:text-white'
              }`}
            >
              Services
            </a>
            <a
              href="#bridal"
              className={`nav-link shrink-0 whitespace-nowrap transition-colors ${
                solidHeader ? 'hover:text-[#1C1815]' : 'hover:text-white'
              }`}
            >
              Bridal
            </a>
            <a
              href="#gallery"
              className={`nav-link shrink-0 whitespace-nowrap transition-colors ${
                solidHeader ? 'hover:text-[#1C1815]' : 'hover:text-white'
              }`}
            >
              Gallery
            </a>
            <a
              href="#reviews"
              className={`nav-link shrink-0 whitespace-nowrap transition-colors ${
                solidHeader ? 'hover:text-[#1C1815]' : 'hover:text-white'
              }`}
            >
              Reviews
            </a>
            <a
              href="#location"
              className={`nav-link shrink-0 whitespace-nowrap transition-colors ${
                solidHeader ? 'hover:text-[#1C1815]' : 'hover:text-white'
              }`}
            >
              Location
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => openBooking()}
              className={`hidden h-10 shrink-0 whitespace-nowrap rounded-lg px-5 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89566] sm:inline-flex sm:items-center ${
                solidHeader
                  ? 'bg-[#1B1714] text-[#FAF7F2] hover:bg-[#332B24]'
                  : 'border border-[#D8BE96]/70 bg-[#1B1714]/45 text-[#FAF7F2] backdrop-blur-sm hover:border-[#D8BE96] hover:bg-[#D8BE96] hover:text-[#1B1714]'
              }`}
            >
              Book Appointment
            </button>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors md:hidden ${
                solidHeader ? 'hover:bg-[#EFE8DC]' : 'hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown navigation */}
        {mobileMenuOpen ? (
          <div className="border-t border-[#E2D8C9] bg-[#FAF7F2] px-6 py-4 text-[#1C1815] md:hidden">
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col space-y-1 text-base font-medium"
            >
              {[
                {label: 'Services', href: '#services'},
                {label: 'Bridal', href: '#bridal'},
                {label: 'Gallery', href: '#gallery'},
                {label: 'Reviews', href: '#reviews'},
                {label: 'Location', href: '#location'},
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-2 py-2.5 transition-colors hover:bg-[#EFE8DC]"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => openBooking()}
                className="mt-3 h-11 w-full rounded-lg bg-[#1B1714] px-5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-[#332B24]"
              >
                Book Appointment
              </button>
            </nav>
          </div>
        ) : null}
      </header>

      <main id="top">
        {/* Full-Bleed Cinematic Luxury Hero */}
        <section className="relative flex min-h-[680px] flex-col justify-end overflow-hidden bg-[#1B1714] pt-24 lg:min-h-[760px]">
          <ResilientImage
            src={IMAGES.heroInterior}
            alt="Sunlit interior of Aura Luxe Salon and Spa with arched brass mirrors and travertine counters"
            fallbackTitle="Aura Luxe Salon & Spa"
            loading="eager"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* Rich measured espresso scrim for editorial legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#16120F]/92 via-[#16120F]/50 to-[#16120F]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#16120F]/75 via-[#16120F]/30 to-transparent"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 pb-12 pt-16 lg:px-8 lg:pb-14">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 text-xs font-medium tracking-[0.18em] text-[#D8BE96] uppercase">
                <span className="h-px w-10 bg-[#D8BE96]" aria-hidden="true" />
                <span>Connaught Place · Luxury Salon &amp; Spa</span>
              </div>
              <h1 className="mt-5 font-display text-[clamp(2.9rem,5.6vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#FAF7F2] [text-wrap:balance]">
                Timeless craft for hair, skin, and bridal elegance.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E7DED2] sm:text-lg">
                An intimate sanctuary of botanical treatments, sculpted colour,
                and natural-light bridal artistry—with transparent pricing and
                instant online booking.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#D8BE96] px-7 text-sm font-semibold text-[#1B1714] transition-all duration-200 hover:bg-[#E7D2B0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D8BE96]"
                >
                  Book Appointment
                </button>
                <a
                  href="#services"
                  className="nav-link inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-[#FAF7F2] transition-colors hover:text-[#D8BE96]"
                >
                  Explore Services &amp; Prices
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Signature bottom glass studio strip */}
            <dl className="mt-14 grid grid-cols-2 gap-6 rounded-xl border border-white/15 bg-[#1B1714]/55 px-6 py-5 text-[#FAF7F2] backdrop-blur-md md:grid-cols-4 md:divide-x md:divide-white/15 lg:px-8">
              <div className="md:pr-6">
                <dt className="text-[11px] tracking-[0.12em] text-[#D8BE96] uppercase">
                  Curated Menu
                </dt>
                <dd className="mt-1 font-display text-2xl font-medium">
                  15 Treatments
                </dd>
              </div>
              <div className="md:px-6">
                <dt className="text-[11px] tracking-[0.12em] text-[#D8BE96] uppercase">
                  Studio Hours
                </dt>
                <dd className="mt-1 font-display text-2xl font-medium tabular-nums">
                  10 AM – 8 PM
                </dd>
              </div>
              <div className="md:px-6">
                <dt className="text-[11px] tracking-[0.12em] text-[#D8BE96] uppercase">
                  Starting From
                </dt>
                <dd className="mt-1 font-display text-2xl font-medium tabular-nums">
                  ₹1,350 Onwards
                </dd>
              </div>
              <div className="md:pl-6">
                <dt className="text-[11px] tracking-[0.12em] text-[#D8BE96] uppercase">
                  Reservation
                </dt>
                <dd className="mt-1 font-display text-2xl font-medium">
                  Instant Demo Preview
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Visual Signature Disciplines + Framed Service Price Menu */}
        <section id="services" className="bg-[#FAF7F2] py-20 lg:py-28">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="flex items-center justify-center gap-3 text-xs font-medium tracking-[0.14em] text-[#7A5C36] uppercase">
                <span className="h-px w-8 bg-[#B89566]" aria-hidden="true" />
                <span>Signature Experiences</span>
                <span className="h-px w-8 bg-[#B89566]" aria-hidden="true" />
              </div>
              <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#1C1815] sm:text-5xl [text-wrap:balance]">
                Crafted Rituals, Honest Pricing
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#5C534A]">
                Select a specialty below to explore treatments, durations, and
                transparent studio rates.
              </p>
            </div>

            {/* 4 Lush Visual Category Cards */}
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {CATEGORY_SPOTLIGHTS.map((card) => {
                const isSelected = selectedCategory === card.category;
                return (
                  <button
                    key={card.category}
                    type="button"
                    onClick={() => handleSelectSpotlight(card.category)}
                    className={`group luxury-card-shadow luxury-card-shadow-hover overflow-hidden rounded-xl border bg-white p-2 text-left transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C36] ${
                      isSelected
                        ? 'border-[#B89566] ring-1 ring-[#B89566]/40'
                        : 'border-[#E2D8C9]'
                    }`}
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#EAE2D6]">
                      <ResilientImage
                        src={card.image}
                        alt={card.title}
                        fallbackTitle={card.title}
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#16120F]/85 via-[#16120F]/20 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-4 text-[#FAF7F2]">
                        <p className="text-[11px] font-medium tracking-[0.12em] text-[#D8BE96] tabular-nums uppercase">
                          {card.startingAt}
                        </p>
                        <h3 className="mt-0.5 font-display text-2xl font-medium">
                          {card.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#E7DED2]">
                          {card.subtitle}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Luxury Framed Price Menu Card */}
            <div
              id="menu-card"
              className="luxury-card-shadow mt-16 scroll-mt-24 rounded-2xl border border-[#DFD5C5] bg-white p-6 sm:p-10 lg:p-12"
            >
              <div className="flex flex-col justify-between gap-6 border-b border-[#E2D8C9] pb-8 md:flex-row md:items-end">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-[#7A5C36] uppercase">
                    Treatment Menu
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl font-medium text-[#1C1815] sm:text-4xl">
                    Services &amp; Price List
                  </h3>
                </div>

                <div
                  className="flex flex-wrap items-center gap-1 rounded-xl border border-[#E2D8C9] bg-[#F4EEE4] p-1.5"
                  role="tablist"
                  aria-label="Filter services by category"
                >
                  {SERVICE_CATEGORIES.map((category) => {
                    const active = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCategory(category)}
                        className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#7A5C36] ${
                          active
                            ? 'bg-[#1B1714] text-[#FAF7F2] shadow-sm'
                            : 'text-[#5C534A] hover:bg-white/60 hover:text-[#1C1815]'
                        }`}
                      >
                        {category === 'All' ? 'All Services' : category}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="divide-y divide-[#EDE6DA]">
                {filteredServices.map((service) => (
                  <div
                    key={service.id}
                    className="group grid grid-cols-1 items-center gap-4 rounded-lg py-6 transition-colors hover:bg-[#FAF7F2] sm:grid-cols-[1fr_auto_auto] sm:gap-8 sm:px-4"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C534A]">
                        <span className="font-medium text-[#7A5C36]">
                          {service.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{service.duration}</span>
                        {service.note ? (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#1C1815]">
                              {service.note}
                            </span>
                          </>
                        ) : null}
                      </div>
                      <h4 className="mt-1 font-display text-2xl font-medium tracking-tight text-[#1C1815]">
                        {service.name}
                      </h4>
                      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#5C534A]">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-6 sm:contents">
                      <p className="font-display text-2xl font-semibold text-[#1C1815] tabular-nums sm:text-right">
                        {service.priceLabel}
                      </p>
                      <button
                        type="button"
                        onClick={() => openBooking(service.id)}
                        className="h-10 shrink-0 whitespace-nowrap rounded-lg border border-[#D4C7B4] bg-[#FAF7F2] px-5 text-xs font-medium text-[#1C1815] transition-all duration-200 hover:border-[#1B1714] hover:bg-[#1B1714] hover:text-[#FAF7F2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A5C36]"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#E2D8C9] pt-6 text-xs text-[#5C534A] sm:flex-row sm:items-center">
                <p>
                  Every appointment includes a personal consultation, warm
                  towel refresh, and complimentary herbal tea service.
                </p>
                <button
                  type="button"
                  onClick={() => openBooking(undefined, 'saved')}
                  className="shrink-0 whitespace-nowrap text-left font-medium text-[#7A5C36] underline underline-offset-4 transition-colors hover:text-[#1C1815] sm:text-right"
                >
                  View Saved Demo Bookings ({bookings.length})
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Deep Espresso Velvet Bridal Couture Band with Architectural Arch Motif */}
        <section
          id="bridal"
          className="relative overflow-hidden bg-[#1B1714] py-20 text-[#FAF7F2] lg:py-28"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-[#B89566]/8 blur-3xl"
          />
          <div className="relative mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
              {/* Signature Arched Bridal Portrait echoing hero salon mirrors */}
              <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-t-[260px] rounded-b-2xl border border-[#D8BE96]/35"
                />
                <div className="relative aspect-[3/4] overflow-hidden rounded-t-[250px] rounded-b-xl bg-[#26201C] shadow-2xl">
                  <ResilientImage
                    src={IMAGES.bridalPortrait}
                    alt="Editorial bridal portrait featuring luminous dewy makeup and jasmine hair detailing"
                    fallbackTitle="Heritage Bridal Artistry"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3 text-xs font-medium tracking-[0.16em] text-[#D8BE96] uppercase">
                  <span className="h-px w-8 bg-[#D8BE96]" aria-hidden="true" />
                  <span>Private Bridal Suite</span>
                </div>
                <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#FAF7F2] sm:text-5xl [text-wrap:balance]">
                  Bridal Couture &amp; Pre-Wedding Rituals
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-[#CFC5B8]">
                  Reserved exclusively for one bride per morning so your family,
                  photographer, and drape stylist work calmly in soft natural
                  daylight.
                </p>

                <div className="mt-10 divide-y divide-white/12 border-y border-white/12">
                  {BRIDAL_PACKAGES.map((pkg) => (
                    <div key={pkg.id} className="py-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-4">
                        <h3 className="font-display text-2xl font-medium text-[#FAF7F2] sm:text-3xl">
                          <span className="mr-2 text-[#D8BE96]">
                            {pkg.index}.
                          </span>
                          {pkg.title}
                        </h3>
                        <div className="flex items-baseline gap-3">
                          <span className="text-xs text-[#CFC5B8] tabular-nums">
                            {pkg.duration}
                          </span>
                          <span className="font-display text-2xl font-semibold text-[#D8BE96] tabular-nums">
                            {pkg.priceLabel}
                          </span>
                        </div>
                      </div>
                      <p className="mt-1 text-sm text-[#CFC5B8]">
                        {pkg.subtitle}
                      </p>
                      <ul className="mt-3 space-y-1.5 text-sm text-[#E5DDD2]">
                        {pkg.inclusions.map((line) => (
                          <li key={line} className="flex items-baseline gap-2.5">
                            <span aria-hidden="true" className="text-[#D8BE96]">
                              —
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        onClick={() => openBooking(pkg.id)}
                        className="mt-5 inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#D8BE96]/45 px-4 py-2 text-xs font-medium text-[#FAF7F2] transition-all duration-200 hover:border-[#D8BE96] hover:bg-[#D8BE96] hover:text-[#1B1714]"
                      >
                        Reserve Consultation
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Photo Gallery with Lightbox */}
        <GallerySection onBookService={(serviceId) => openBooking(serviceId)} />

        {/* Guest Impressions on crisp white with refined champagne quote styling */}
        <section id="reviews" className="bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="flex items-center justify-center gap-3 text-xs font-medium tracking-[0.14em] text-[#7A5C36] uppercase">
                <span className="h-px w-8 bg-[#B89566]" aria-hidden="true" />
                <span>Guest Impressions</span>
                <span className="h-px w-8 bg-[#B89566]" aria-hidden="true" />
              </div>
              <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#1C1815] sm:text-5xl [text-wrap:balance]">
                Returned to for calm craft
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {GUEST_REVIEWS.map((review) => (
                <figure
                  key={review.id}
                  className="luxury-card-shadow flex flex-col justify-between rounded-2xl border border-[#E2D8C9] bg-[#FAF7F2] p-7"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 text-[#B89566]"
                      aria-label="5 out of 5 stars"
                    >
                      {[0, 1, 2, 3, 4].map((starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p
                      aria-hidden="true"
                      className="mt-3 font-display text-5xl leading-none text-[#D8BE96]"
                    >
                      “
                    </p>
                    <blockquote className="-mt-3 text-base leading-relaxed text-[#1C1815]">
                      {review.quote}
                    </blockquote>
                  </div>
                  <figcaption className="mt-6 border-t border-[#E2D8C9] pt-4 text-sm">
                    <p className="font-semibold text-[#1C1815]">
                      {review.author}
                    </p>
                    <p className="mt-0.5 text-xs text-[#7A5C36]">
                      {review.service} · {review.visitDate}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Google Maps Platform Location Section */}
        <LocationMapSection onBookVisit={() => openBooking()} />

        {/* Pre-Footer Luxury Invitation Band */}
        <section className="relative overflow-hidden bg-[#1B1714] py-20 text-center text-[#FAF7F2]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-64 w-[640px] -translate-x-1/2 rounded-full bg-[#B89566]/10 blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl px-6">
            <div className="flex items-center justify-center gap-3 text-xs font-medium tracking-[0.18em] text-[#D8BE96] uppercase">
              <span className="h-px w-8 bg-[#D8BE96]" aria-hidden="true" />
              <span>Private Appointments</span>
              <span className="h-px w-8 bg-[#D8BE96]" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-tight sm:text-5xl [text-wrap:balance]">
              Reserve your quiet hour at Aura Luxe.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#CFC5B8]">
              Preview our live online booking experience—no personal number,
              OTP, or payment card required.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => openBooking()}
                className="h-12 whitespace-nowrap rounded-lg bg-[#D8BE96] px-8 text-sm font-semibold text-[#1B1714] transition-colors hover:bg-[#E7D2B0]"
              >
                Book Appointment
              </button>
              <button
                type="button"
                onClick={() => openBooking(undefined, 'saved')}
                className="h-12 whitespace-nowrap rounded-lg border border-white/25 px-6 text-sm font-medium text-[#FAF7F2] transition-colors hover:border-[#D8BE96] hover:text-[#D8BE96]"
              >
                View Demo Bookings ({bookings.length})
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Deep Espresso Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#15120F] py-12 text-[#CFC5B8]">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div>
              <a
                href="#top"
                className="font-display text-2xl font-semibold tracking-tight text-[#FAF7F2]"
              >
                Aura Luxe
              </a>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#A89E92]">
                {STUDIO_LOCATION.addressLine1}, {STUDIO_LOCATION.addressLine2}
              </p>
            </div>

            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <a
                href="#services"
                className="transition-colors hover:text-[#D8BE96]"
              >
                Services
              </a>
              <a
                href="#bridal"
                className="transition-colors hover:text-[#D8BE96]"
              >
                Bridal
              </a>
              <a
                href="#gallery"
                className="transition-colors hover:text-[#D8BE96]"
              >
                Gallery
              </a>
              <a
                href="#location"
                className="transition-colors hover:text-[#D8BE96]"
              >
                Location
              </a>
              <button
                type="button"
                onClick={() => openBooking(undefined, 'saved')}
                className="transition-colors hover:text-[#D8BE96]"
              >
                Demo Bookings ({bookings.length})
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#9C9286] sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} Aura Luxe Salon &amp; Spa. Showcase
              demo website — no personal phone numbers or live payments
              collected.
            </p>
            <p>
              Map powered by Google Maps ·{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-[#D8BE96]"
              >
                Terms
              </a>
            </p>
          </div>
        </div>
      </footer>

      <BookingModal
        isOpen={bookingModalOpen}
        initialServiceId={bookingInitialService}
        initialTab={bookingInitialTab}
        bookings={bookings}
        onClose={() => setBookingModalOpen(false)}
        onCreateBooking={handleCreateBooking}
        onDeleteBooking={handleDeleteBooking}
      />
    </div>
  );
}
