import { SectionHeading } from "@/components/section-heading";
import { principles, siteConfig, timeline } from "@/lib/site-content";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "关于我们",
  "了解衡准顾问的团队背景、工作原则、发展历程与专业服务理念。",
);

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <SectionHeading
        eyebrow="关于我们"
        title="不是把公司讲得更大，而是把判断标准讲清楚"
        description={`${siteConfig.companyName}聚焦高信任型业务场景，帮助团队把战略、流程、组织和客户沟通拉回同一套逻辑。`}
      />

      <section className="mt-14 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[2rem] border border-[var(--color-border)] bg-white p-8">
          <p className="text-2xl font-semibold text-[var(--color-ink)]">我们的原则</p>
          <div className="mt-6 grid gap-4">
            {principles.map((principle) => (
              <div
                key={principle}
                className="rounded-[1.5rem] bg-[var(--color-panel)] p-5 text-sm leading-7 text-[var(--color-muted)]"
              >
                {principle}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-[var(--color-border)] bg-[linear-gradient(180deg,_#102847,_#17395f)] p-8 text-white">
          <p className="text-2xl font-semibold">团队画像</p>
          <div className="mt-6 space-y-4 text-sm leading-8 text-[var(--color-subtle)]">
            <p>
              顾问团队成员来自咨询、运营、销售管理、客户成功与项目交付岗位，理解纸面方案和日常执行之间的真实张力。
            </p>
            <p>
              我们不把所有问题抽象成统一模型，而是先识别不同业务中的关键变量，再决定投入顺序和组织方式。
            </p>
            <p>
              对客户而言，真正重要的不是我们讲过多少方法论，而是这些方法能否进入组织日常运转，并稳定地产生结果。
            </p>
          </div>
        </div>
      </section>

      <section className="mt-20">
        <SectionHeading
          eyebrow="发展历程"
          title="持续聚焦复杂业务中的协同与信任问题"
          description="这条时间线的价值，不在于展示历史，而在于解释我们为什么持续聚焦这类问题。"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {timeline.map((item) => (
            <div
              key={item.year}
              className="rounded-[1.75rem] border border-[var(--color-border)] bg-white p-6"
            >
              <p className="text-3xl font-semibold text-[var(--color-primary)]">
                {item.year}
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
