import Link from "next/link";
import { navigation, siteConfig } from "@/lib/site-content";

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-panel)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:px-10">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
            {siteConfig.shortName}
          </p>
          <h2 className="max-w-md text-2xl font-semibold text-[var(--color-ink)]">
            让客户更快相信你，也让团队更稳定地交付价值。
          </h2>
          <p className="max-w-xl text-sm leading-7 text-[var(--color-muted)]">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[var(--color-ink)]">站点导航</h3>
          <div className="mt-4 grid gap-3 text-sm text-[var(--color-muted)]">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-[var(--color-ink)]">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[var(--color-ink)]">联系信息</h3>
          <div className="mt-4 space-y-3 text-sm leading-7 text-[var(--color-muted)]">
            <p>电话：{siteConfig.phone}</p>
            <p>邮箱：{siteConfig.email}</p>
            <p>微信：{siteConfig.wechat}</p>
            <p>{siteConfig.location}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
