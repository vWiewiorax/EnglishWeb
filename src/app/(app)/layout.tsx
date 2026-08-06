import Link from "next/link";
import { redirect } from "next/navigation";
import { Flame, Plus } from "lucide-react";

import { auth } from "@/auth";
import { LevelProgress } from "@/components/app/level-progress";
import { MobileNav } from "@/components/app/mobile-nav";
import { SidebarNav } from "@/components/app/sidebar-nav";
import { UserNav } from "@/components/app/user-nav";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { getLevelInfo } from "@/lib/gamification";
import { prisma } from "@/lib/prisma";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { name: true, email: true, image: true, xp: true, streak: true },
  });

  if (!user) {
    redirect("/login");
  }

  const level = getLevelInfo(user.xp);

  return (
    <div className="min-h-svh bg-muted/25">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-68 flex-col border-r border-border/60 bg-background lg:flex">
        <div className="flex h-16 shrink-0 items-center border-b border-border/60 px-5">
          <Logo href="/dashboard" />
        </div>

        <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
          <Button asChild className="h-11 w-full justify-start gap-2">
            <Link href="/lessons/new">
              <Plus className="size-4" />
              Nowa lekcja
            </Link>
          </Button>

          <SidebarNav />

          <div className="mt-auto space-y-3">
            <LevelProgress level={level} />
          </div>
        </div>
      </aside>

      <div className="lg:pl-68">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border/60 bg-background/85 px-4 backdrop-blur-xl sm:px-6">
          <MobileNav />
          <div className="lg:hidden">
            <Logo href="/dashboard" />
          </div>

          <div className="ml-auto flex items-center gap-2">
            <span className="flex h-9 items-center gap-1.5 rounded-full border border-border/60 bg-card px-3 text-sm font-semibold">
              <Flame className="size-4 text-orange-500" />
              {user.streak}
              <span className="hidden text-xs font-normal text-muted-foreground sm:inline">dni</span>
            </span>
            <ThemeToggle />
            <UserNav
              name={user.name}
              email={user.email}
              image={user.image}
              level={level.level}
            />
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
