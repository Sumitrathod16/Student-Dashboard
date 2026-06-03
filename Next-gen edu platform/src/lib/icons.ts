import {
  BookOpen,
  Brain,
  Code2,
  Database,
  FlaskConical,
  Globe,
  Layers,
  Palette,
  Rocket,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  Brain,
  Code2,
  Database,
  FlaskConical,
  Globe,
  Layers,
  Palette,
  Rocket,
};

export function getCourseIcon(iconName: string): LucideIcon {
  return iconMap[iconName] ?? BookOpen;
}
