// MIT License — folio template by Ayush Singh, customized for Konstantinos Gkilas

export const METADATA = {
  title: "Konstantinos Gkilas | Backend Engineer & Solutions Architect",
  description:
    "Backend engineer and solutions architect with 5 years building enterprise platforms, national-scale public systems, and DevSecOps infrastructure.",
  siteUrl: "https://konstantinosGkilas.github.io/",
};

export const MENULINKS = [
  { name: "Home", ref: "home" },
  { name: "Domains", ref: "works" },
  { name: "Skills", ref: "skills" },
  { name: "Timeline", ref: "timeline" },
  { name: "Contact", ref: "contact" },
];

export const TYPED_STRINGS = [
  "I architect enterprise backend systems",
  "I migrate monoliths to microservices",
  "I design for correctness and scale",
  "I build DevSecOps pipelines from scratch",
];

export const EMAIL = "contact@konstantinosgkilas.dev";

export const SOCIAL_LINKS = {
  github: "https://github.com/konstantinosGkilas",
  linkedin: "https://linkedin.com/in/konstantinosgkilas",
};

export interface IProject {
  name: string;
  image?: string;
  blurImage?: string;
  description: string;
  gradient: [string, string];
  url: string;
  tech: string[];
}

export const PROJECTS: IProject[] = [
  {
    name: "Enterprise Workflow Systems",
    description:
      "Lifecycle management for large organizations — beneficiary tracking, document workflows, process engines.",
    gradient: ["#1a0a2e", "#2d1b4e"],
    url: "https://github.com/konstantinosGkilas",
    tech: ["jBPM", "Drools", "Camel", "Alfresco", "Keycloak"],
  },
  {
    name: "National-Scale Public Platforms",
    description:
      "Citizen-facing platforms with strict interoperability — cross-system auth, government API sync, compliance by design.",
    gradient: ["#0d1a3a", "#1a2d5c"],
    url: "https://github.com/konstantinosGkilas",
    tech: ["Spring Boot", "Feign", "Redis", "PostgreSQL", "Liquibase"],
  },
  {
    name: "Monolith-to-Microservices",
    description:
      "Full migrations from JSP monoliths — DB decoupling, procedure contracts, Java version upgrades, live rollout.",
    gradient: ["#2a0e3a", "#3d1a52"],
    url: "https://github.com/konstantinosGkilas",
    tech: ["Java", "Spring Boot", "Oracle", "PostgreSQL", "Docker"],
  },
  {
    name: "Geospatial & Prediction",
    description:
      "Hybrid API routing for coordinate resolution, polygon math, map tile generation via OpenStreetMap.",
    gradient: ["#0f1a3a", "#1e2d52"],
    url: "https://github.com/konstantinosGkilas",
    tech: ["FastAPI", "Python", "OpenStreetMap", "PostgreSQL"],
  },
  {
    name: "DevSecOps Infrastructure",
    description:
      "CI/CD and security pipelines across projects — static analysis, vulnerability scanning, artifact management. Predominantly self-hosted.",
    gradient: ["#1a0d2e", "#2e1a48"],
    url: "https://github.com/konstantinosGkilas",
    tech: ["Jenkins", "SonarQube", "Fortify", "Nexus", "GitLab CI"],
  },
  {
    name: "Data Engineering & ETL",
    description:
      "Python-heavy extraction and canonicalization pipelines, fuzzy matching, dynamic query composition.",
    gradient: ["#0d1a2e", "#1a2d45"],
    url: "https://github.com/konstantinosGkilas",
    tech: ["Python", "FastAPI", "Spring", "PostgreSQL", "Oracle"],
  },
];

export const SKILLS = {
  languages: ["Java", "Python", "JavaScript", "Rust", "C#", "Shell"],
  frameworks: ["Spring Boot", "FastAPI", "Apache Camel", "Keycloak", "jBPM", "Drools"],
  data: ["PostgreSQL", "Oracle", "Redis", "MongoDB", "Liquibase"],
  devops: ["Kubernetes", "Docker", "Jenkins", "SonarQube", "Nexus", "GitLab CI", "Azure DevOps", "Fortify"],
};

export const STATS = [
  { value: 5, suffix: "+", label: "Years Experience" },
  { value: 6, suffix: "", label: "Domains Mastered" },
  { value: 8, suffix: "+", label: "Tech Stacks" },
  { value: 10, suffix: "+", label: "Enterprise Projects" },
];

export enum Branch {
  LEFT = "leftSide",
  RIGHT = "rightSide",
}

export enum NodeTypes {
  CONVERGE = "converge",
  DIVERGE = "diverge",
  CHECKPOINT = "checkpoint",
}

export enum ItemSize {
  SMALL = "small",
  LARGE = "large",
}

export const TIMELINE: Array<TimelineNodeV2> = [
  {
    type: NodeTypes.CHECKPOINT,
    title: "2026",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Infrastructure Technical Manager",
    size: ItemSize.SMALL,
    subtitle:
      "Infrastructure oversight and technical management for a public sector publishing entity.",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2025",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.DIVERGE,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "DevSecOps Lead",
    size: ItemSize.SMALL,
    subtitle:
      "Built CI/CD and security pipelines across multiple projects: GitHub Actions, Jenkins, GitLab, Azure DevOps, SonarQube, Fortify, Nexus — predominantly self-hosted.",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Solutions Architect & Developer",
    size: ItemSize.SMALL,
    subtitle:
      "Parallel engagements: geospatial iOS backend (FastAPI + OpenStreetMap), financial modelling platform, BPM tooling, ETL pipelines.",
    shouldDrawLine: true,
    alignment: Branch.RIGHT,
  },
  {
    type: NodeTypes.CONVERGE,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2024",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.DIVERGE,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Lead Developer · Monolith Migration",
    size: ItemSize.SMALL,
    subtitle:
      "Full monolith-to-microservices migration — JSP to Java services, DB decoupling, stored procedures into service contracts, Java version upgrade.",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Lead Developer & Solutions Architect",
    size: ItemSize.SMALL,
    subtitle:
      "National criminal records system and architecture for a citizen-facing national platform — microservices, Redis, PostgreSQL, Oracle, LDAP.",
    shouldDrawLine: true,
    alignment: Branch.RIGHT,
  },
  {
    type: NodeTypes.CONVERGE,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2021 – 2023",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.DIVERGE,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Lead Backend Developer",
    size: ItemSize.SMALL,
    subtitle:
      "Enterprise lifecycle management for public sector — jBPM, Drools, Apache Camel, Keycloak, Alfresco, Jenkins, Azure. Beneficiary tracking, document generation, system interoperability.",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Senior Backend Developer",
    size: ItemSize.SMALL,
    subtitle:
      "Government portal with IBM BAW & FileNet integration. Introduced Kubernetes — minikube + Skaffold for local development.",
    shouldDrawLine: true,
    alignment: Branch.RIGHT,
  },
  {
    type: NodeTypes.CONVERGE,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "2021",
    size: ItemSize.LARGE,
    shouldDrawLine: false,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Junior Backend Engineer · Java",
    size: ItemSize.SMALL,
    subtitle:
      "Geospatial API prediction system. Hybrid ML model routing across multiple map APIs to balance billing cost against coordinate accuracy.",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
  {
    type: NodeTypes.CHECKPOINT,
    title: "Research Engineer · C# / AR",
    size: ItemSize.SMALL,
    subtitle:
      "Augmented reality assembly guidelines for automotive industry workers. First deep dive into applied computer science.",
    shouldDrawLine: true,
    alignment: Branch.LEFT,
  },
];

export type TimelineNodeV2 = CheckpointNode | BranchNode;

export interface CheckpointNode {
  type: NodeTypes.CHECKPOINT;
  title: string;
  subtitle?: string;
  size: ItemSize;
  image?: string;
  slideImage?: string;
  shouldDrawLine: boolean;
  alignment: Branch;
}

export interface BranchNode {
  type: NodeTypes.CONVERGE | NodeTypes.DIVERGE;
}

export const GTAG = "";
