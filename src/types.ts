/** Honest build status. Change it in constants.tsx as each project moves forward. */
export type ProjectStatus = 'In design' | 'In development' | 'Prototype' | 'Released';

export interface Stage {
  name: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  area: string;
  status: ProjectStatus;
  overview: string;
  problem: string;
  stages: Stage[];
  /** What feeds back from the last stage to an earlier one. */
  loop: string;
  challenges: { issue: string; approach: string }[];
  evaluation: { name: string; detail: string }[];
  /** Measured results only. Leave undefined until there are some. */
  results?: string[];
  stack: string[];
  buildsOn: string;
  repo?: string;
  demo?: string;
}

export interface Coursework {
  id: string;
  title: string;
  date: string;
  methods: string[];
  /** Results measured in the project itself, shown separately from the published figures. */
  ownResults?: string[];
}

export interface Report {
  summary: string;
  steps: string[];
  sections: { title: string; text: string }[];
  table: { caption: string; head: string[]; rows: string[][]; source: string };
  watch: string[];
  refs: { text: string; url: string }[];
}

export interface Experience {
  role: string;
  company: string;
  unit?: string;
  logo?: string;
  period: string;
  domain?: string;
  contributions: { title: string; detail: string }[];
  research?: {
    title: string;
    summary: string;
    steps: { name: string; detail: string }[];
    results: string[];
    stack: string[];
  };
}

export interface Competition {
  name: string;
  headline: string;
  headlineNote: string;
  host?: string;
  role: string;
  period: string;
  challenge: string;
  approach: string[];
  result?: string;
  figures?: { value: string; label: string }[];
}

export interface Education {
  degree: string;
  school: string;
}

export interface Honor {
  medal?: 'gold' | 'silver' | 'bronze';
  mark: string;
  title: string;
  detail: string;
}
