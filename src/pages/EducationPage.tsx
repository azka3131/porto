import { PageMeta } from '@/components/layout/PageMeta'
import { HeadingUnderline } from '@/components/effects/HeadingUnderline'
import { Reveal } from '@/components/effects/Reveal'
import { CertificateList } from '@/components/shared/CertificateList'
import { EmptyState } from '@/components/shared/EmptyState'
import { useLanguage } from '@/lib/i18n'
import { portfolioService } from '@/services/portfolioService'

export default function EducationPage() {
  const { locale } = useLanguage()
  const copy = portfolioService.getUiCopy(locale)
  const profile = portfolioService.getProfile(locale)
  const education = portfolioService.getEducation(locale)
  const certificates = portfolioService.getCertificates(locale)

  return (
    <>
      <PageMeta
        title={`${copy.education.metaTitle} — ${profile.name}`}
        description={`${copy.education.metaDescription} ${profile.name}.`}
      />

      <div className="container-portfolio py-14 md:py-20 space-y-20">
        {/* Education Section */}
        <section aria-labelledby="education-heading" className="space-y-8">
          <Reveal variant="fadeUp">
            <div>
              <h1 id="education-heading" className="text-3xl font-bold sm:text-4xl">
                {copy.education.educationHeading}
              </h1>
              <HeadingUnderline />
            </div>
          </Reveal>

          {education.length === 0 ? (
            <EmptyState
              title={copy.education.emptyEducationTitle}
              description={copy.education.emptyEducationDescription}
            />
          ) : (
            <div className="divide-y divide-[var(--border-default)] border-y border-[var(--border-default)]">
              {education.map((item) => (
                <Reveal key={item.id} variant="fadeUp">
                  <div className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline">
                    <div className="md:col-span-3">
                      <span className="text-sm font-semibold text-[var(--accent)]">
                        {item.period}
                      </span>
                    </div>
                    <div className="md:col-span-9 space-y-1.5">
                      <h2 className="text-xl font-semibold text-[var(--text-primary)]">
                        {item.degree}
                      </h2>
                      <p className="text-base text-[var(--text-secondary)]">
                        {item.institution}
                      </p>
                      {item.gpa && (
                        <p className="text-sm font-medium text-[var(--text-primary)]">
                          {copy.education.gpaLabel}:{' '}
                          <span className="text-[var(--accent)]">{item.gpa}</span>
                        </p>
                      )}
                      {item.notes && (
                        <p className="prose-measure pt-1 text-sm text-[var(--text-secondary)]">
                          {item.notes}
                        </p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </section>

        {/* Certificates Section */}
        <section aria-labelledby="certificates-heading" className="space-y-8">
          <Reveal variant="fadeUp">
            <div className="space-y-2">
              <div>
                <h2 id="certificates-heading" className="text-2xl font-bold sm:text-3xl">
                  {copy.education.certificatesHeading}
                </h2>
                <HeadingUnderline />
              </div>
              <p className="prose-measure text-sm text-[var(--text-secondary)]">
                {copy.education.certificatesIntro}
              </p>
            </div>
          </Reveal>

          {certificates.length === 0 ? (
            <EmptyState
              title={copy.education.emptyCertTitle}
              description={copy.education.emptyCertDescription}
            />
          ) : (
            <CertificateList items={certificates} />
          )}
        </section>
      </div>
    </>
  )
}
