import {
  BarChart3,
  BookMarked,
  Layers,
  LayoutDashboard,
  Medal,
  Sparkles,
  History,
} from "lucide-react";

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Panel", icon: LayoutDashboard },
  { href: "/lessons/new", label: "Nowa lekcja", icon: Sparkles },
  { href: "/lessons", label: "Moje lekcje", icon: History },
  { href: "/vocabulary", label: "Moje słówka", icon: BookMarked },
  { href: "/flashcards", label: "Fiszki", icon: Layers },
  { href: "/stats", label: "Statystyki", icon: BarChart3 },
  { href: "/achievements", label: "Osiągnięcia", icon: Medal },
] as const;
