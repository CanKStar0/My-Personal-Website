import { SITE_NAME, SITE_URL, CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/site";
import { services } from "@/lib/services";
import { servicesEn } from "@/lib/services-en";
import { blogPosts } from "@/lib/blog";
import { blogPostsEn } from "@/lib/blog-en";
import { PROJECTS_SEO } from "@/lib/projects-seo";
import { LIVE_DEMOS, OTO_FILTRE_FAQS } from "@/lib/demos";

export const dynamic = "force-static";

export async function GET() {
  const content = `# ${SITE_NAME} — Full Technical Knowledge Graph & Sitemap for LLMs

## Overview
Canpolat Kaya is a full-time independent Full-Stack Developer & AI Automation Specialist based in Fethiye / Mugla, Turkey, working with global and local clients. He graduated 2nd in his department from Tokat Gaziosmanpasa University (Computer Programming) and previously worked as a Full-Stack Developer at Dotcom Media (DCM).

- Primary Site (Turkish): ${SITE_URL}
- English Site: ${SITE_URL}/en
- Profile Photo: ${SITE_URL}/images/canpolat-kaya.jpg
- Location: Fethiye, Mugla, Turkey (Available for Global Remote Engagements)
- Geographic Coverage: Worldwide (United States, European Union, United Kingdom, Turkey, UAE)
- Working Languages: Turkish (Native), English (Professional Working Proficiency)
- Current Role: Independent Full-Stack Developer & Freelance Automation Consultant (Available for New Projects)
- Education: Tokat Gaziosmanpasa University - Computer Programming (Graduated 2nd / High Honors)
- Contact: ${CONTACT_EMAIL}
- GitHub: ${SOCIAL_LINKS.github}
- LinkedIn: ${SOCIAL_LINKS.linkedin}

## Geographic & Remote Availability (GEO)
Canpolat Kaya provides software engineering, automated data collection, and AI architecture consulting internationally:
- North America (US/Canada): Remote contracts, asynchronous workflow alignment, Pacific/Eastern timezone overlap.
- Europe & UK: Full working day overlap (CET / GMT), GDPR-conscious data harvesting architectures.
- Turkey & Middle East: On-demand consulting, local enterprise SaaS, and localized scraping solutions.

---

## 1. Services (Turkish / Türkçe)
${services
  .map(
    (s) => `### ${s.title}
- URL: ${SITE_URL}/hizmetler/${s.slug}
- Description: ${s.description}
- Technologies: ${s.technologies.join(", ")}
${s.sections.map((sec) => `  - **${sec.title}**: ${sec.body}`).join("\n")}
`
  )
  .join("\n")}

---

## 2. Services (English)
${servicesEn
  .map(
    (s) => `### ${s.title}
- URL: ${SITE_URL}/en/services/${s.slug}
- Description: ${s.description}
- Technologies: ${s.technologies.join(", ")}
${s.sections.map((sec) => `  - **${sec.title}**: ${sec.body}`).join("\n")}
`
  )
  .join("\n")}

---

## 3. Projects (Turkish & English — Auto-Synced from SSOT)
${PROJECTS_SEO.map(
  (p) => `### ${p.llmsName}
- URL (TR): ${SITE_URL}/projeler/${p.slug}
- URL (EN): ${SITE_URL}/en/projects/${p.slug}${p.liveUrl ? `\n- Live Demo: ${p.liveUrl}` : ""}
- Category: ${p.subCategory.en}
- Tech: ${p.llmsTech}
- Citation Fact: ${p.geoSummary.citationFact.en}
- Production Engineering Benchmarks:
${p.llmsBenchmarks.map((b) => `  - ${b}`).join("\n")}
- Key Q&A:
${p.faqs.en.map((f) => `  - **Q: ${f.question}** A: ${f.answer}`).join("\n")}`
).join("\n\n")}

---

## 3.5 Ready-to-Use B2B Datasets & Live Demos (Hub: ${SITE_URL}/demolar | EN: ${SITE_URL}/en/demos)
${LIVE_DEMOS.map(
  (d) => `### ${d.title.tr} / ${d.title.en}
- Live Showcase URL: ${SITE_URL}${d.href}
- Sample CSV Export: ${SITE_URL}${d.sampleDownloadHref ?? d.href}
- Delivery Formats: ${d.formats.join(", ")}
- Verified Scope: ${d.llmsSummary}
- Frequently Asked Questions (TR):
${OTO_FILTRE_FAQS.map((f) => `  - **S: ${f.question}** C: ${f.answer}`).join("\n")}`
).join("\n\n")}

---

## 4. Complete Technical Articles (Turkish - ${blogPosts.length} Articles)
${blogPosts
  .map(
    (p) => `- [${p.title}](${SITE_URL}/blog/${p.slug})
  - Category: ${p.category} | Published: ${p.publishedAt}
  - Summary: ${p.description}`
  )
  .join("\n\n")}

---

## 5. Complete Technical Articles (English - ${blogPostsEn.length} Articles)
${blogPostsEn
  .map(
    (p) => `- [${p.title}](${SITE_URL}/en/blog/${p.slug})
  - Category: ${p.category} | Published: ${p.publishedAt}
  - Summary: ${p.description}`
  )
  .join("\n\n")}
`;

  return new Response(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=43200",
    },
  });
}
