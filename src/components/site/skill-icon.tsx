import type { ComponentType, SVGProps } from 'react';
import {
  siAndroid,
  siAppium,
  siApple,
  siDocker,
  siExpress,
  siFastapi,
  siGit,
  siGithub,
  siJavascript,
  siJira,
  siMongodb,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siPytest,
  siPython,
  siTypescript,
  type SimpleIcon,
} from 'simple-icons';
import {
  Activity,
  ArrowLeftRight,
  Bot,
  BrainCircuit,
  Cloud,
  Code,
  Database,
  FileJson,
  GitBranch,
  Infinity as InfinityIcon,
  KeyRound,
  Lock,
  Megaphone,
  MessageSquareText,
  MonitorSmartphone,
  MousePointerClick,
  Plug,
  RefreshCcw,
  ShieldCheck,
  Table2,
  Target,
  TestTube,
  TrendingUp,
  TriangleAlert,
  Workflow,
} from 'lucide-react';

type LucideIcon = ComponentType<SVGProps<SVGSVGElement> & { size?: number | string }>;

/** Brand marks (bundled from simple-icons), keyed by the skill name shown on the badge. */
const BRAND_ICONS: Record<string, SimpleIcon> = {
  Python: siPython,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  FastAPI: siFastapi,
  'Node.js': siNodedotjs,
  'Express.js': siExpress,
  Postman: siPostman,
  Pytest: siPytest,
  Android: siAndroid,
  iOS: siApple,
  'Appium & Logcat': siAppium,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  Git: siGit,
  GitHub: siGithub,
  Jira: siJira,
  Docker: siDocker,
};

/** Generic concepts without a brand mark get a matching lucide icon. */
const CONCEPT_ICONS: Record<string, LucideIcon> = {
  'REST APIs': ArrowLeftRight,
  'API Integration': Plug,
  'API Testing': TestTube,
  'Integration & Regression': RefreshCcw,
  'JSON/XML Validation': FileJson,
  BrowserStack: MonitorSmartphone,
  'Cross-browser & Responsive': MonitorSmartphone,
  'Microsoft Azure': Cloud,
  'Azure Monitor': Activity,
  'Azure SQL': Database,
  SQL: Table2,
  'LLM API Integration': Bot,
  'Prompt Engineering': MessageSquareText,
  'AI Workflow Automation': Workflow,
  'Agentic AI': BrainCircuit,
  JWT: KeyRound,
  RBAC: ShieldCheck,
  'API Authentication': Lock,
  'Error Handling': TriangleAlert,
  'Azure DevOps': InfinityIcon,
  'CI/CD': GitBranch,
  'Kevel Decision API': Target,
  'Retail Media & AdTech': Megaphone,
  'Impression & Click Tracking': MousePointerClick,
  'Inventory Forecasting': TrendingUp,
};

/** Brand colours too dark to read on the navy background are drawn in near-white instead. */
function readableColor(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.12 ? '#f8fafc' : `#${hex}`;
}

export default function SkillIcon({ name }: { name: string }) {
  const brand = BRAND_ICONS[name];
  if (brand) {
    return (
      <svg className="skill-icon" viewBox="0 0 24 24" role="img" aria-hidden="true" fill={readableColor(brand.hex)}>
        <path d={brand.path} />
      </svg>
    );
  }
  const Icon = CONCEPT_ICONS[name] ?? Code;
  return <Icon className="skill-icon skill-icon-concept" aria-hidden="true" />;
}
