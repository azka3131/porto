import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PageMeta } from '@/components/layout/PageMeta'
import { Badge } from '@/components/ui/badge'
import { HeadingUnderline } from '@/components/effects/HeadingUnderline'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/effects/Reveal'
import { ExperienceTimeline } from '@/components/shared/ExperienceTimeline'
import { useLanguage } from '@/lib/i18n'
import { portfolioService } from '@/services/portfolioService'

export default function AboutPage() {
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)
  const profile = portfolioService.getProfile(locale)
  const skills = portfolioService.getSkills(locale)
  const experience = portfolioService.getExperience(locale)

  return (
    <>
      <PageMeta
        title={`${copy.about.metaTitle} — ${profile.name}`}
        description={`${copy.about.metaDescription} ${profile.name}.`}
      />

      <div className="container-portfolio py-14 md:py-20 space-y-20">
        {/* Intro / Short Profile */}
        <section aria-labelledby="about-heading" className="space-y-6">
          <Reveal variant="fadeUp">
            <div>
              <h1 id="about-heading" className="text-3xl font-bold sm:text-4xl">
                {copy.about.heading}
              </h1>
              <HeadingUnderline />
            </div>
          </Reveal>

          <Reveal variant="fadeUp" delay={0.08}>
            <div className="prose-measure space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.0625rem]">
              {profile.aboutSummary.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </section>

        {/* Strengths */}
        {profile.strengths.length > 0 && (
          <section
            aria-labelledby="strengths-heading"
            className="space-y-8 border-t border-[var(--border-default)] pt-14"
          >
            <Reveal variant="fadeUp">
              <div>
                <h2 id="strengths-heading" className="text-2xl font-bold sm:text-3xl">
                  {copy.about.strengthsHeading}
                </h2>
                <HeadingUnderline />
              </div>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
              {profile.strengths.map((item, idx) => (
                <StaggerItem key={item.title}>
                  <div className="border-l-2 border-[var(--border-default)] pl-5 space-y-1.5">
                    <span className="text-xs font-semibold text-[var(--accent)]">
                      0{idx + 1}
                    </span>
                    <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="prose-measure text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.detail}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </section>
        )}

        {/* Skills grouped by category */}
        {skills.groups.length > 0 && (
          <section
            aria-labelledby="skills-heading"
            className="space-y-8 border-t border-[var(--border-default)] pt-14"
          >
            <Reveal variant="fadeUp">
              <div>
                <h2 id="skills-heading" className="text-2xl font-bold sm:text-3xl">
                  {copy.about.skillsHeading}
                </h2>
                <HeadingUnderline />
              </div>
            </Reveal>

            <div className="divide-y divide-[var(--border-default)] border-y border-[var(--border-default)]">
              {skills.groups.map((group) => (
                <Reveal key={group.id} variant="fadeUp">
                  <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:items-center">
                    <h3 className="md:col-span-4 text-base font-semibold text-[var(--text-primary)]">
                      {group.category}
                    </h3>
                    <div className="md:col-span-8 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <Badge key={skill} variant="default" className="px-3 py-1.5 text-sm">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* Experience Timeline */}
        {experience.length > 0 && (
          <section
            aria-labelledby="experience-heading"
            className="space-y-10 border-t border-[var(--border-default)] pt-14"
          >
            <Reveal variant="fadeUp">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 id="experience-heading" className="text-2xl font-bold sm:text-3xl">
                    {copy.about.experienceHeading}
                  </h2>
                  <HeadingUnderline />
                </div>
                <Link to="/education" className="link-underline text-sm">
                  <span>{copy.about.educationLink}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <ExperienceTimeline items={experience} />
          </section>
        )}
      </div>
    </>
  )
}
