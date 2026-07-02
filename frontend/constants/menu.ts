import {
  LayoutDashboard,
  BookOpen,
  Laptop,
  Users,
  UserRound,
  GraduationCap,
  ClipboardList,
  CircleHelp,
  Award,
  BarChart3,
  Bot,
  Settings,
} from "lucide-react";

import { MenuItem } from "@/types/navigation";

export const menuItems: MenuItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Learning",
    href: "/learning",
    icon: BookOpen,
  },
  {
    title: "Technologies",
    href: "/technologies",
    icon: Laptop,
  },
  {
    title: "Teams",
    href: "/teams",
    icon: Users,
  },
  {
    title: "Employees",
    href: "/employees",
    icon: UserRound,
  },
  {
    title: "Mentors",
    href: "/mentors",
    icon: GraduationCap,
  },
  {
    title: "Assignments",
    href: "/assignments",
    icon: ClipboardList,
  },
  {
    title: "Quizzes",
    href: "/quizzes",
    icon: CircleHelp,
  },
  {
    title: "Certificates",
    href: "/certificates",
    icon: Award,
  },
  {
    title: "Reports",
    href: "/reports",
    icon: BarChart3,
  },
  {
    title: "AI Assistant",
    href: "/ai-assistant",
    icon: Bot,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];