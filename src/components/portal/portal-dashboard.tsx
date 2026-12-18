"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Drawer } from "@/components/drawer";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CheckMark,
  ChevronRight,
  Clock,
  Download,
  FileText,
  Lock,
  MapPin,
  Phone,
  Video,
} from "@/components/icons";
import type { Dictionary } from "@/lib/i18n";

type TabKey = "overview" | "history" | "documents";

export type PortalConsultation = {
  id: string;
  reference: string;
  topic: string;
  service: string;
  date: string;
  day: string;
  month: string;
  time: string;
  startsAt: number;
  duration: string;
  mode: string;
  modeKey: "video" | "office" | "phone";
  status: string;
  statusKey: "completed" | "scheduled" | "cancelled";
  lawyer: string;
  agenda: string;
  nextStep: string;
};

export type PortalDocument = {
  id: string;
  name: string;
  category: string;
  uploaded: string;
  size: string;
  status: string;
  statusKey: "verified" | "in_review" | "needed";
};

export type PortalRequirement = {
  id: string;
  label: string;
  note: string;
  status: string;
  statusKey: "needed" | "received" | "verified";
};

export type PortalCase = {
  service: string;
  status: string;
  renewal: string;
  progress: number;
  steps: Array<{
    label: string;
    note?: string;
    state: "done" | "current" | "upcoming";
  }>;
};

export type PortalComplianceReminder = {
  id: string;
  title: string;
  hint: string;
  dueDate: string;
  badge: string;
  urgent?: boolean;
};

type PortalDashboardProps = {
  copy: Dictionary["portal"]["dashboard"];
  caseData: PortalCase | null;
  consultations: PortalConsultation[];
  documents: PortalDocument[];
  requirements: PortalRequirement[];
  complianceReminders: PortalComplianceReminder[];
  nextConsultation: PortalConsultation | null;
  documentCounts: { verified: number; inReview: number; needed: number };
  uploadSlot: ReactNode;
  followUpHref: string;
};

const consultationStatusClass: Record<
  PortalConsultation["statusKey"],
  string
> = {
  completed: "border-emerald-200 bg-emerald-50 text-emerald-800",
  scheduled: "border-gold/50 bg-gold/10 text-navy",
  cancelled: "border-slate-200 bg-slate-50 text-slate-500",
};

const documentStatusClass: Record<PortalDocument["statusKey"], string> = {
  verified: "border-emerald-200 bg-emerald-50 text-emerald-800",
  in_review: "border-amber-200 bg-amber-50 text-amber-900",
  needed: "border-red-200 bg-red-50 text-red-800",
};

const requirementStatusClass: Record<
  PortalRequirement["statusKey"],
  string
> = {
  needed: "border-red-200 bg-red-50 text-red-800",
  received: "border-amber-200 bg-amber-50 text-amber-900",
  verified: "border-emerald-200 bg-emerald-50 text-emerald-800",
};

const modeIcon = {
  video: Video,
  office: MapPin,
  phone: Phone,
} as const;

function modeGlyph(mode: PortalConsultation["modeKey"]) {
  const Icon = modeIcon[mode] ?? Video;
  return <Icon className="h-4 w-4" />;
}

export function PortalDashboard({
  copy,
  caseData,
  consultations,
  documents,
  requirements,
  complianceReminders,
  nextConsultation,
  documentCounts,
  uploadSlot,
  followUpHref,
}: PortalDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [selected, setSelected] = useState<PortalConsultation | null>(null);

  const tabs: Array<{ key: TabKey; label: string; count?: number }> = [
    { key: "overview", label: copy.tabs.overview },
    { key: "history", label: copy.tabs.history, count: consultations.length },
    { key: "documents", label: copy.tabs.documents, count: documents.length },
  ];
  const activeIndex = tabs.findIndex((tab) => tab.key === activeTab);

  return (
    <div>
      <div
        role="tablist"
        aria-label={copy.eyebrow}
        className="relative grid grid-cols-3 border border-navy/10 bg-white p-1"
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] bg-navy transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.key}
            aria-controls={`portal-panel-${tab.key}`}
            onClick={() => setActiveTab(tab.key)}
            className={`relative z-10 flex items-center justify-center gap-2 px-2 py-2.5 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
              activeTab === tab.key
                ? "text-white"
                : "text-navy/65 hover:text-navy"
            }`}
          >
            {tab.label}
            {typeof tab.count === "number" ? (
              <span
                className={`hidden rounded-full px-1.5 py-0.5 text-[10px] tabular-nums sm:inline ${
                  activeTab === tab.key
                    ? "bg-white/15 text-white"
                    : "bg-navy/5 text-navy/60"
                }`}
              >
                {tab.count}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      <div
        key={activeTab}
        id={`portal-panel-${activeTab}`}
        role="tabpanel"
        className="tab-panel mt-6"
      >
        {activeTab === "overview" ? (
          <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
            {caseData ? (
              <section className="border border-navy/10 bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow">{copy.serviceLabel}</p>
                    <p className="mt-2 font-display text-2xl text-navy">
                      {caseData.service}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 border border-gold/50 bg-gold/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-navy">
                    <span aria-hidden="true" className="h-1.5 w-1.5 bg-gold" />
                    {caseData.status}
                  </span>
                </div>

                <dl className="mt-6 grid gap-4 border-t border-navy/10 pt-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/55">
                      {copy.renewalLabel}
                    </dt>
                    <dd className="mt-1 flex items-center gap-2 text-sm font-medium text-navy">
                      <CalendarDays className="h-4 w-4 text-gold" />
                      {caseData.renewal}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/55">
                      {copy.documentsHeading}
                    </dt>
                    <dd className="mt-1 flex items-center gap-2 text-sm font-medium text-navy">
                      <FileText className="h-4 w-4 text-gold" />
                      {documents.length}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 border-t border-navy/10 pt-6">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="eyebrow">{copy.timelineHeading}</h3>
                    <span className="text-xs font-semibold tabular-nums text-navy/55">
                      {Math.round(caseData.progress * 100)}%
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="mt-3 h-1 w-full overflow-hidden bg-navy/10"
                  >
                    <div
                      className="h-1 bg-gold transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ width: `${Math.round(caseData.progress * 100)}%` }}
                    />
                  </div>
                  <ol className="mt-5">
                    {caseData.steps.map((step, index) => (
                      <li
                        key={`${step.label}-${index}`}
                        className="relative flex gap-3 pb-4 last:pb-0"
                      >
                        {index < caseData.steps.length - 1 ? (
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-[13px] top-7 w-px bg-navy/10"
                          />
                        ) : null}
                        <span
                          className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[11px] font-semibold transition-colors duration-300 ${
                            step.state === "done"
                              ? "border-gold bg-gold text-navy"
                              : step.state === "current"
                                ? "border-navy bg-navy text-white"
                                : "border-navy/20 bg-white text-navy/40"
                          }`}
                        >
                          {step.state === "done" ? (
                            <CheckMark className="h-3.5 w-3.5" />
                          ) : (
                            index + 1
                          )}
                        </span>
                        <span className="min-w-0 pt-0.5">
                          <span
                            className={`block text-sm leading-5 ${
                              step.state === "current"
                                ? "font-semibold text-navy"
                                : "text-navy/70"
                            }`}
                          >
                            {step.label}
                          </span>
                          {step.note ? (
                            <span className="mt-1 block text-xs leading-5 text-navy/55">
                              {step.note}
                            </span>
                          ) : null}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>
            ) : (
              <section className="border border-navy/10 bg-white p-6">
                <p className="text-sm text-navy/70">{copy.noCase}</p>
              </section>
            )}

            <div className="space-y-6">
              <section className="flex flex-col justify-between border border-navy/10 bg-navy p-6 text-white">
                <div>
                  <p className="eyebrow-on-dark">{copy.nextConsultation}</p>
                  {nextConsultation ? (
                    <>
                      <p className="mt-3 font-display text-2xl">
                        {nextConsultation.date}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-sm text-white/75">
                        <Clock className="h-4 w-4 text-gold" />
                        {nextConsultation.time} · {nextConsultation.duration}
                      </p>
                      <p className="mt-4 text-sm font-medium">
                        {nextConsultation.topic}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-xs text-white/65">
                        {modeGlyph(nextConsultation.modeKey)}
                        {nextConsultation.mode} · {nextConsultation.lawyer}
                      </p>
                    </>
                  ) : (
                    <p className="mt-4 text-sm leading-6 text-white/70">
                      {copy.nextConsultationEmpty}
                    </p>
                  )}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {nextConsultation ? (
                    <button
                      type="button"
                      onClick={() => setSelected(nextConsultation)}
                      className="inline-flex items-center gap-2 bg-gold px-4 py-2.5 text-xs font-semibold text-navy transition-[transform,background-color] duration-200 hover:bg-gold-soft active:scale-[0.97]"
                    >
                      {copy.viewDetail}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : null}
                  <Link
                    href={followUpHref}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-gold-soft underline decoration-gold underline-offset-4 transition-colors hover:text-white"
                  >
                    {copy.bookFollowUp}
                  </Link>
                </div>
              </section>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  {
                    label: copy.documentsVerified,
                    value: documentCounts.verified,
                    dot: "bg-emerald-500",
                  },
                  {
                    label: copy.documentsInReview,
                    value: documentCounts.inReview,
                    dot: "bg-amber-500",
                  },
                  {
                    label: copy.documentsNeeded,
                    value: documentCounts.needed,
                    dot: "bg-red-400",
                  },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setActiveTab("documents")}
                    className="group border border-navy/10 bg-white p-4 text-left transition-[border-color,background-color] duration-200 hover:border-gold/60 hover:bg-mist"
                  >
                    <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-navy/55">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 ${item.dot}`}
                      />
                      {item.label}
                    </span>
                    <span className="mt-2 block font-display text-2xl text-navy tabular-nums">
                      {item.value}
                    </span>
                  </button>
                ))}
              </div>

              {complianceReminders.length > 0 ? (
                <section className="border border-navy/10 bg-white p-5 sm:p-6">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gold" />
                    <h3 className="eyebrow">{copy.compliance.heading}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-navy/65">
                    {copy.compliance.intro}
                  </p>
                  <ul className="mt-4 divide-y divide-navy/10">
                    {complianceReminders.map((reminder) => (
                      <li
                        key={reminder.id}
                        className="flex flex-wrap items-start justify-between gap-2 py-3 first:pt-0 last:pb-0"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-navy">
                            {reminder.title}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-4 text-navy/60">
                            {reminder.hint}
                          </p>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="text-xs font-medium tabular-nums text-navy">
                            {reminder.dueDate}
                          </p>
                          <span
                            className={`mt-0.5 inline-block text-[10px] font-semibold uppercase tracking-[0.1em] ${
                              reminder.urgent ? "text-red-700" : "text-gold"
                            }`}
                          >
                            {reminder.badge}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>
          </div>
        ) : null}

        {activeTab === "history" ? (
          <section className="border border-navy/10 bg-white">
            <div className="border-b border-navy/10 px-5 py-4 sm:px-6">
              <h2 className="font-display text-xl text-navy">
                {copy.historyHeading}
              </h2>
              <p className="mt-1 text-sm text-navy/60">{copy.historyIntro}</p>
            </div>

            {consultations.length > 0 ? (
              <ul>
                {consultations.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="group relative flex w-full items-center gap-4 border-b border-navy/10 px-4 py-4 text-left transition-colors duration-200 last:border-b-0 hover:bg-mist sm:px-6"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-0.5 origin-top scale-y-0 bg-gold transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
                      />
                      <span className="w-12 shrink-0 border-r border-navy/10 pr-4 text-center">
                        <span className="block font-display text-xl text-navy tabular-nums">
                          {item.day}
                        </span>
                        <span className="block text-[10px] uppercase tracking-[0.14em] text-navy/55">
                          {item.month}
                        </span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-navy">
                          {item.topic}
                        </span>
                        <span className="mt-1 block truncate text-xs text-navy/60">
                          {item.service} · {item.time} · {item.mode}
                        </span>
                      </span>
                      <span
                        className={`hidden shrink-0 border px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] sm:inline-flex ${
                          consultationStatusClass[item.statusKey]
                        }`}
                      >
                        {item.status}
                      </span>
                      <ChevronRight className="h-4 w-4 shrink-0 text-navy/35 transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-gold" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-6 py-10 text-sm text-navy/60">{copy.historyEmpty}</p>
            )}
          </section>
        ) : null}

        {activeTab === "documents" ? (
          <div className="space-y-6">
            <section className="border border-navy/10 bg-white">
              <div className="border-b border-navy/10 px-5 py-4 sm:px-6">
                <h2 className="font-display text-xl text-navy">
                  {copy.requirementsHeading}
                </h2>
                <p className="mt-1 text-sm text-navy/60">
                  {copy.requirementsIntro}
                </p>
              </div>

              {requirements.length > 0 ? (
                <ul className="divide-y divide-navy/10 px-5 sm:px-6">
                  {requirements.map((requirement) => (
                    <li
                      key={requirement.id}
                      className="flex items-start gap-3 py-3.5"
                    >
                      <span
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border ${
                          requirement.statusKey === "needed"
                            ? "border-red-200 bg-red-50 text-red-700"
                            : "border-navy/10 bg-mist text-navy/60"
                        }`}
                      >
                        <FileText className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-navy">
                          {requirement.label}
                        </span>
                        {requirement.note ? (
                          <span className="mt-0.5 block text-xs leading-5 text-navy/55">
                            {requirement.note}
                          </span>
                        ) : null}
                      </span>
                      <span
                        className={`shrink-0 border px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] ${
                          requirementStatusClass[requirement.statusKey]
                        }`}
                      >
                        {requirement.status}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-5 py-8 text-sm text-navy/60 sm:px-6">
                  {copy.requirementsEmpty}
                </p>
              )}
            </section>

            <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
            <section className="border border-navy/10 bg-white">
              <div className="border-b border-navy/10 px-5 py-4 sm:px-6">
                <h2 className="font-display text-xl text-navy">
                  {copy.documentsHeading}
                </h2>
                <p className="mt-1 text-sm text-navy/60">
                  {copy.documentsIntro}
                </p>
              </div>

              {documents.length > 0 ? (
                <ul className="px-5 sm:px-6">
                  {documents.map((document) => (
                    <li
                      key={document.id}
                      className="group flex items-start gap-3 border-b border-navy/10 py-4 last:border-b-0"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-navy/10 bg-mist text-navy transition-colors duration-200 group-hover:border-gold/50 group-hover:text-gold">
                        <FileText className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block break-all text-sm font-medium text-navy">
                          {document.name}
                        </span>
                        <span className="mt-1 block text-xs text-navy/55">
                          {document.category} · {document.uploaded} ·{" "}
                          {document.size}
                        </span>
                      </span>
                      <span
                        className={`hidden shrink-0 border px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] sm:inline-flex ${
                          documentStatusClass[document.statusKey]
                        }`}
                      >
                        {document.status}
                      </span>
                      <a
                        href={`/api/portal/documents/${document.id}`}
                        aria-label={`${copy.download}: ${document.name}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center border border-navy/10 text-navy/60 transition-[transform,border-color,color] duration-200 hover:border-gold hover:text-gold active:scale-95"
                      >
                        <Download className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-6 py-10 text-sm text-navy/60">
                  {copy.documentsEmpty}
                </p>
              )}

              <p className="mx-5 mb-5 flex items-start gap-2 border-l-2 border-gold pl-3 text-xs leading-5 text-navy/60 sm:mx-6">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                {copy.confidential}
              </p>
            </section>

            <section className="border border-navy/10 bg-white p-5 sm:p-6">
              {uploadSlot}
              <p className="mt-4 flex items-start gap-2 border-l-2 border-gold pl-3 text-xs leading-5 text-navy/60">
                <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                {copy.uploadSecurity}
              </p>
            </section>
            </div>
          </div>
        ) : null}
      </div>

      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        eyebrow={copy.detail.heading}
        title={selected?.topic ?? ""}
        closeLabel={copy.detail.close}
      >
        {selected ? (
          <>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                  consultationStatusClass[selected.statusKey]
                }`}
              >
                {selected.status}
              </span>
              <span className="text-xs text-navy/55">
                {copy.detail.reference}: {selected.reference}
              </span>
            </div>

            <dl className="mt-6 divide-y divide-navy/10 border-y border-navy/10">
              {[
                { label: copy.detail.date, value: selected.date },
                { label: copy.detail.time, value: selected.time },
                { label: copy.detail.duration, value: selected.duration },
                { label: copy.detail.mode, value: selected.mode },
                { label: copy.detail.service, value: selected.service },
                { label: copy.detail.with, value: selected.lawyer },
              ].map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-[110px_1fr] gap-3 py-2.5"
                >
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-navy/50">
                    {row.label}
                  </dt>
                  <dd className="text-sm text-navy">{row.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 border-l-2 border-gold pl-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/55">
                {copy.detail.agenda}
              </p>
              <p className="mt-2 text-sm leading-6 text-navy/75">
                {selected.agenda}
              </p>
            </div>

            <div className="mt-6 bg-mist p-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/55">
                {copy.detail.nextStep}
              </p>
              <p className="mt-2 text-sm leading-6 text-navy/75">
                {selected.nextStep}
              </p>
            </div>
          </>
        ) : null}
      </Drawer>
    </div>
  );
}
