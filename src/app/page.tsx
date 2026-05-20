import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";
import {
  featuredCases,
  processSteps,
  services,
  siteConfig,
  trustMetrics,
} from "@/lib/site-content";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "首页",
  "专业服务型企业官网首页，展示衡准顾问的核心服务、方法路径、案例结果与联系入口。",
);

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(174,198,228,0.55),_transparent_34%),radial-gradient(circle_at_80%_20%,_rgba(191,160,119,0.20),_transparent_20%)]" />
        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-10 lg:py-28">
          <div className="relative space-y-8">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--color-primary)]">
              Professional Service Website
            </p>
            <div className="space-y-6">
              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-tight text-[var(--color-ink)] md:text-6xl">
                帮助专业服务机构把
                <span className="text-[var(--color-primary)]">战略、交付与信任</span>
                讲清楚，也做扎实。
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-[var(--color-muted)]">
                {siteConfig.description}
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="rounded-full bg-[var(--color-primary)] px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-[var(--color-primary-strong)]"
              >
                预约沟通
              </Link>
              <Link
                href="/cases"
                className="rounded-full border border-[var(--color-border)] px-6 py-3 text-center text-sm font-semibold text-[var(--color-ink)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                查看案例
              </Link>
            </div>

            <div className="grid gap-4 border-t border-[var(--color-border)] pt-8 text-sm text-[var(--color-muted)] sm:grid-cols-3">
              <p>适用对象：处在增长与协同瓶颈中的专业服务团队</p>
              <p>核心能力：战略梳理、流程优化、组织协同、客户增长</p>
              <p>沟通方式：48 小时内完成初步诊断与行动框架反馈</p>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-white/60 bg-[linear-gradient(180deg,_rgba(255,255,255,0.92),_rgba(241,245,249,0.96))] p-8 shadow-[0_24px_80px_rgba(9,26,48,0.10)]">
              <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-5">
                <div>
                  <p className="text-sm font-semibold text-[var(--color-ink)]">
                    关键判断
                  </p>
                  <p className="mt-1 text-sm text-[var(--color-muted)]">
                    客户首先相信的是判断力，而不是漂亮词汇。
                  </p>
                </div>
                <div className="rounded-full bg-[var(--color-accent)] px-4 py-2 text-xs font-semibold text-[var(--color-ink)]">
                  Trust First
                </div>
              </div>

              <div className="mt-6 grid gap-4">
                {trustMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-3xl border border-[var(--color-border)] bg-white/80 p-5 transition hover:-translate-y-1"
                  >
                    <p className="text-3xl font-semibold text-[var(--color-primary)]">
                      {metric.value}
                    </p>
                    <p className="mt-2 text-base font-medium text-[var(--color-ink)]">
                      {metric.label}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <SectionHeading
          eyebrow="信任锚点"
          title="让访客在最短时间内看到可信证据"
          description="企业官网的任务不是把所有事情都讲一遍，而是让用户尽快完成三个判断：你是否专业、是否靠谱、是否值得继续沟通。"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {trustMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-[1.75rem] border border-[var(--color-border)] bg-white p-6 shadow-[0_16px_48px_rgba(15,35,60,0.06)]"
            >
              <p className="text-4xl font-semibold text-[var(--color-ink)]">
                {metric.value}
              </p>
              <p className="mt-3 text-lg font-medium text-[var(--color-ink)]">
                {metric.label}
              </p>
              <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[var(--color-panel)]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <SectionHeading
            eyebrow="核心服务"
            title="把复杂经营问题拆成能执行的动作"
            description="我们不把服务写成抽象词表，而是围绕企业常见的卡点组织成可识别、可合作的模块。"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-[2rem] border border-[var(--color-border)] bg-white p-8 shadow-[0_16px_48px_rgba(15,35,60,0.06)]"
              >
                <p className="text-2xl font-semibold text-[var(--color-ink)]">
                  {service.title}
                </p>
                <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">
                  {service.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {service.points.map((point) => (
                    <span
                      key={point}
                      className="rounded-full bg-[var(--color-panel)] px-4 py-2 text-sm text-[var(--color-muted)]"
                    >
                      {point}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <SectionHeading
          eyebrow="合作方式"
          title="让客户知道你们具体怎么做"
          description="越是专业服务，越不能让用户自己猜合作过程。把方法讲清楚，本身就是建立信任的一部分。"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {processSteps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-[1.75rem] border border-[var(--color-border)] bg-white p-6"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
                0{index + 1}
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

      <section className="bg-[var(--color-ink)]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <SectionHeading
            eyebrow="精选案例"
            title="不靠口号，靠结果证明"
            description="案例的任务不是展示行业覆盖有多广，而是让潜在客户看到：你们能处理什么复杂度的问题，以及最后带来了什么变化。"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featuredCases.map((item) => (
              <article
                key={item.name}
                className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                  {item.name}
                </p>
                <div className="mt-6 space-y-4 text-sm leading-7 text-[var(--color-subtle)]">
                  <p>
                    <span className="font-semibold text-white">问题：</span>
                    {item.challenge}
                  </p>
                  <p>
                    <span className="font-semibold text-white">动作：</span>
                    {item.action}
                  </p>
                  <p>
                    <span className="font-semibold text-white">结果：</span>
                    {item.outcome}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="团队与理念"
            title="团队背景要服务于可信判断，而不是自我介绍"
            description="真正有效的团队介绍，不是把简历堆满页面，而是让客户理解你们为什么能做成这类事，以及会用什么标准做判断。"
          />
          <div className="grid gap-4">
            {[
              "顾问团队横跨咨询、运营、业务管理与客户成功岗位，理解方案与执行之间的落差。",
              "我们强调判断先于动作，因此所有项目都会先识别关键约束，再决定资源投入位置。",
              "面对高信任型业务场景，官网、内容、流程和组织机制必须彼此一致，不能各讲各话。",
            ].map((point) => (
              <div
                key={point}
                className="rounded-[1.5rem] border border-[var(--color-border)] bg-[var(--color-panel)] p-6 text-base leading-8 text-[var(--color-muted)]"
              >
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <div className="rounded-[2.5rem] bg-[linear-gradient(135deg,_#0f2747,_#173d6c)] px-8 py-12 text-white lg:flex lg:items-center lg:justify-between lg:px-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
              下一步
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              如果你已经知道问题存在，但还说不清该从哪里开始，就先做一次诊断沟通。
            </h2>
            <p className="mt-4 text-base leading-8 text-[var(--color-subtle)]">
              我们会先判断问题边界、优先级和是否值得进入正式项目，而不是急着卖完整方案。
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-4 lg:mt-0">
            <Link
              href="/contact"
              className="rounded-full bg-white px-6 py-3 text-center text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-accent)]"
            >
              预约沟通
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-white/20 px-6 py-3 text-center text-sm font-semibold text-white transition hover:border-white"
            >
              查看服务详情
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
