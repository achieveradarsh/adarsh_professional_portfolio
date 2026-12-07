export interface ArchitectureStage {
  stage: string;
  label: string;
  detail: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  problemStatement: string;
  operationalChallenge: string;
  engineeringApproach: string[];
  engineeringInvestigation: string;
  architectureStages: ArchitectureStage[];
  technicalDecisions: string[];
  technologies: string[];
  outcomeAndScope: string[];
  qualifierNote: string;
  lessonsLearned: string[];
}

export interface Capability {
  number: string;
  title: string;
  description: string;
  iconKey: 'layers' | 'cpu' | 'shield' | 'compass' | 'git-branch' | 'activity';
}

export interface TechGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export interface GrowthStage {
  phase: string;
  title: string;
  context: string;
  description: string;
  highlights: string[];
}
