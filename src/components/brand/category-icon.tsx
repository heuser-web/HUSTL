import {
  BookOpen,
  Briefcase,
  Camera,
  CarFront,
  Dumbbell,
  GraduationCap,
  Headphones,
  Lamp,
  Laptop,
  Package,
  Palette,
  Scissors,
  Shirt,
  ShoppingBag,
  Sofa,
  Sparkles,
  Ticket,
  Utensils,
  Zap,
  type LucideIcon,
} from "lucide-react"

const ICONS: Record<string, LucideIcon> = {
  // tasks
  moving: Sofa,
  rides: CarFront,
  errands: ShoppingBag,
  food_runs: Utensils,
  tech_help: Laptop,
  cleaning: Sparkles,
  // services
  hair_beauty: Scissors,
  tutoring: GraduationCap,
  photography: Camera,
  design_editing: Palette,
  fitness: Dumbbell,
  career_help: Briefcase,
  // market
  textbooks: BookOpen,
  dorm_furniture: Lamp,
  electronics: Headphones,
  clothing_merch: Shirt,
  tickets: Ticket,
  other: Zap,
}

export function CategoryIcon({
  category,
  kind = "task",
  className,
}: {
  category: string
  kind?: "task" | "service" | "listing"
  className?: string
}) {
  const Icon = category === "other" && kind === "listing" ? Package : (ICONS[category] ?? Zap)
  return <Icon aria-hidden className={className} />
}
