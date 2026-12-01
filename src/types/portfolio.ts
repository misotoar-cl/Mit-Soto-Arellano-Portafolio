export type ProjectCategory = 'all' | 'discovery' | 'estrategia' | 'lean-inception' | 'delivery';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface DiagnosticPillar {
  title: string;
  summary: string;
  activities: string[];
  output: string;
}

export interface DiagnosticMethodology {
  title: string;
  subtitle: string;
  fullNarrative: string;
  pillars: DiagnosticPillar[];
  asIsHighlights: string[];
}

export interface ServiceChallenge {
  id: 'discovery' | 'estrategia' | 'lean-inception' | 'delivery';
  title: string;
  tagline: string;
  description: string;
  quote: string;
  keyActivities: string[];
  deliverables: string[];
  aiFirstImpact: string;
  iconName: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  challengeType: 'discovery' | 'estrategia' | 'lean-inception' | 'delivery';
  category: ProjectCategory;
  year: string;
  role: string;
  duration: string;
  clientOrContext: string;
  overview: string;
  challenge: string;
  solution: string;
  aiFirstHighlights: string[];
  architectureHighlights: string[];
  metrics: ProjectMetric[];
  methodologiesAndTools: string[];
  liveUrl?: string;
  featured: boolean;
  accentColor: string;
  previewType: 'cjm' | 'blueprint' | 'lean-inception' | 'delivery-mvp' | 'ai-discovery' | 'strategy-matrix';
}

export type SkillCategory = 'service-design' | 'discovery-research' | 'lean-inception' | 'delivery-ux' | 'ai-first' | 'strategy-metrics';

export interface SkillItem {
  name: string;
  level: 'Dominio Avanzado' | 'Experta' | 'Sólido';
  years: number;
  highlight: string;
  keywords: string[];
}

export interface SkillGroup {
  id: SkillCategory;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  achievements: string[];
  technologies: string[];
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  organization: string;
  projectRelation: string;
}

export interface ContactSubmission {
  id: string;
  timestamp: string;
  fullName: string;
  email: string;
  serviceRequested: string;
  challengeType: string;
  budgetOrTimeline: string;
  message: string;
}

export interface DiscoveryDeliverable {
  id: string;
  name: string;
  role: string;
  description: string;
  strategicValue: string;
  iconName: string;
  tag: string;
}

export interface ProductDiscoveryManifesto {
  title: string;
  subtitle: string;
  coreEssence: string;
  versatility: string;
  definitionLaw: string;
  definitionQuote: string;
  whyItMatters: {
    id: string;
    title: string;
    description: string;
    highlight: string;
    badge: string;
  }[];
  lincolnAnalogy: {
    quote: string;
    author: string;
    reflection: string;
  };
  deliverables: DiscoveryDeliverable[];
}

export interface LeanValueTreeLevel {
  id: string;
  levelNumber: number;
  name: string;
  question: string;
  description: string;
  serviceDesignRole: string;
  examples: string[];
  themeColor: string;
}

export interface StrategyManifesto {
  title: string;
  subtitle: string;
  roleOfServiceDesigner: string;
  strategyDefinition: string;
  lvtRationale: string;
  levels: LeanValueTreeLevel[];
}

export interface LeanInceptionTriadArea {
  name: string;
  role: string;
  preWorkRequirement: string;
  pitfallToAvoid: string;
  badgeColor: string;
}

export interface LeanInceptionPillarObjective {
  id: string;
  name: string;
  badge: string;
  description: string;
  tacticalAction: string;
  iconName: string;
}

export interface LeanInceptionManifesto {
  title: string;
  subtitle: string;
  facilitationPhilosophy: string;
  preWorkPrinciple: {
    description: string;
    experienceQuote: string;
    triad: LeanInceptionTriadArea[];
  };
  frameworkFlow: {
    step: string;
    title: string;
    description: string;
    artifact: string;
  }[];
  threeCoreObjectives: LeanInceptionPillarObjective[];
  sequencerDeepDive: {
    title: string;
    description: string;
    benefit: string;
  };
  mvpCanvasDeepDive: {
    title: string;
    description: string;
    elements: string[];
  };
  methodologyAgnosticClosing: string;
}

