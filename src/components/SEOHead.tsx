import React, { useEffect } from 'react';
import { PageRoute } from '../types';
import { BAMUTAKUDDE_MEDIA, COMPANY_DETAILS } from '../data/companyData';

interface SEOHeadProps {
  activeRoute: PageRoute;
}

const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let meta = document.querySelector(`meta[${attr}="${key}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attr, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
};

export const SEOHead: React.FC<SEOHeadProps> = ({ activeRoute }) => {
  useEffect(() => {
    let title = 'GENIVERT SYSTEMS LTD | Engineering Intelligent Power Solutions - Uganda';
    let desc =
      'Genivert Systems Limited engineers intelligent power infrastructure and leads AD IMPERIUM SOLARIS across Uganda: commercial solar, hybrid inverter backup, and Solar Readiness Assessments.';
    let keywords =
      'Commercial solar Uganda, Solar readiness assessment Uganda, Hybrid inverter and backup power systems, Solar street and security lighting, Genivert Systems Ltd, AD IMPERIUM SOLARIS';
    let ogType = 'website';

    switch (activeRoute) {
      case 'home':
        title = 'GENIVERT SYSTEMS LTD | Intelligent Power & AD IMPERIUM SOLARIS - Uganda';
        desc =
          'Engineering Intelligent Power Solutions for a Reliable and Sustainable Future. Commercial solar Uganda, Solar Readiness Assessment, hybrid inverter backup, and critical power systems.';
        keywords =
          'Commercial solar Uganda, Solar readiness assessment Uganda, Hybrid inverter and backup power systems, Solar systems for schools in Uganda, Hotel solar power solutions, Petrol station solar systems, Industrial solar power and battery storage, Solar street and security lighting';
        break;
      case 'about':
        title = 'About GENIVERT SYSTEMS LTD | Institutional Power Infrastructure Engineering';
        desc =
          'Company profile, mission, ERA Class A licensing, and engineering capabilities behind Genivert Systems Ltd and the AD IMPERIUM SOLARIS solar energy programme.';
        break;
      case 'solutions':
        title = 'Engineering Solutions | Switchgear, Generators, UPS & Hybrid Solar Uganda';
        desc =
          'Turnkey electrical engineering, heavy generator ATS maintenance, online UPS, voltage stabilization, PFC capacitor banks, and hybrid inverter backup power systems in Uganda.';
        keywords =
          'Electrical engineering Uganda, Hybrid inverter and backup power systems, Generator ATS Uganda, Online UPS Kampala, Commercial solar Uganda';
        break;
      case 'solaris':
        title = 'AD IMPERIUM SOLARIS | Five Pillars & Solar Readiness Assessment Uganda';
        desc =
          'Flagship solar energy programme of Genivert Systems Limited across Village, Education, Hospitality, Petroleum, and Industrial sectors. Start with a Solar Readiness Assessment.';
        keywords =
          'AD IMPERIUM SOLARIS, Solar readiness assessment Uganda, Commercial solar Uganda, Solar systems for schools in Uganda, Hotel solar power solutions, Petrol station solar systems, Industrial solar power and battery storage, Solar street and security lighting';
        break;
      case 'industries':
        title = 'Industries Served | Schools, Hotels, Fuel Stations, Healthcare & Industry Uganda';
        desc =
          'Engineering power and solar solutions for villages, schools, hospitality lodges, petrol stations, banks, healthcare facilities, and industrial sites across East Africa.';
        keywords =
          'Solar systems for schools in Uganda, Hotel solar power solutions, Petrol station solar systems, Industrial solar power and battery storage';
        break;
      case 'projects':
        title = 'Completed Projects | Institutional Solar & Critical Power Case Studies';
        desc =
          'Explore completed microgrids, hospital medical UPS installations, community solar street lighting, and industrial power quality engineering projects across East Africa.';
        keywords =
          'Hospital engineering maintenance Uganda, institutional engineering services, preventive maintenance, Commercial solar Uganda, Medical UPS Kampala';
        break;
      case 'current-contracts':
        title = 'Current Contracts | Hospital & Institutional Engineering Maintenance - Genivert';
        desc =
          'Verified public registry of current and verification-pending hospital engineering maintenance, cold-chain servicing, and clinical HVAC contracts in Uganda.';
        keywords =
          'Hospital engineering maintenance Uganda, cold-chain equipment servicing, commercial HVAC maintenance, institutional engineering services, preventive maintenance';
        break;
      case 'institutional-experience':
        title = 'Selected Institutional Experience | Biomedical, Generator & HVAC Maintenance Uganda';
        desc =
          'Documented institutional engineering maintenance across national referral hospitals and specialist clinical centers covering biomedical theatre, laboratory, HVAC, cold-chain, generator, and laundry systems.';
        keywords =
          'Hospital engineering maintenance Uganda, biomedical equipment maintenance, generator servicing Uganda, commercial HVAC maintenance, cold-chain equipment servicing, preventive maintenance';
        break;
      case 'engineering-capabilities':
        title = 'Engineering Capabilities | Hospital, Biomedical, HVAC, Cold-Chain & Generator Maintenance';
        desc =
          'Institutional engineering services in Uganda covering biomedical equipment maintenance, commercial HVAC, cold-chain equipment servicing, generator servicing, and preventive maintenance.';
        keywords =
          'Hospital engineering maintenance Uganda, biomedical equipment maintenance, generator servicing Uganda, commercial HVAC maintenance, cold-chain equipment servicing, institutional engineering services, preventive maintenance';
        break;
      case 'project-detail':
        title = 'Project Dossier | Genivert Systems Limited Institutional Engineering';
        desc =
          'Detailed scope of engineering services, maintenance methodology, verified status, and technical capabilities delivered by Genivert Systems Limited.';
        keywords =
          'Hospital engineering maintenance Uganda, biomedical equipment maintenance, institutional engineering services, preventive maintenance';
        break;
      case 'projects-admin':
        title = 'Contract Administration & Protected Register | Genivert Systems Limited';
        desc = 'Authorised Genivert Systems Limited project content management workspace.';
        break;
      case 'bamutakudde':
        title = 'Bamutakudde Solar Street Lighting Project | Genivert Systems';
        desc =
          'Genivert Systems and Bamutakudde Model Village celebrate 12 solar street lights commissioned, advancing a 50-light community vision through AD IMPERIUM SOLARIS.';
        keywords =
          'Bamutakudde solar lighting, Uganda solar street lights, AD IMPERIUM SOLARIS, Genivert Systems, community solar Uganda, solar community development, Bamutakudde Model Village, solar street lighting projects Uganda';
        ogType = 'article';
        break;
      case 'hsqe':
        title = 'HSQE Excellence | Zero Harm & High-Voltage Electrical Safety Policy';
        desc =
          'Health, safety, quality, and environmental protocols compliant with ERA guidelines and ISO 9001 / ISO 45001 engineering standards.';
        break;
      case 'resources':
        title = 'Resources & Downloads | Corporate Profile & Solar Feasibility Guide';
        desc =
          'Download official Genivert Systems company profiles, solar brochures, energy assessment guides, and technical whitepapers.';
        break;
      case 'contact':
        title = 'Contact Genivert Systems Ltd | Kampala, Uganda Engineering Desk';
        desc =
          'Contact Genivert Systems Ltd in Kampala, Uganda via email genivertsystems@gmail.com or phone for site audits and quotation requests.';
        break;
    }

    document.title = title;
    upsertMeta('name', 'robots', activeRoute === 'projects-admin' ? 'noindex, nofollow' : 'index, follow');

    const canonicalBaseUrl = COMPANY_DETAILS.websiteUrl;
    const normalizedPath =
      window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/+$/, '');
    const currentUrl = `${canonicalBaseUrl}${normalizedPath}`;

    // Standard Meta
    upsertMeta('name', 'description', desc);
    upsertMeta('name', 'keywords', keywords);

    // OpenGraph Tags
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', desc);
    upsertMeta('property', 'og:site_name', 'Genivert Systems Limited');
    upsertMeta('property', 'og:url', currentUrl);
    upsertMeta('property', 'og:image', `${canonicalBaseUrl}/favicon.ico`);

    // Twitter / X Card Tags
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', desc);

    // Canonical Link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    // Organization Structured Data (JSON-LD) tied to genivertsystems.com
    const existingOrgLd = document.getElementById('genivert-organization-jsonld');
    const orgLdScript = existingOrgLd || document.createElement('script');
    orgLdScript.id = 'genivert-organization-jsonld';
    orgLdScript.setAttribute('type', 'application/ld+json');
    orgLdScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Genivert Systems Limited',
      alternateName: 'GENIVERT SYSTEMS LTD',
      url: canonicalBaseUrl,
      logo: `${canonicalBaseUrl}/favicon.ico`,
      email: COMPANY_DETAILS.email,
      telephone: COMPANY_DETAILS.phonePrimary,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Plot 679 Block 1-4 Mengo Hill',
        addressLocality: 'Kampala',
        addressCountry: 'UG'
      },
      sameAs: [
        COMPANY_DETAILS.socials.linkedin,
        COMPANY_DETAILS.socials.youtube,
        COMPANY_DETAILS.socials.x
      ],
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: COMPANY_DETAILS.phonePrimary,
          email: COMPANY_DETAILS.email,
          contactType: 'customer support',
          areaServed: 'UG'
        },
        {
          '@type': 'ContactPoint',
          telephone: COMPANY_DETAILS.solarPhone,
          email: COMPANY_DETAILS.solarEmail,
          contactType: 'AD IMPERIUM SOLARIS inquiries',
          areaServed: 'UG'
        }
      ]
    });
    if (!existingOrgLd) {
      document.head.appendChild(orgLdScript);
    }

    // NewsArticle Structured Data (JSON-LD) for Bamutakudde Project Story
    const existingLd = document.getElementById('genivert-newsarticle-jsonld');
    if (activeRoute === 'bamutakudde') {
      const ldScript = existingLd || document.createElement('script');
      ldScript.id = 'genivert-newsarticle-jsonld';
      ldScript.setAttribute('type', 'application/ld+json');

      const absoluteHeroImage = BAMUTAKUDDE_MEDIA.nightHero.startsWith('http')
        ? BAMUTAKUDDE_MEDIA.nightHero
        : `${canonicalBaseUrl}${BAMUTAKUDDE_MEDIA.nightHero.startsWith('/') ? '' : '/'}${BAMUTAKUDDE_MEDIA.nightHero}`;

      const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'NewsArticle',
        headline: 'BAMUTAKUDDE AT NIGHT: LIGHTING A VILLAGE OF HOPE',
        alternativeHeadline: 'Bamutakudde Solar Street Lighting Project | Genivert Systems',
        description: desc,
        datePublished: '2026-11-08',
        dateModified: '2026-11-08',
        image: [absoluteHeroImage],
        author: {
          '@type': 'Organization',
          name: 'Genivert Systems Limited',
          url: canonicalBaseUrl
        },
        publisher: {
          '@type': 'Organization',
          name: 'Genivert Systems Limited',
          url: canonicalBaseUrl
        },
        about: {
          '@type': 'Thing',
          name: 'AD IMPERIUM SOLARIS Community Solar Street Lighting Initiative — Bamutakudde Model Village'
        },
        keywords: keywords,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': currentUrl
        }
      };

      ldScript.textContent = JSON.stringify(structuredData);
      if (!existingLd) {
        document.head.appendChild(ldScript);
      }
    } else if (existingLd) {
      existingLd.remove();
    }
  }, [activeRoute]);

  return null;
};
