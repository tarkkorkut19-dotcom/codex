import { SectionHeading } from "@/components/section-heading";
import { processSteps, services } from "@/lib/site-content";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "服务",
  "查看衡准顾问的战略梳理、流程优化、组织协同与客户增长服务模块，以及合作流程。",
);

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <SectionHeading
        eyebrow="服务体系"
        title="把问题定义清楚，再给出最短的动作路径"
        description="服务页的重点不是列出所有能力，而是让潜在客户快速对号入座：你们能处理哪类问题、如何推进、最终交付什么。"
      />

      <div className="mt-14 grid gap-6">
        {services.map((service) => (
          <section
            key={service.title}
            className="rounded-[2rem] border border-[var(--color-border)] bg-white p-8 shadow-[0_16px_48px_rgba(15,35,60,0.06)]"
          >
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-3xl font-semibold text-[var(--color-ink)]">
                  {service.title}
                </p>
                <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">
                  {service.summary}
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {service.points.map((point) => (
                  <div
                    key={point}
                    className="rounded-[1.5rem] bg-[var(--color-panel)] p-5 text-sm leading-7 text-[var(--color-muted)]"
                  >
                    {point}
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="mt-20">
        <SectionHeading
          eyebrow="合作流程"
          title="从诊断到落地，尽量减少模糊与返工"
          description="高质量的专业服务，不是把方案讲复杂，而是让客户清楚每一步为什么存在。"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-6"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
                STEP 0{index + 1}
              </p>
              <p className="mt-4 text-xl font-semibold text-[var(--color-ink)]">
                {step.title}
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
