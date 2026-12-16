export interface NavItem {
  to: string
  label: string
  index: string
}

export interface CtaLink {
  label: string
  href: string
}

export interface SkillItem {
  name: string
  icon?: string
  image?: string
  level?: string
  usedIn?: string
}

export interface SkillCategory {
  name: string
  description: string
  tags: string[]
}

export interface ProjectLink {
  title: string
  url: string
  primary?: boolean
}

export interface Project {
  title: string
  subtitle: string
  /** Short English caption under a Polish product name, e.g. "household budget app". */
  nameGloss?: string
  image: string | null
  imageAlt?: string
  placeholderIndex?: number
  badge?: 'wip'
  /** Featured projects (in production) render as a wide card on /projects and a teaser on the home page. */
  featured?: boolean
  highlights?: string[]
  /** Short note shown next to the links, e.g. that the repository is private. */
  note?: string
  /** One sentence without numbers, rendered in the teaser on the home page. */
  proves?: string
  tags: string[]
  links: ProjectLink[]
}

export interface CommercialWorkContext {
  /** Omitted when the card title already names the project (PanelAlpha). */
  employer?: string
  role: string
  period: string
}

export interface OpenSourceContribution {
  text: string
  context: string
  links?: ProjectLink[]
}

export interface FeaturedProject {
  eyebrow: string
  title: string
  context: CommercialWorkContext
  description: string
  contributionTitle: string
  responsibilities: string[]
  tags: string[]
  link?: ProjectLink
  openSourceContribution?: OpenSourceContribution
}

export interface AiWorkflowStep {
  title: string
  body: string
  link?: ProjectLink
}

export interface AiProofItem {
  project: string
  url: string
  shows: string
}

export interface AiProof {
  title: string
  lead: string
  items: AiProofItem[]
  counterLabel: string
  archiveLinks: ProjectLink[]
}

export interface AiWorkflowExampleRow {
  label: string
  value: string
}

/** One archived change told end to end; every fact comes from the linked folder and PR. */
export interface AiWorkflowExample {
  eyebrow: string
  title: string
  rows: AiWorkflowExampleRow[]
  url: string
  urlLabel: string
  prUrl: string
  prLabel: string
}

export interface AiWorkflow {
  index: string
  title: string
  subtitle: string
  example: AiWorkflowExample
  proof: AiProof
  steps: AiWorkflowStep[]
  /** Label of the link from the home section to the /workflow page. */
  moreLink: string
  closing: string
}

export interface CommercialProjectItem {
  title: string
  description: string
}

export interface CommercialProjectGroup {
  eyebrow: string
  title: string
  context: CommercialWorkContext
  description: string
  authorship: string
  compactLabel: string
  tags: string[]
  items: CommercialProjectItem[]
}

export interface PersonalProjects {
  index: string
  title: string
  subtitle: string
  items: Project[]
}

export interface ContactMethod {
  type: 'email' | 'phone' | 'linkedin' | 'github'
  label: string
  value: string
  href: string
}

export interface SocialLink {
  name: string
  url: string
  icon: string
}

export interface SummaryItem {
  label: string
  value: string
  /** Wiersz z linkiem jest pomijany na `/cv` (`CvView` filtruje `!item.href`; kontakt pokazuje osobno). */
  href?: string
}

export interface RouteMetaCopy {
  title: string
  description: string
}

export interface CvCopy {
  title: string
  intro: string
  print: string
  printHint: string
  summaryTitle: string
  experienceTitle: string
  productsTitle: string
  skillsTitle: string
  generated: string
}

export interface Recommendation {
  quote: string
  author: string
  role: string
  /** Link to the recommendation on LinkedIn. */
  url: string
}

export interface ContactBrief {
  title: string
  items: string[]
}

export interface Collaboration {
  index: string
  title: string
  /** One sentence: what I can help with and how fast I reply. */
  sentence: string
  cta: CtaLink
}

export interface SiteContent {
  meta: {
    title: string
    description: string
    lang: 'pl' | 'en'
  }
  routes: {
    home: RouteMetaCopy
    projects: RouteMetaCopy
    skills: RouteMetaCopy
    workflow: RouteMetaCopy
    contact: RouteMetaCopy
    notFound: RouteMetaCopy
    cv: RouteMetaCopy
  }
  ui: {
    skipToContent: string
    languageLabel: string
    downloadCv: string
    expand: string
    collapse: string
    homeLabel: string
    navLabel: string
    projectCardLabel: string
    wipBadge: string
    projectScreenshotAlt: string
    openMenu: string
    closeMenu: string
    seeAllProjects: string
    liveDemo: string
    sourceCode: string
    siteSource: string
    photoPlaceholder: string
    photoAlt: string
    contactCta: string
    featuredProjectLabel: string
    provesLabel: string
    backHome: string
    notFoundTitle: string
    notFoundBody: string
    brandName: string
    footerTagline: string
    footerStack: string
  }
  nav: NavItem[]
  hero: {
    label: string
    name: string
    valueProp: string
    valuePropAccent: string
    subtitle?: string
    ctaPrimary: CtaLink
  }
  summary: {
    title: string
    items: SummaryItem[]
  }
  cv: {
    href: string
    /** Path of the CV PDF in this language under `public/`; empty hides the download button. */
    pdf: string
  } & CvCopy
  /** Quote from a manager; an empty `quote` hides the block. */
  recommendation: Recommendation
  about: {
    index: string
    title: string
    paragraphs: string[]
  }
  aiWorkflow: AiWorkflow
  skills: {
    index: string
    title: string
    subtitle: string
    coreTitle: string
    coreDescription: string
    competenciesLabel: string
    core: SkillItem[]
    categories: SkillCategory[]
  }
  projects: {
    homeExperience: {
      index: string
      title: string
      subtitle: string
    }
    homeProducts: {
      index: string
      title: string
      subtitle: string
    }
    index: string
    title: string
    subtitle: string
    featured: FeaturedProject
    commercialGroup: CommercialProjectGroup
    personal: PersonalProjects
  }
  contact: {
    index: string
    title: string
    subtitle: string
    brief: ContactBrief
    methods: ContactMethod[]
  }
  collaboration: Collaboration
  footer: {
    servicesTitle: string
    services: string[]
    mediaTitle: string
    social: SocialLink[]
    copyright: string
  }
}
