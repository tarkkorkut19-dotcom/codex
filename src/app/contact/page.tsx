import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/lib/site-content";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "联系我们",
  "通过电话、邮件、微信或联系表单与衡准顾问预约沟通。",
);

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <SectionHeading
        eyebrow="联系我们"
        title="先把问题说清楚，再决定是否进入正式合作"
        description="首次沟通的目的不是立刻成交，而是判断问题边界、优先级和合作方式是否匹配。"
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-[var(--color-border)] bg-[linear-gradient(180deg,_#102847,_#17395f)] p-8 text-white">
          <p className="text-2xl font-semibold">联系信息</p>
          <div className="mt-6 space-y-5 text-sm leading-8 text-[var(--color-subtle)]">
            <p>电话：{siteConfig.phone}</p>
            <p>邮箱：{siteConfig.email}</p>
            <p>微信：{siteConfig.wechat}</p>
            <p>地址：{siteConfig.location}</p>
          </div>

          <div className="mt-10 space-y-4">
            <Link
              href={`tel:${siteConfig.phone}`}
              className="block rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-accent)]"
            >
              立即拨打电话
            </Link>
            <Link
              href={`mailto:${siteConfig.email}`}
              className="block rounded-full border border-white/20 px-5 py-3 text-center text-sm font-semibold text-white transition hover:border-white"
            >
              发送邮件
            </Link>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
