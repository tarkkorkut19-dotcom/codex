import { SectionHeading } from "@/components/section-heading";
import { featuredCases } from "@/lib/site-content";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "案例",
  "查看衡准顾问在设计事务所、工业服务商与律所场景中的代表性项目案例和结果。",
);

export default function CasesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <SectionHeading
        eyebrow="项目案例"
        title="案例页的重点，是让人看到你们如何解决真实问题"
        description="与其展示很多客户 logo，不如把问题、动作和结果讲完整。潜在客户真正关心的是：他们是否也能得到类似的改善。"
      />

      <div className="mt-14 grid gap-6">
        {featuredCases.map((item) => (
          <article
            key={item.name}
            className="rounded-[2rem] border border-[var(--color-border)] bg-white p-8 shadow-[0_18px_54px_rgba(15,35,60,0.06)]"
          >
            <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
                  代表项目
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-[var(--color-ink)]">
                  {item.name}
                </h2>
              </div>

              <div className="grid gap-4">
                <div className="rounded-[1.5rem] bg-[var(--color-panel)] p-6">
                  <p className="text-sm font-semibold text-[var(--color-ink)]">问题背景</p>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                    {item.challenge}
                  </p>
                </div>
                <div className="rounded-[1.5rem] bg-[var(--color-panel)] p-6">
                  <p className="text-sm font-semibold text-[var(--color-ink)]">解决动作</p>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                    {item.action}
                  </p>
                </div>
                <div className="rounded-[1.5rem] bg-[var(--color-panel)] p-6">
                  <p className="text-sm font-semibold text-[var(--color-ink)]">结果价值</p>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                    {item.outcome}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
