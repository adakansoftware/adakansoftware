import { getBlogPosts, type BlogPost } from "./blog-posts.ts"
import { getCaseStudyPaths, type CaseStudyKey } from "./case-studies.ts"
import { withLocale, type Locale } from "./i18n.ts"

// Only projects discussed in the guide, not every project in the same sector.
const guideByProject: Partial<Record<CaseStudyKey, BlogPost["key"]>> = {
  "inci-kuyumculuk": "jewelry-guide",
  "z-grup-insaat": "excavation-guide",
  "salihogullari-hafriyat": "excavation-guide",
}

const packages = [
  ["/logo", "/pricing/logo"],
  ["/services/web-development", "/pricing/web"],
]

export function schemaRelations(locale: Locale, origin: string) {
  const ref = (path: string, fragment: "article" | "project" | "service") => ({
    "@id": new URL(withLocale(path, locale) + "#" + fragment, origin).href,
  })
  const article = (post: BlogPost) => ref(`/blog/${post.slug}`, "article")
  const project = (study: ReturnType<typeof getCaseStudyPaths>[number]) => ref(study[locale], "project")
  return {
    article(post: BlogPost) {
      const mentions = getCaseStudyPaths().filter(study =>
        guideByProject[study.key] === post.key ||
        (post.key === "corporate-website-cost" && study.key === "inci-kuyumculuk") ||
        (post.key === "search-visibility-guide" && ["inci-kuyumculuk", "salihogullari-hafriyat"].includes(study.key))
      ).map(project)
      const packagePath = packages.find(([service]) => service === post.relatedService.href)?.[1]
      if (packagePath && (post.key === "corporate-website-cost" || post.key === "logo-design-guide")) {
        mentions.push(ref(packagePath, "service"))
      }
      return {
        about: ref(post.relatedService.href, "service"),
        ...(mentions.length ? { mentions } : {}),
      }
    },
    project(key: CaseStudyKey) {
      const guide = getBlogPosts(locale).find(post => post.key === guideByProject[key])
      return guide ? { subjectOf: article(guide) } : {}
    },
    service(path: string) {
      const guides = getBlogPosts(locale).filter(post => post.relatedService.href === path)
      const outputs = getCaseStudyPaths().filter(study =>
        guides.some(post => post.key === guideByProject[study.key])
      )
      const counterpart = packages.find(pair => pair.includes(path))?.find(other => other !== path)
      return {
        ...(guides.length ? { subjectOf: guides.map(article) } : {}),
        ...(outputs.length ? { serviceOutput: outputs.map(project) } : {}),
        ...(counterpart ? { isRelatedTo: ref(counterpart, "service") } : {}),
      }
    },
  }
}
