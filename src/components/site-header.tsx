import Link from "next/link";
import { navigation, siteConfig } from "@/lib/site-content";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-[rgba(244,246,248,0.82)] backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 lg:px-10">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-sm font-semibold tracking-[0.3em] text-white">
              HZ
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                {siteConfig.companyName}
              </p>
              <p className="text-xs text-[var(--color-muted)]">专业服务型企业顾问</p>
            </div>
          </Link>

          <Link
            href="/contact"
            className="rounded-full border border-[var(--color-border)] px-4 py-2 text-sm font-medium text-[var(--color-ink)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            预约沟通
          </Link>
        </div>

        <nav className="flex gap-3 overflow-x-auto pb-1 text-sm text-[var(--color-muted)] lg:items-center lg:justify-center lg:gap-7 lg:pb-0">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full border border-transparent px-3 py-2 transition hover:border-[var(--color-border)] hover:bg-white/70 hover:text-[var(--color-ink)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
