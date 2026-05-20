"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/lib/site-content";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const company = String(formData.get("company") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const demand = String(formData.get("demand") ?? "");

    const subject = encodeURIComponent(`官网咨询 - ${company || name || "新线索"}`);
    const body = encodeURIComponent(
      `联系人：${name}\n公司：${company}\n电话：${phone}\n需求：${demand}`,
    );

    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <div className="rounded-[2rem] border border-[var(--color-border)] bg-white p-8 shadow-[0_20px_70px_rgba(10,29,53,0.08)]">
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid gap-5 md:grid-cols-2">
          <label className="grid gap-2 text-sm text-[var(--color-muted)]">
            联系人
            <input
              required
              name="name"
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-panel)] px-4 py-3 text-[var(--color-ink)] outline-none transition focus:border-[var(--color-primary)]"
              placeholder="请填写姓名"
            />
          </label>
          <label className="grid gap-2 text-sm text-[var(--color-muted)]">
            公司名称
            <input
              required
              name="company"
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-panel)] px-4 py-3 text-[var(--color-ink)] outline-none transition focus:border-[var(--color-primary)]"
              placeholder="请填写公司或团队名称"
            />
          </label>
        </div>

        <label className="grid gap-2 text-sm text-[var(--color-muted)]">
          联系电话
          <input
            required
            name="phone"
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-panel)] px-4 py-3 text-[var(--color-ink)] outline-none transition focus:border-[var(--color-primary)]"
            placeholder="请填写手机号或座机"
          />
        </label>

        <label className="grid gap-2 text-sm text-[var(--color-muted)]">
          当前需求
          <textarea
            required
            name="demand"
            rows={5}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-panel)] px-4 py-3 text-[var(--color-ink)] outline-none transition focus:border-[var(--color-primary)]"
            placeholder="例如：我们正在遇到增长放缓、流程混乱、官网缺乏信任转化等问题"
          />
        </label>

        <button
          type="submit"
          className="w-full rounded-full bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-primary-strong)]"
        >
          发送咨询邮件
        </button>
      </form>

      <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
        {submitted
          ? "已调用本地邮件客户端，请确认并发送邮件。"
          : "提交后会自动唤起邮件客户端，并把需求内容带入邮件正文。"}
      </p>
    </div>
  );
}
