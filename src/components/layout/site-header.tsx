import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

import { HeaderNav, HeaderNavFallback } from "./header-nav";

export function SiteHeader() {
  return (
    <header className="relative z-30 border-b border-line bg-paper">
      <Container className="flex min-h-[4.75rem] flex-wrap items-center justify-between gap-x-6 py-2">
        <Link
          href="/"
          className="-ml-1 flex items-center gap-3 rounded-xl p-1"
          aria-label={`${siteConfig.name}: нүүр хуудас`}
        >
          <Image
            src="/brand/bebras-mongolia.png"
            alt=""
            width={333}
            height={300}
            className="h-12 w-auto"
          />
          <span className="font-display text-[1.625rem] leading-none font-bold tracking-tight">
            {siteConfig.shortName}
          </span>
        </Link>

        {/* usePathname can suspend on pages with unknown params. */}
        <Suspense fallback={<HeaderNavFallback />}>
          <HeaderNav />
        </Suspense>
      </Container>
    </header>
  );
}
