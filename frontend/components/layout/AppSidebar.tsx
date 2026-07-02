"use client";
import Link from "next/link";
import { menuItems } from "@/constants/menu";

export default function AppSidebar() {
  return (
    <aside className="h-screen w-64 border-r bg-background">
      <div className="border-b p-6">
  <h2 className="text-xl font-bold">
    AI Learning
  </h2>

  <p className="text-xs text-muted-foreground">
    Enterprise Platform
  </p>
</div>
      <nav className="flex flex-col gap-2 p-4">
        {menuItems.map((item) => (
          <Link
          className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            key={item.href}
            href={item.href}
          >
            <item.icon className="h-4 w-4" />
            {item.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
