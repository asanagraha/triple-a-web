"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Drawer } from "@/components/drawer";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  ChevronRight,
  Clock,
  FileText,
  Mail,
  MapPin,
  Phone,
  User,
  Video,
} from "@/components/icons";

export type AdminConsultation = {
  id: string;
  reference: string;
  clientId: string;
  clientName: string;
  company: string;
  email: string;
  service: string;
  topic: string;
  startsAt: number;
  date: string;
  day: string;
  weekday: string;
  time: string;
  duration: string;
  modeKey: "video" | "office" | "phone";
  mode: string;
  statusKey: "scheduled" | "completed" | "cancelled";
  status: string;
  lawyer: string;
  files: AdminDocument[];
};

export type AdminDocument = {
  id: string;
  name: string;
  category: string;
  uploaded: string;
  size: string;
  statusKey: "verified" | "in_review" | "needed";
  status: string;
};

export type AdminFileRow = AdminDocument & {
  clientId: string;
  clientName: string;
  company: string;
};

type AdminScheduleBoardProps = {
  consultations: AdminConsultation[];
  files: AdminFileRow[];
  now: number;
};

type TabKey = "schedule" | "files";
type RangeKey = "upcoming" | "past" | "all";

const consultationStatusStyles: Record<AdminConsultation["statusKey"], string> = {
  scheduled: "border-gold/50 bg-gold/10 text-navy",
  completed: "border-emerald-200 bg-emerald-50 text-emerald-800",
  cancelled: "border-slate-200 bg-slate-50 text-slate-500",
};

const documentStatusStyles: Record<AdminDocument["statusKey"], string> = {
  verified: "border-emerald-200 bg-emerald-50 text-emerald-800",
  in_review: "border-amber-200 bg-amber-50 text-amber-900",
  needed: "border-red-200 bg-red-50 text-red-800",
};

const modeIcon = {
  video: Video,
  office: MapPin,
  phone: Phone,
} as const;

const modeClass =
  "inline-flex items-center gap-2 text-xs text-slate-600 transition-colors duration-200 group-hover:text-slate-900";

export function AdminScheduleBoard({
  consultations,
  files,
  now,
}: AdminScheduleBoardProps) {
  const [tab, setTab] = useState<TabKey>("schedule");
  const [range, setRange] = useState<RangeKey>("upcoming");
  const [active, setActive] = useState<AdminConsultation | null>(null);

  const upcoming = useMemo(
    () =>
      consultations.filter(
        (item) => item.statusKey !== "cancelled" && item.startsAt >= now,
      ),
    [consultations, now],
  );

  const past = useMemo(
    () =>
      consultations
        .filter(
          (item) => item.statusKey === "cancelled" || item.startsAt < now,
        )
        .sort((a, b) => b.startsAt - a.startsAt),
    [consultations, now],
  );

  const scheduledFiles = consultations.reduce(
    (total, item) => total + item.files.length,
    0,
  );

  const visible = useMemo(() => {
    if (range === "upcoming") return [...upcoming].sort((a, b) => a.startsAt - b.startsAt);
    if (range === "past") return past;
    return [...consultations].sort((a, b) => a.startsAt - b.startsAt);
  }, [range, upcoming, past, consultations]);

  const counts = {
    upcoming: upcoming.length,
    past: past.length,
    all: consultations.length,
  };

  const tabs: Array<{ key: TabKey; label: string; count: number }> = [
    { key: "schedule", label: "Consultation schedule", count: consultations.length },
    { key: "files", label: "File status", count: files.length },
  ];

  return (
    <section className="border border-slate-200 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-4 py-3 sm:px-5">
        <div className="relative grid grid-cols-2 gap-1 bg-slate-100/80 p-1">
          <span
            aria-hidden="true"
            className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/2)] bg-white shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(${tab === "files" ? 100 : 0}%)` }}
          />
          {tabs.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={tab === item.key}
              onClick={() => setTab(item.key)}
              className={`relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap px-3 py-1.5 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                tab === item.key
                  ? "text-slate-900"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {item.label}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                  tab === item.key
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-500"
                }`}
              >
                {item.count}
              </span>
            </button>
          ))}
        </div>

        <Link
          href="/en/contact"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 transition-colors hover:text-slate-900"
        >
          Open booking form
          <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {tab === "schedule" ? (
        <div key="schedule" className="tab-panel">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-1" role="group" aria-label="Schedule range">
              {(
                [
                  { key: "upcoming", label: "Upcoming" },
                  { key: "past", label: "Past" },
                  { key: "all", label: "All" },
                ] as const
              ).map((item) => (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={range === item.key}
                  onClick={() => setRange(item.key)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold transition-[background-color,color] duration-200 active:scale-[0.97] ${
                    range === item.key
                      ? "bg-navy text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                  <span
                    className={`tabular-nums ${
                      range === item.key ? "text-white/70" : "text-slate-400"
                    }`}
                  >
                    {counts[item.key]}
                  </span>
                </button>
              ))}
            </div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-slate-400">
              Times shown in WIB
            </p>
          </div>

          {visible.length === 0 ? (
            <p className="px-5 py-10 text-sm text-slate-500">
              No consultations in this view. Bookings from the public form appear
              here once confirmed.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50/80 text-[11px] uppercase tracking-[0.1em] text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Client / matter</th>
                    <th className="px-4 py-3 font-semibold">When</th>
                    <th className="px-4 py-3 font-semibold">Format</th>
                    <th className="px-4 py-3 font-semibold">Owner</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold" aria-label="Actions" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visible.map((item) => {
                    const ModeIcon = modeIcon[item.modeKey];
                    return (
                      <tr
                        key={item.id}
                        className="group cursor-pointer transition-[background-color,box-shadow] duration-200 hover:bg-slate-50/90 hover:shadow-[inset_3px_0_0_#B59449]"
                        onClick={() => setActive(item)}
                      >
                        <td className="px-5 py-4">
                          <p className="font-medium text-slate-900">
                            {item.clientName}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {item.service}
                            {item.company ? ` · ${item.company}` : ""}
                          </p>
                        </td>
                        <td className="px-4 py-4 text-xs text-slate-600">
                          <span className="block font-medium text-slate-800">
                            {item.weekday} {item.date}
                          </span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Clock className="h-3 w-3 text-slate-400" />
                            {item.time} · {item.duration}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <span className={modeClass}>
                            <ModeIcon className="h-4 w-4 text-slate-400 transition-colors duration-200 group-hover:text-gold" />
                            {item.mode}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-xs text-slate-600">
                          {item.lawyer}
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex whitespace-nowrap border px-2.5 py-1 text-[11px] font-semibold ${consultationStatusStyles[item.statusKey]}`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="px-4 py-4 text-right">
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation();
                              setActive(item);
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 transition-colors duration-200 hover:text-slate-900"
                          >
                            View
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : (
        <div key="files" className="tab-panel">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-3 sm:px-5">
            <p className="text-xs text-slate-500">
              {scheduledFiles} files attached to consultations · {files.length}{" "}
              documents in the portal
            </p>
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] text-slate-400">
              <FileText className="h-3.5 w-3.5" />
              Verified · In review · Needed
            </span>
          </div>

          {files.length === 0 ? (
            <p className="px-5 py-10 text-sm text-slate-500">
              No documents have been uploaded yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50/80 text-[11px] uppercase tracking-[0.1em] text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Document</th>
                    <th className="px-4 py-3 font-semibold">Client</th>
                    <th className="px-4 py-3 font-semibold">Category</th>
                    <th className="px-4 py-3 font-semibold">Uploaded</th>
                    <th className="px-4 py-3 font-semibold">Size</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {files.map((file) => (
                    <tr
                      key={file.id}
                      className="group transition-[background-color,box-shadow] duration-200 hover:bg-slate-50/90 hover:shadow-[inset_3px_0_0_#B59449]"
                    >
                      <td className="px-5 py-4">
                        <Link
                          href={`/admin/clients/${file.clientId}`}
                          className="flex items-start gap-2.5"
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border border-slate-200 bg-white text-slate-500 transition-colors duration-200 group-hover:border-gold/60 group-hover:text-gold">
                            <FileText className="h-4 w-4" />
                          </span>
                          <span>
                            <span className="block font-medium text-slate-900">
                              {file.name}
                            </span>
                            <span className="mt-0.5 block text-xs text-slate-500">
                              Portal upload
                            </span>
                          </span>
                        </Link>
                      </td>
                      <td className="px-4 py-4 text-xs text-slate-600">
                        <span className="block font-medium text-slate-800">
                          {file.clientName}
                        </span>
                        {file.company}
                      </td>
                      <td className="px-4 py-4 text-xs text-slate-600">
                        {file.category}
                      </td>
                      <td className="px-4 py-4 text-xs text-slate-500">
                        {file.uploaded}
                      </td>
                      <td className="px-4 py-4 text-xs tabular-nums text-slate-500">
                        {file.size}
                      </td>
                      <td className="px-4 py-4">
                        <span
                          className={`inline-flex whitespace-nowrap border px-2.5 py-1 text-[11px] font-semibold ${documentStatusStyles[file.statusKey]}`}
                        >
                          {file.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      <Drawer
        open={Boolean(active)}
        onClose={() => setActive(null)}
        eyebrow="Consultation detail"
        title={active ? active.topic : ""}
        closeLabel="Close consultation detail"
      >
        {active ? (
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`inline-flex border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                  consultationStatusStyles[active.statusKey]
                }`}
              >
                {active.status}
              </span>
              <span className="text-xs text-slate-500">
                {active.reference}
              </span>
            </div>

            <dl className="mt-6 divide-y divide-slate-100 border-y border-slate-200">
              <div className="grid grid-cols-[104px_1fr] gap-3 py-3">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                  When
                </dt>
                <dd className="text-sm text-slate-900">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 text-gold" />
                    {active.weekday} {active.date}, {active.time} WIB
                  </span>
                  <span className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" />
                    {active.duration}
                  </span>
                </dd>
              </div>
              <div className="grid grid-cols-[104px_1fr] gap-3 py-3">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                  Client
                </dt>
                <dd className="text-sm text-slate-900">
                  <span className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-gold" />
                    {active.clientName}
                  </span>
                  <span className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                    <Mail className="h-3.5 w-3.5" />
                    {active.email}
                  </span>
                </dd>
              </div>
              <div className="grid grid-cols-[104px_1fr] gap-3 py-3">
                <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                  Matter
                </dt>
                <dd className="text-sm text-slate-900">
                  <span className="flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-gold" />
                    {active.service}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    {active.company || "Individual client"} · {active.mode} ·{" "}
                    {active.lawyer}
                  </span>
                </dd>
              </div>
            </dl>

            <section className="mt-6">
              <div className="flex items-center justify-between">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                  Files on this matter
                </h3>
                <span className="text-xs text-slate-400">
                  {active.files.length}
                </span>
              </div>
              {active.files.length > 0 ? (
                <ul className="mt-3 divide-y divide-slate-100 border-y border-slate-200">
                  {active.files.map((file) => (
                    <li
                      key={file.id}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <span className="flex min-w-0 items-start gap-2">
                        <FileText className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                        <span className="min-w-0">
                          <span className="block truncate text-sm text-slate-800">
                            {file.name}
                          </span>
                          <span className="block text-xs text-slate-500">
                            {file.category} · {file.uploaded} · {file.size}
                          </span>
                        </span>
                      </span>
                      <span
                        className={`shrink-0 border px-2 py-0.5 text-[10px] font-semibold ${documentStatusStyles[file.statusKey]}`}
                      >
                        {file.status}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 border border-dashed border-slate-200 px-4 py-5 text-xs leading-5 text-slate-500">
                  No files have been uploaded for this consultation yet. Documents
                  uploaded in the client portal appear here automatically.
                </p>
              )}
            </section>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={`/admin/schedule/${active.id}`}
                className="inline-flex items-center gap-2 bg-navy px-4 py-2.5 text-xs font-semibold text-white transition-[transform,background-color] duration-200 hover:bg-navy-soft active:scale-[0.97]"
              >
                Edit schedule
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={`/admin/clients/${active.clientId}`}
                className="inline-flex items-center gap-2 border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition-[transform,border-color] duration-200 hover:border-slate-500 active:scale-[0.97]"
              >
                Open client record
              </Link>
            </div>
          </div>
        ) : null}
      </Drawer>
    </section>
  );
}
