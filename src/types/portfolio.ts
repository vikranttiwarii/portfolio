export interface ExperienceItem {
  id: string;
  company: string;
  client?: string;
  role: string;
  period: string;
  location: string;
  domain: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  techStack: string[];
}

export interface ArchitectureNode {
  step: string;
  title: string;
  detail: string;
  layer: 'Ingestion' | 'Processing' | 'Orchestration' | 'Storage' | 'UI / API';
}

export interface PipelineSample {
  id: string;
  label: string;
  sourceDocName: string;
  unstructuredText: string;
  parsedExtraction: Record<string, unknown>;
  standardizedJson: Record<string, unknown>;
  mappingNotes: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  domain: string;
  period: string;
  impactMetric: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  architectureFlow: ArchitectureNode[];
  hasLiveMapper?: boolean;
  hasRuleSimulator?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'layout' | 'server' | 'database' | 'cloud' | 'activity' | 'sparkles';
  accentColor: 'blue' | 'emerald' | 'cyan' | 'indigo';
  skills: {
    name: string;
    level: string;
  }[];
}
