import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Grid } from '@/components/ui/Grid';
import { Button } from '@/components/ui/Button';
import { Realm } from '@/components/realm/Realm';
import { RealmMarker } from '@/components/realm/RealmMarker';
import { Hero } from '@/components/home/Hero';
import { ProjectRow } from '@/components/work/ProjectRow';
import { NowBuilding } from '@/components/work/NowBuilding';
import { HackathonTimeline } from '@/components/hackathons/HackathonTimeline';
import { ContactForm } from '@/components/contact/ContactForm';
import { CopyEmailButton } from '@/components/interactions/CopyEmailButton';
import { copyEmail } from '@/content/interactions';
import { profile } from '@/content/profile';
import { getProjectBySlug, isVisible, realmFor } from '@/content/projects';
import { skillGroups } from '@/content/skills';
import { homePage } from '@/content/home';
import { contact } from '@/content/contact';
import { getEpigraph } from '@/content/epigraphs';
import { getSiteUrl } from '@/lib/site-url';
import { Epigraph } from '@/components/ui/Epigraph';
import { TextLink } from '@/components/ui/TextLink';

export default function HomePage() {
  const selectedProjects = homePage.selectedWork.projectSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is NonNullable<typeof p> => p !== undefined && isVisible(p));

  const productProjects = selectedProjects.filter((p) => realmFor(p) === 'atreides');
  const clientProjects = selectedProjects.filter((p) => realmFor(p) === 'corrino');
  const homeEpigraph = getEpigraph('home-about');
  const socials = [
    { label: homePage.contact.socials.linkedin, href: profile.contact.linkedin },
    { label: homePage.contact.socials.github, href: profile.contact.github },
    { label: homePage.contact.socials.fiverr, href: profile.contact.fiverr },
    ...(profile.contact.x ? [{ label: homePage.contact.socials.x, href: profile.contact.x }] : []),
  ];
  const siteUrl = getSiteUrl();
  const allSkills = skillGroups.flatMap((g) => g.skills);
  const sameAs = [
    profile.contact.github,
    profile.contact.linkedin,
    profile.contact.fiverr,
    profile.contact.x,
  ].filter(Boolean);

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    alternateName: profile.alias,
    jobTitle: profile.title,
    url: siteUrl,
    sameAs,
    knowsAbout: allSkills,
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: profile.education.institution,
    },
  };

  return (
    <div className="flex flex-col w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      {/* 1. Hero Section (Arrakis) */}
      <Realm name="arrakis">
        <Hero />
      </Realm>

      {/* 2. Selected work: own products (Atreides) */}
      <Realm name="atreides" id="work" className="py-section">
        <Container>
          <div className="pb-4">
            <RealmMarker realm="atreides" className="mb-4" />
            <h2 className="t-h2 text-ink">{homePage.selectedWork.heading}</h2>
            <p className="t-body text-ink-2 mt-3">{homePage.selectedWork.lead}</p>
          </div>
          {productProjects.map((project, idx) => (
            <ProjectRow key={project.slug} project={project} index={idx} />
          ))}
        </Container>
      </Realm>

      {/* 2b. Selected work: client work (Corrino) */}
      {clientProjects.length > 0 && (
        <Realm name="corrino" className="py-section">
          <Container>
            <div className="pb-4">
              <RealmMarker realm="corrino" className="mb-4" />
              <h2 className="t-h2 text-ink">{homePage.selectedWork.clientHeading}</h2>
            </div>
            {clientProjects.map((project, idx) => (
              <ProjectRow key={project.slug} project={project} index={idx} />
            ))}
          </Container>
        </Realm>
      )}

      <Realm name="arrakis" className="py-12 border-y border-line">
        <Container className="flex justify-center">
          <Button href="/work" variant="ghost">
            {homePage.selectedWork.allLink}
          </Button>
        </Container>
      </Realm>

      {/* 2c. Currently building (Arrakis) */}
      <NowBuilding />

      {/* 3. Hackathons Section (Fremen Realm Band) */}
      <Realm name="fremen" id="hackathons" className="py-section border-b border-line">
        <Container>
          {/* Section Header */}
          <div className="pb-12">
            <RealmMarker realm="fremen" className="mb-4" />
            <h2 className="t-h2 text-ink">{homePage.hackathons.heading}</h2>
          </div>

          {/* Hackathon Timeline */}
          <div>
            <HackathonTimeline variant="compact" />
          </div>
        </Container>
      </Realm>

      {/* 4. About Teaser (Arrakis) */}
      <Realm name="arrakis" className="py-section border-b border-line">
        <Container>
          {homeEpigraph && (
            <Epigraph
              text={homeEpigraph.quote}
              attribution={homeEpigraph.attribution}
              className="max-w-2xl mb-20"
            />
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-square w-full max-w-md overflow-hidden rounded bg-surface">
                <Image
                  src={profile.portraitAbout.src}
                  alt={profile.portraitAbout.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover grayscale"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <h2 className="t-h2 text-ink mb-6">{homePage.aboutTeaser.heading}</h2>
              <p className="t-body text-ink mb-4">{profile.bio[0]}</p>
              <p className="t-meta mb-8">
                {profile.education.degree}, {profile.education.institution}, {profile.education.period}
              </p>
              <Button href="/about" variant="ghost">
                {homePage.aboutTeaser.cta}
              </Button>
            </div>
          </div>
        </Container>
      </Realm>

      {/* 5. Contact (Arrakis) */}
      <Realm name="arrakis" id="contact" className="py-section">
        <Container>
          <Grid className="gap-16 lg:gap-16 items-start">
            <div className="col-span-4 md:col-span-6">
              <h2 className="t-h2 text-ink mb-4">{homePage.contact.heading}</h2>
              <p className="t-body text-ink-2 mb-10">{profile.availability}</p>

              <a
                href={`mailto:${profile.contact.email}`}
                className="block text-accent font-semibold underline underline-offset-[6px] decoration-1 hover:decoration-2 break-all mb-8"
                style={{ fontSize: 'clamp(22px, 3vw, 40px)', lineHeight: 1.15 }}
              >
                {profile.contact.email}
              </a>

              <div className="flex flex-wrap gap-3 mb-10">
                <CopyEmailButton
                  email={profile.contact.email}
                  label={copyEmail.button}
                  done={copyEmail.done}
                  failed={copyEmail.failed}
                />
                <Button href={profile.contact.whatsapp} variant="ghost">
                  {homePage.contact.whatsapp}
                </Button>
              </div>

              <ul className="flex flex-wrap gap-x-8">
                {socials.map((s) => (
                  <li key={s.href}>
                    <TextLink href={s.href} className="t-small inline-flex items-center min-h-11">
                      {s.label}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-4 md:col-start-8 md:col-span-5">
              <h3 className="t-h3 text-ink mb-6">{contact.formHeading}</h3>
              <ContactForm {...contact} fallbackEmail={profile.contact.email} />
            </div>
          </Grid>
        </Container>
      </Realm>
    </div>
  );
}
