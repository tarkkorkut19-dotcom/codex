import { SectionHeading } from "@/components/section-heading";
import {
  credentials,
  faqs,
  partners,
  trustMetrics,
} from "@/lib/site-content";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "可信背书",
  "查看衡准顾问的客户覆盖、方法特点、合作保障与常见问题解答。",
);

export default function TrustPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <SectionHeading
        eyebrow="可信背书"
        title="把让人放心的证据直接摆出来"
        description="访客不会因为一句“我们很专业”就相信你。真正有效的是把合作基础、过往结果、合作边界和常见疑问说清楚。"
      />

      <section className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {trustMetrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-[1.75rem] border border-[var(--color-border)] bg-white p-6"
          >
            <p className="text-4xl font-semibold text-[var(--color-ink)]">
              {metric.value}
            </p>
            <p className="mt-3 text-base font-medium text-[var(--color-ink)]">
              {metric.label}
            </p>
            <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
              {metric.detail}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-20 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[2rem] border border-[var(--color-border)] bg-white p-8">
          <p className="text-2xl font-semibold text-[var(--color-ink)]">合作保障</p>
          <div className="mt-6 grid gap-4">
            {credentials.map((item) => (
              <div
                key={item}
                className="rounded-[1.5rem] bg-[var(--color-panel)] p-5 text-sm leading-7 text-[var(--color-muted)]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-8">
          <p className="text-2xl font-semibold text-[var(--color-ink)]">合作客户</p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {partners.map((partner) => (
              <div
                key={partner}
                className="rounded-[1.25rem] border border-[var(--color-border)] bg-white px-4 py-5 text-center text-sm font-medium text-[var(--color-muted)]"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-20">
        <SectionHeading
          eyebrow="常见问题"
          title="提前回答用户最在意的不确定性"
          description="FAQ 不只是补充说明，它的任务是降低第一次咨询前的心理成本。"
        />
        <div className="mt-12 grid gap-5">
          {faqs.map((item) => (
            <div
              key={item.question}
              className="rounded-[1.75rem] border border-[var(--color-border)] bg-white p-6"
            >
              <p className="text-lg font-semibold text-[var(--color-ink)]">
                {item.question}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
