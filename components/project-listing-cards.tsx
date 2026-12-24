import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import type { Locale } from "@/lib/i18n"
import { getOptimizedProjectImage } from "@/lib/project-image-assets"
import { LiveStatusBadge } from "@/components/live-status-badge"

type Project = { title: string; href: string; liveUrl?: string; category: string; year: string; description: string; color: string; coverImage?: string }

export function ProjectListingCards({ projects, locale }: { projects: Project[]; locale: Locale }) {
  return (
    <div className="grid gap-16 md:gap-24">
      {projects.map((project) => (
        <ProjectListingCard key={project.title} project={project} locale={locale} />
      ))}
    </div>
  )
}

function ProjectListingCard({ project, locale }: { project: Project; locale: Locale }) {
  const isExternal = project.href.startsWith("http://") || project.href.startsWith("https://")

  return (
    <article
      id={project.href.includes("#") ? project.href.split("#")[1] : undefined}
      className="editorial-project group"
    >
      <div
        className="relative aspect-video overflow-hidden rounded-md transition-transform duration-500 group-hover:scale-[1.01]"
        style={{ background: `linear-gradient(135deg, ${project.color}30, transparent 55%, ${project.color}18)` }}
      >
        <div className="absolute top-3 right-3 z-10">
          {project.liveUrl || isExternal ? (
            <LiveStatusBadge locale={locale} />
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border/40 bg-background/60 px-2.5 py-1 text-[10px] font-medium text-muted-foreground backdrop-blur-md">
              {project.coverImage ? (locale === "tr" ? "Web tasarımı" : "Web design") : (locale === "tr" ? "Proje" : "Project")}
            </span>
          )}
        </div>
        {project.coverImage ? (
          <>
            <Image
              src={getOptimizedProjectImage(project.coverImage)}
              unoptimized={/^https:/i.test(project.coverImage) || getOptimizedProjectImage(project.coverImage) !== project.coverImage}
              alt={project.title}
              fill
              sizes="(min-width: 1440px) 980px, (min-width: 1024px) 74vw, 100vw"
              className="object-contain transition-transform duration-700 group-hover:scale-[1.015]"
            />
          </>
        ) : (
          <>
            <div className="absolute inset-0 grid-pattern opacity-25" />
            <div className="absolute inset-x-6 top-8 rounded-xl border border-white/10 bg-background/35 p-5 backdrop-blur-md">
              <div className="mb-5 flex gap-2">
                <span className="h-2 w-2 rounded-full bg-red-400/80" />
                <span className="h-2 w-2 rounded-full bg-amber-300/80" />
                <span className="h-2 w-2 rounded-full bg-emerald-300/80" />
              </div>
              <div className="space-y-3">
                <span className="block h-3 w-1/2 rounded-full bg-white/25" />
                <span className="block h-10 rounded-lg" style={{ backgroundColor: `${project.color}35` }} />
                <span className="block h-3 w-2/3 rounded-full bg-white/15" />
              </div>
            </div>
          </>
        )}
        <div
          className="absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100"
          style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
        />
      </div>
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-sm text-subtle mb-3">{project.category} · {project.year}</p>
          <h2 className="type-title">{project.title}</h2>
          <p className="mt-4 text-muted-foreground">{project.description}</p>
          <Link
            href={project.href}
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            {locale === "tr" ? "Proje incelemesini aç" : "Read the case study"}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          {isExternal ? (
            <Link
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="ml-5 mt-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {locale === "tr" ? "Canlı siteyi aç" : "Open live site"}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          ) : null}
        </div>

      </div>
    </article>
  )
}
