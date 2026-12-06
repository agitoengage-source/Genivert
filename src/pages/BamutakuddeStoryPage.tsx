import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Sun,
  MapPin,
  Calendar,
  Users,
  Lightbulb
} from 'lucide-react';
import { PageRoute } from '../types';
import { BAMUTAKUDDE_MEDIA, COMPANY_DETAILS } from '../data/companyData';

interface BamutakuddeStoryPageProps {
  onNavigate: (route: PageRoute) => void;
  onPartnerWithUs: () => void;
}

declare global {
  interface Window {
    twttr?: {
      widgets?: {
        load: (element?: HTMLElement | null) => void;
      };
    };
  }
}

const X_POST_URL = 'https://x.com/SolomonSerwanjj/status/2119498531962535953';
const X_WIDGETS_SCRIPT_SRC = 'https://platform.x.com/widgets.js';

export const BamutakuddeStoryPage: React.FC<BamutakuddeStoryPageProps> = ({
  onNavigate,
  onPartnerWithUs
}) => {
  const xEmbedContainerRef = useRef<HTMLDivElement | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [embedStatus, setEmbedStatus] = useState<'loading' | 'rendered' | 'fallback'>('loading');

  const markImageFailed = (src: string) => {
    setFailedImages((prev) => ({ ...prev, [src]: true }));
  };

  useEffect(() => {
    let isMounted = true;
    let checkTimer: number | undefined;

    const loadWidget = () => {
      if (!isMounted || !xEmbedContainerRef.current) return;
      if (window.twttr?.widgets?.load) {
        window.twttr.widgets.load(xEmbedContainerRef.current);
      }

      checkTimer = window.setTimeout(() => {
        if (!isMounted || !xEmbedContainerRef.current) return;
        const hasIframe = Boolean(xEmbedContainerRef.current.querySelector('iframe'));
        setEmbedStatus(hasIframe ? 'rendered' : 'fallback');
      }, 2800);
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${X_WIDGETS_SCRIPT_SRC}"]`
    );

    if (window.twttr?.widgets?.load) {
      loadWidget();
    } else if (existingScript) {
      existingScript.addEventListener('load', loadWidget, { once: true });
      checkTimer = window.setTimeout(() => {
        if (window.twttr?.widgets?.load) {
          loadWidget();
        } else if (isMounted) {
          setEmbedStatus('fallback');
        }
      }, 2800);
    } else {
      const script = document.createElement('script');
      script.src = X_WIDGETS_SCRIPT_SRC;
      script.async = true;
      script.charset = 'utf-8';
      script.onload = loadWidget;
      script.onerror = () => {
        if (isMounted) setEmbedStatus('fallback');
      };
      document.body.appendChild(script);
    }

    return () => {
      isMounted = false;
      if (checkTimer) window.clearTimeout(checkTimer);
      if (existingScript) {
        existingScript.removeEventListener('load', loadWidget);
      }
    };
  }, []);

  const installedCount = 12;
  const targetCount = 50;
  const remainingCount = 38;
  const completionPercent = 24;

  const secondaryGalleryPhotos = BAMUTAKUDDE_MEDIA.gallery.slice(1);

  return (
    <article className="bg-white text-[#171A1D] pb-16">
      {/* CORPORATE NEWS FEATURE HERO */}
      <header className="relative bg-[#171A1D] text-white pt-10 pb-14 sm:pt-14 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-[#2B3035] overflow-hidden bg-engineering-grid-dark">
        {/* Subtle Solar Gold/Orange Ambient Glow */}
        <div className="absolute -top-24 right-0 w-96 h-96 bg-[#F57C00]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#D9A441]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto relative z-10 space-y-8">
          {/* Breadcrumb: AD IMPERIUM SOLARIS -> PROJECTS -> BAMUTAKUDDE AT NIGHT */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider uppercase text-slate-400">
            <button
              type="button"
              onClick={() => onNavigate('solaris')}
              className="text-[#F57C00] hover:text-[#D9A441] transition-colors cursor-pointer whitespace-nowrap"
            >
              AD IMPERIUM SOLARIS
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onNavigate('projects')}
              className="text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              PROJECTS
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" aria-hidden="true" />
            <span className="text-white font-bold whitespace-nowrap" aria-current="page">
              BAMUTAKUDDE AT NIGHT
            </span>
          </nav>

          {/* Balanced 2-Column Editorial Hero honoring Portrait Project Photography */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              {/* Unboxed Editorial Metadata Kicker */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold tracking-widest uppercase text-[#D9A441]">
                <span>COMMUNITY SOLAR / PROJECT IMPACT</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-slate-300">November 8, 2026</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-slate-300">Bamutakudde Model Village</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]">
                BAMUTAKUDDE AT NIGHT: LIGHTING A VILLAGE OF HOPE
              </h1>

              <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-2xl font-normal">
                The first 12 solar street lights are shining in Bamutakudde Model Village. A community vision is taking shape, with 38 more lights needed to achieve the target of 50.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onPartnerWithUs}
                  className="btn-solar text-xs uppercase tracking-wider py-3 px-6 cursor-pointer"
                >
                  <span>PARTNER WITH US</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#bamutakudde-gallery"
                  className="px-5 py-3 rounded-[6px] border border-slate-600 text-slate-200 hover:border-[#F57C00] hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  View Field Photos
                </a>
              </div>
            </div>

            {/* Right Column: Real Bamutakudde Project Hero Photograph */}
            <figure className="lg:col-span-5 space-y-2.5">
              <div className="relative aspect-[3/4] max-h-[520px] w-full mx-auto rounded-[10px] overflow-hidden border border-[#2B3035] bg-[#2B3035] shadow-2xl">
                {!failedImages[BAMUTAKUDDE_MEDIA.nightHero] ? (
                  <img
                    src={BAMUTAKUDDE_MEDIA.nightHero}
                    alt="Solar street lights illuminating Bamutakudde Model Village street at night"
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(BAMUTAKUDDE_MEDIA.nightHero)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#171A1D] via-[#2B3035] to-[#171A1D]">
                    <Lightbulb className="w-12 h-12 text-[#F57C00] mb-3" />
                    <p className="text-sm font-bold text-white">Bamutakudde at Night — Community Solar Street Lighting</p>
                    <p className="text-xs text-slate-400 mt-1">12 Solar Street Lights Commissioned · Bamutakudde Model Village</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#171A1D]/50 via-transparent to-transparent pointer-events-none" />
              </div>
              <figcaption className="text-xs text-slate-400 leading-relaxed">
                <span className="font-semibold text-[#D9A441] uppercase tracking-wider mr-2">Fig. 1</span>
                Solar street lights illuminating Bamutakudde Model Village at night following the commissioning of the first 12 units.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Genivert Signature Line */}
        <div className="absolute bottom-0 left-0 right-0 genivert-signature-line" />
      </header>

      {/* PROJECT STATISTICS & PROGRESS INDICATOR BAND */}
      <section aria-labelledby="project-stats-heading" className="bg-[#F3F5F6] border-b border-[#E5E7E9] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#F57C00] block mb-1">
                Project Milestone Tracker
              </span>
              <h2 id="project-stats-heading" className="text-xl sm:text-2xl font-bold text-[#171A1D]">
                Bamutakudde Community Solar Coverage
              </h2>
            </div>
            <span className="text-xs font-semibold text-[#4B535A] tabular-nums">
              12/50 completed (24%)
            </span>
          </div>

          {/* 3 Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-white p-6 rounded-[10px] border border-[#E5E7E9] space-y-1.5">
              <div className="text-4xl font-bold text-[#F57C00] tracking-tight tabular-nums">
                {installedCount}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#171A1D]">
                SOLAR LIGHTS INSTALLED
              </div>
              <p className="text-xs text-[#4B535A]">
                Operational and illuminating village streets
              </p>
            </div>

            <div className="bg-white p-6 rounded-[10px] border border-[#E5E7E9] space-y-1.5">
              <div className="text-4xl font-bold text-[#C8102E] tracking-tight tabular-nums">
                {remainingCount}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#171A1D]">
                LIGHTS REMAINING
              </div>
              <p className="text-xs text-[#4B535A]">
                Needed to reach full village coverage
              </p>
            </div>

            <div className="bg-white p-6 rounded-[10px] border border-[#E5E7E9] space-y-1.5">
              <div className="text-4xl font-bold text-[#171A1D] tracking-tight tabular-nums">
                {targetCount}
              </div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#171A1D]">
                COMMUNITY TARGET
              </div>
              <p className="text-xs text-[#4B535A]">
                Full envisioned street-lighting coverage
              </p>
            </div>
          </div>

          {/* Progress Bar Indicator */}
          <div className="bg-white p-5 rounded-[10px] border border-[#E5E7E9] space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
              <span className="text-[#171A1D] uppercase tracking-wider">
                Community Lighting Progress
              </span>
              <span className="text-[#F57C00] tabular-nums">
                12/50 completed ({completionPercent}%)
              </span>
            </div>
            <div
              className="w-full h-3 bg-[#F3F5F6] rounded-[4px] overflow-hidden border border-[#E5E7E9]"
              role="progressbar"
              aria-valuenow={installedCount}
              aria-valuemin={0}
              aria-valuemax={targetCount}
              aria-label="Bamutakudde solar street lighting completion progress: 12 of 50 lights installed (24%)"
            >
              <div
                className="h-full bg-gradient-to-r from-[#C8102E] via-[#F57C00] to-[#D9A441] rounded-[3px]"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-[#4B535A] font-medium tabular-nums">
              <span>Phase 1: 12 lights shining</span>
              <span>Target: 50 lights</span>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL ARTICLE BODY & METADATA RAIL */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Main Reading Column (65-75ch optimal measure) */}
          <div className="lg:col-span-8 space-y-6 text-[#171A1D] text-base sm:text-[17px] leading-[1.7] max-w-prose">
            <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.85] first-letter:text-[#C8102E] text-[#171A1D]">
              Bamutakudde Model Village has taken an important step towards a brighter and more connected community. The first 12 solar street lights have been switched on, bringing practical solar lighting to village streets and marking the beginning of a larger community ambition.
            </p>

            <p className="text-[#2B3035]">
              The initiative reflects the commendable leadership of Chairman Solomon Serwanjja and the village leadership team, whose determination to mobilise partnerships and translate community aspirations into practical action deserves recognition.
            </p>

            <p className="text-[#2B3035]">
              The project aims to install 50 solar street lights across the village. Twelve lights are now operational, leaving 38 lights to complete the envisioned coverage.
            </p>

            {/* Real Bamutakudde Project Feature Photograph */}
            <figure className="py-4 space-y-2.5">
              <div className="relative aspect-[3/4] max-w-md mx-auto sm:mx-0 rounded-[10px] overflow-hidden border border-[#E5E7E9] bg-[#171A1D]">
                {!failedImages[BAMUTAKUDDE_MEDIA.nightPerimeter] ? (
                  <img
                    src={BAMUTAKUDDE_MEDIA.nightPerimeter}
                    alt="Bright solar illumination along residential compounds and roadway in Bamutakudde Model Village at night"
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(BAMUTAKUDDE_MEDIA.nightPerimeter)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#2B3035] text-white">
                    <Sun className="w-10 h-10 text-[#F57C00] mb-2" />
                    <p className="text-sm font-bold">AD IMPERIUM SOLARIS — Bamutakudde Model Village</p>
                  </div>
                )}
              </div>
              <figcaption className="text-xs text-[#4B535A] leading-relaxed">
                <span className="font-semibold text-[#171A1D] uppercase tracking-wider mr-2">Fig. 2</span>
                Illuminated community roadway and residential perimeter in Bamutakudde Model Village following the switch-on of the first 12 solar street lights.
              </figcaption>
            </figure>

            <p className="text-[#2B3035]">
              Genivert Systems Limited is proud to be associated with this community vision through <strong className="font-semibold text-[#171A1D]">AD IMPERIUM SOLARIS</strong>, its solar initiative focused on promoting intelligent solar energy solutions and contributing to sustainable development.
            </p>

            <p className="text-[#2B3035]">
              This partnership demonstrates that renewable energy is not only about technology. It is also about safer streets, improved community spaces, opportunities for local activity and communities working together towards a shared future.
            </p>

            <p className="text-[#2B3035]">
              Bamutakudde is more than a lighting project. It represents initiative, partnership, hope and the power of local leadership.
            </p>

            {/* Editorial Closing Pull Statement (Hairline Top & Bottom Dividers) */}
            <div className="my-8 py-6 border-y border-[#E5E7E9] space-y-2">
              <p className="text-lg sm:text-xl font-bold text-[#171A1D] leading-snug">
                A community had a vision. Leadership took action. A partnership brought the first lights. And the journey continues.
              </p>
              <p className="text-xs font-bold uppercase tracking-widest text-[#F57C00]">
                AD IMPERIUM SOLARIS — A GENIVERT SYSTEMS INITIATIVE.
              </p>
            </div>
          </div>

          {/* Right Editorial Context Rail */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#F3F5F6] p-6 rounded-[10px] border border-[#E5E7E9] space-y-5">
              <div className="space-y-1 border-b border-[#E5E7E9] pb-4">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#C8102E]">
                  Project Brief
                </span>
                <h2 className="text-base font-bold text-[#171A1D]">
                  Initiative Overview
                </h2>
              </div>

              <dl className="space-y-4 text-xs">
                <div className="space-y-1 pb-3 border-b border-[#E5E7E9]">
                  <dt className="text-[#4B535A] uppercase tracking-wider font-semibold">Solar Initiative</dt>
                  <dd className="font-bold text-[#171A1D] flex items-center gap-1.5">
                    <Sun className="w-3.5 h-3.5 text-[#F57C00] shrink-0" />
                    <span>AD IMPERIUM SOLARIS</span>
                  </dd>
                </div>

                <div className="space-y-1 pb-3 border-b border-[#E5E7E9]">
                  <dt className="text-[#4B535A] uppercase tracking-wider font-semibold">Community</dt>
                  <dd className="font-bold text-[#171A1D] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C8102E] shrink-0" />
                    <span>Bamutakudde Model Village</span>
                  </dd>
                </div>

                <div className="space-y-1 pb-3 border-b border-[#E5E7E9]">
                  <dt className="text-[#4B535A] uppercase tracking-wider font-semibold">Community Leadership</dt>
                  <dd className="font-bold text-[#171A1D] flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#D9A441] shrink-0" />
                    <span>Chairman Solomon Serwanjja &amp; Village Leadership Team</span>
                  </dd>
                </div>

                <div className="space-y-1 pb-3 border-b border-[#E5E7E9]">
                  <dt className="text-[#4B535A] uppercase tracking-wider font-semibold">Engineering Partner</dt>
                  <dd className="font-bold text-[#171A1D]">Genivert Systems Limited</dd>
                </div>

                <div className="space-y-1">
                  <dt className="text-[#4B535A] uppercase tracking-wider font-semibold">Milestone Reported</dt>
                  <dd className="font-bold text-[#171A1D] flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#4B535A] shrink-0" />
                    <span>November 8, 2026</span>
                  </dd>
                </div>
              </dl>

              <div className="pt-2 space-y-2.5">
                <button
                  type="button"
                  onClick={onPartnerWithUs}
                  className="w-full btn-solar text-xs uppercase tracking-wider py-3 cursor-pointer"
                >
                  <span>PARTNER WITH US</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('solaris')}
                  className="w-full btn-secondary text-xs uppercase tracking-wider py-2.5 cursor-pointer"
                >
                  <span>Explore AD IMPERIUM SOLARIS</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* REAL BAMUTAKUDDE PROJECT PHOTOGRAPHY GALLERY */}
      <section id="bamutakudde-gallery" aria-labelledby="gallery-heading" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="space-y-6 border-t border-[#E5E7E9] pt-10">
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F57C00] block">
              On-Site Field Photography
            </span>
            <h2 id="gallery-heading" className="text-xl sm:text-2xl font-bold text-[#171A1D]">
              Bamutakudde Village After Dark
            </h2>
            <p className="text-xs sm:text-sm text-[#4B535A]">
              Evening views along the newly illuminated village streets following the commissioning of the first 12 solar lights.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {secondaryGalleryPhotos.map((photo, index) => (
              <figure key={photo.src} className="space-y-2.5">
                <div className="relative aspect-[3/4] w-full rounded-[10px] overflow-hidden border border-[#E5E7E9] bg-[#171A1D]">
                  {!failedImages[photo.src] ? (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(photo.src)}
                      className="w-full h-full object-cover transition-transform duration-350 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#2B3035] text-white">
                      <Lightbulb className="w-8 h-8 text-[#F57C00] mb-2" />
                      <p className="text-xs font-semibold">Bamutakudde Solar Street Lighting</p>
                    </div>
                  )}
                </div>
                <figcaption className="text-xs text-[#4B535A] leading-relaxed">
                  <span className="font-semibold text-[#171A1D] uppercase tracking-wider mr-1.5">
                    Fig. {index + 3}
                  </span>
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* EMBEDDED X POST (After article narrative and before CTA) */}
      <section aria-labelledby="community-announcement-heading" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-[#F3F5F6] rounded-[10px] border border-[#E5E7E9] p-6 sm:p-10 space-y-6">
          <div className="max-w-2xl space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F57C00] block">
              Community Leadership Update
            </span>
            <h2 id="community-announcement-heading" className="text-xl sm:text-2xl font-bold text-[#171A1D]">
              From Chairman Solomon Serwanjja on X
            </h2>
            <p className="text-xs sm:text-sm text-[#4B535A]">
              Original community update celebrating the switching on of the first 12 solar street lights in Bamutakudde Model Village.
            </p>
          </div>

          {/* Original X Embed Container */}
          <div className="flex flex-col items-center">
            <div ref={xEmbedContainerRef} className="w-full max-w-[550px]">
              <blockquote className="twitter-tweet bg-white p-6 rounded-[10px] border border-[#E5E7E9] text-sm text-[#171A1D] space-y-4 shadow-sm">
                <p lang="en" dir="ltr" className="whitespace-pre-line leading-relaxed text-[#171A1D]">
                  {`BAMUTAKUDDE AT NIGHT!

Look at our village tonight! The first 12 solar lights are ON!

From darkness to light — streets are bright, families are safe, businesses are open.

Thank you Genevat Solutions (Rubaga) for this partnership.

12 done. 38 more to go for full coverage!

#BamutakuddeModelVillage #LetThereBeLight`}
                </p>
                <footer className="pt-3 border-t border-[#E5E7E9] text-xs text-[#4B535A] flex flex-wrap items-center justify-between gap-2">
                  <span>&mdash; Solomon Serwanjja (@SolomonSerwanjj)</span>
                  <a
                    href={X_POST_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C8102E] hover:underline font-semibold"
                  >
                    November 8, 2026
                  </a>
                </footer>
              </blockquote>
            </div>

            {/* Graceful Fallback / Direct Attribution Link */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
              {embedStatus === 'loading' && (
                <span className="text-[#4B535A]">Loading post from X…</span>
              )}
              <a
                href={X_POST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#171A1D] hover:text-[#C8102E] underline underline-offset-4 transition-colors"
              >
                <span>View the original post on X</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION SECTION */}
      <section aria-labelledby="bamutakudde-cta-heading" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="relative bg-[#171A1D] text-white rounded-[10px] p-8 sm:p-12 border border-[#2B3035] shadow-xl overflow-hidden">
          <div className="absolute top-0 left-0 right-0 genivert-signature-line-thick" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-[#F57C00]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D9A441]">
              <Sun className="w-4 h-4 text-[#F57C00]" aria-hidden="true" />
              <span>38 lights remain.</span>
            </div>

            <h2 id="bamutakudde-cta-heading" className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              JOIN US IN LIGHTING BAMUTAKUDDE
            </h2>

            <p className="text-base sm:text-lg text-[#F57C00] font-semibold">
              The vision is 50 lights. Twelve are shining. Help us take the next step.
            </p>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
              We invite organisations, businesses, development partners, philanthropists and well-wishers to partner with the village leadership and Genivert Systems Limited in advancing the vision of illuminating Bamutakudde.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onPartnerWithUs}
                className="btn-solar text-xs sm:text-sm uppercase tracking-wider py-3.5 px-7 cursor-pointer"
              >
                <span>PARTNER WITH US</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="btn-dark-bg text-xs sm:text-sm uppercase tracking-wider py-3.5 px-6 cursor-pointer"
              >
                <span>Back to Projects</span>
              </button>
            </div>

            <p className="text-xs text-slate-400 pt-2">
              AD IMPERIUM SOLARIS programme inquiries are routed to{' '}
              <a
                href={`mailto:${COMPANY_DETAILS.solarEmail}?cc=${COMPANY_DETAILS.email}&subject=${encodeURIComponent(
                  'Bamutakudde Solar Street Lighting Partnership — AD IMPERIUM SOLARIS'
                )}`}
                className="text-[#D9A441] hover:text-[#F57C00] font-mono underline underline-offset-2"
              >
                {COMPANY_DETAILS.solarEmail}
              </a>
              {' '}or WhatsApp{' '}
              <a
                href={`https://wa.me/${COMPANY_DETAILS.solarWhatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 hover:text-[#F57C00] font-mono underline underline-offset-2"
              >
                {COMPANY_DETAILS.solarPhone}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </article>
  );
};
