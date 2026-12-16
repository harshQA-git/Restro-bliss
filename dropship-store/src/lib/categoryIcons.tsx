import {
  Coffee,
  Cpu,
  Dumbbell,
  LampDesk,
  Layers,
  Monitor,
} from "lucide-react";

interface CategoryIconProps {
  category: string;
  className?: string;
}

export function CategoryIcon({ category, className }: CategoryIconProps) {
  const lower = category.toLowerCase();
  if (lower.includes("tech")) return <Cpu className={className} />;
  if (lower.includes("desk")) return <Monitor className={className} />;
  if (lower.includes("home")) return <LampDesk className={className} />;
  if (lower.includes("kitchen") || lower.includes("brew")) {
    return <Coffee className={className} />;
  }
  if (lower.includes("fitness") || lower.includes("lifestyle")) {
    return <Dumbbell className={className} />;
  }
  return <Layers className={className} />;
}

