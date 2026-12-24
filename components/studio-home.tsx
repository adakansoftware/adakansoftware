import { getManagedProjects } from "@/lib/content"
import { ProjectListingCards } from "@/components/project-listing-cards"
import { withLocale, type Locale } from "@/lib/i18n"
import { CTASection } from "@/components/cta-section"
import { selectHomepageProjects } from "@/lib/public-projects"
import { Hero } from "@/components/editorial/hero"
import { ServicesIndex } from "@/components/editorial/services-index"
import { Showcase } from "@/components/editorial/showcase"
import { ArrowLink } from "@/components/editorial/links"

export async function StudioHome({ locale }: { locale: Locale }) {
  const projects = selectHomepageProjects(await getManagedProjects(locale))
  const tr = locale === "tr"
  return <>
    <Hero locale={locale} />
    {projects.length > 0 && <section id="projects" className="shell pb-20 pt-4 md:pb-28 lg:pb-32">
      <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-7 mb-12">
        <h2 className="type-section">{tr ? "Seçili projeler" : "Selected projects"}</h2>
        <ArrowLink href={withLocale("/projects", locale)}>{tr ? "Tüm projeler" : "All projects"}</ArrowLink>
      </div>
      <ProjectListingCards projects={projects} locale={locale} />
    </section>}
    <ServicesIndex locale={locale} />
    <Showcase locale={locale} />
    <CTASection locale={locale} />
  </>
}
