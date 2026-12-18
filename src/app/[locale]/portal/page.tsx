import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { EditorialIllustration } from "@/components/editorial-illustration";
import { PortalSessionBar } from "@/components/portal/portal-session-bar";
import {
  PortalDashboard,
  type PortalCase,
  type PortalComplianceReminder,
  type PortalConsultation,
  type PortalDocument,
  type PortalRequirement,
} from "@/components/portal/portal-dashboard";
import { getCurrentClient } from "@/lib/auth";
import {
  daysUntilDate,
  getUpcomingStatutoryDeadlines,
} from "@/lib/compliance";
import { caseStatuses, type CaseStatus } from "@/lib/constants";
import { formatFileSize } from "@/lib/documents";
import { formatDate } from "@/lib/format";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { WIB_TIME_ZONE } from "@/lib/schedule";
import { buttonOutline } from "@/lib/styles";
import { isServiceSlug } from "@/data/services";
import { logoutClient } from "./actions";
import { ClientLoginForm } from "./login-form";
import { UploadForm } from "./upload-form";

type PortalPageProps = {
  params: Promise<{ locale: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PortalPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dictionary = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dictionary.portal.seoTitle,
    description: dictionary.portal.login.intro,
    path: "/portal",
  });
}

const statusCopyKey = {
  document_verification: "documentVerification",
  notary_process: "notaryProcess",
  approval: "approval",
  completed: "completed",
} as const;

const consultationStatusKeys = ["completed", "scheduled", "cancelled"] as const;
const documentStatusKeys = ["verified", "in_review", "needed"] as const;
const requirementStatusKeys = ["needed", "received", "verified"] as const;
const stepStatusKeys = ["upcoming", "current", "done"] as const;

/** Kept outside the component so the render stays free of impure calls. */
function pickNextConsultation(
  consultations: PortalConsultation[],
): PortalConsultation | null {
  const now = Date.now();
  return (
    consultations
      .filter(
        (consultation) =>
          consultation.statusKey === "scheduled" &&
          consultation.startsAt >= now,
      )
      .sort((left, right) => left.startsAt - right.startsAt)[0] ?? null
  );
}

export default async function PortalPage({ params }: PortalPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const copy = dictionary.portal;
  const client = await getCurrentClient();

  if (!client) {
    return (
      <>
        <PageHero
          eyebrow={copy.login.eyebrow}
          title={copy.login.title}
          intro={copy.login.intro}
          breadcrumbs={[
            { label: dictionary.common.home, href: localePath(locale) },
            { label: copy.seoTitle },
          ]}
        />
        <section className="bg-mist py-12 sm:py-16">
          <div className="shell grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div className="border border-navy/10 bg-white p-7 sm:p-8">
              <p className="eyebrow">{copy.login.eyebrow}</p>
              <h2 className="mt-3 font-display text-2xl text-navy">
                {copy.login.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-navy/70">
                {copy.login.intro}
              </p>
              <EditorialIllustration
                variant="contract"
                className="mt-6 h-52 w-full max-w-sm text-navy/70"
              />
            </div>
            <div className="w-full max-w-md justify-self-start lg:justify-self-end">
              <ClientLoginForm locale={locale} copy={copy.login} />
            </div>
          </div>
        </section>
      </>
    );
  }

  const dashboard = copy.dashboard;
  const activeCase = client.case;
  const dateLocale = locale === "id" ? "id-ID" : "en-GB";

  const timeFormat = new Intl.DateTimeFormat(dateLocale, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: WIB_TIME_ZONE,
  });
  const dayFormat = new Intl.DateTimeFormat(dateLocale, { day: "2-digit" });
  const monthFormat = new Intl.DateTimeFormat(dateLocale, { month: "short" });

  function serviceLabel(slug: string): string {
    return isServiceSlug(slug) ? dictionary.services.detail[slug].name : slug;
  }

  const consultations: PortalConsultation[] = client.consultations.map(
    (consultation) => {
      const statusKey = consultationStatusKeys.includes(
        consultation.status as (typeof consultationStatusKeys)[number],
      )
        ? (consultation.status as (typeof consultationStatusKeys)[number])
        : "scheduled";
      const modeKey =
        consultation.mode === "office" || consultation.mode === "phone"
          ? consultation.mode
          : "video";

      return {
        id: consultation.id,
        reference: consultation.reference,
        topic:
          dashboard.topics[
            consultation.topicKey as keyof typeof dashboard.topics
          ] ?? consultation.topicKey,
        service: serviceLabel(consultation.service),
        date: formatDate(
          consultation.scheduledAt.toISOString().slice(0, 10),
          locale,
        ),
        day: dayFormat.format(consultation.scheduledAt),
        month: monthFormat.format(consultation.scheduledAt),
        time: `${timeFormat.format(consultation.scheduledAt)} WIB`,
        startsAt: consultation.scheduledAt.getTime(),
        duration: `${consultation.durationMin} ${dashboard.detail.minutes}`,
        mode: dashboard.modes[modeKey],
        modeKey,
        status: dashboard.consultationStatuses[statusKey],
        statusKey,
        lawyer: consultation.lawyer,
        agenda: dashboard.detail.agendaBody,
        nextStep:
          statusKey === "completed"
            ? dashboard.detail.nextStepCompleted
            : statusKey === "scheduled"
              ? dashboard.detail.nextStepScheduled
              : dashboard.detail.nextStepCancelled,
      };
    },
  );

  const nextConsultation = pickNextConsultation(consultations);

  const documents: PortalDocument[] = client.documents.map((document) => {
    const statusKey = documentStatusKeys.includes(
      document.status as (typeof documentStatusKeys)[number],
    )
      ? (document.status as (typeof documentStatusKeys)[number])
      : "in_review";

    return {
      id: document.id,
      name: document.originalName,
      category: document.category ?? dashboard.documentsHeading,
      uploaded: formatDate(
        document.createdAt.toISOString().slice(0, 10),
        locale,
      ),
      size: formatFileSize(document.size),
      status:
        statusKey === "verified"
          ? dashboard.documentsVerified
          : statusKey === "needed"
            ? dashboard.documentsNeeded
            : dashboard.documentsInReview,
      statusKey,
    };
  });

  const requirements: PortalRequirement[] = (activeCase?.requirements ?? []).map(
    (requirement) => {
      const statusKey = requirementStatusKeys.includes(
        requirement.status as (typeof requirementStatusKeys)[number],
      )
        ? (requirement.status as (typeof requirementStatusKeys)[number])
        : "needed";

      return {
        id: requirement.id,
        label: requirement.label,
        note: requirement.note ?? "",
        statusKey,
        status: dashboard.requirementStatuses[statusKey],
      };
    },
  );

  const documentCounts = {
    verified: documents.filter((document) => document.statusKey === "verified")
      .length,
    inReview: documents.filter(
      (document) => document.statusKey === "in_review",
    ).length,
    needed:
      requirements.length > 0
        ? requirements.filter((requirement) => requirement.statusKey === "needed")
            .length
        : documents.filter((document) => document.statusKey === "needed")
            .length,
  };

  const customSteps = activeCase?.steps ?? [];
  const activeIndex = activeCase
    ? (caseStatuses as readonly string[]).indexOf(activeCase.status)
    : -1;

  const caseSteps: PortalCase["steps"] =
    customSteps.length > 0
      ? customSteps.map((step) => {
          const state = stepStatusKeys.includes(
            step.status as (typeof stepStatusKeys)[number],
          )
            ? (step.status as (typeof stepStatusKeys)[number])
            : "upcoming";
          return {
            label: step.title,
            note: step.note ?? undefined,
            state,
          };
        })
      : activeCase
        ? caseStatuses.map((status, index) => {
            const done = activeCase.status === "completed" || index < activeIndex;
            const current =
              index === activeIndex && activeCase.status !== "completed";
            return {
              label: dashboard.statuses[statusCopyKey[status]],
              state: done ? "done" : current ? "current" : "upcoming",
            };
          })
        : [];

  const doneSteps = caseSteps.filter((step) => step.state === "done").length;
  const progress = caseSteps.length > 0 ? doneSteps / caseSteps.length : 0;
  const currentStep =
    customSteps.find((step) => step.status === "current") ??
    customSteps.find((step) => step.status === "upcoming");

  const caseData: PortalCase | null = activeCase
    ? {
        service: serviceLabel(activeCase.service),
        status:
          currentStep?.title ??
          dashboard.statuses[statusCopyKey[activeCase.status as CaseStatus]] ??
          activeCase.status,
        renewal: activeCase.renewalDate
          ? formatDate(
              activeCase.renewalDate.toISOString().slice(0, 10),
              locale,
            )
          : dashboard.noRenewal,
        progress,
        steps: caseSteps,
      }
    : null;

  const statutory = getUpcomingStatutoryDeadlines();
  const statutoryMeta = {
    monthlyTax: {
      title: dashboard.compliance.monthlyTax,
      hint: dashboard.compliance.monthlyTaxHint,
    },
    quarterlyLkpm: {
      title: dashboard.compliance.quarterlyLkpm,
      hint: dashboard.compliance.quarterlyLkpmHint,
    },
    annualSpt: {
      title: dashboard.compliance.annualSpt,
      hint: dashboard.compliance.annualSptHint,
    },
  } as const;

  const complianceReminders: PortalComplianceReminder[] = [
    ...(activeCase?.renewalDate
      ? (() => {
          const days = daysUntilDate(activeCase.renewalDate);
          return [
            {
              id: "matter-renewal",
              title: `${dashboard.compliance.matterRenewal}: ${serviceLabel(activeCase.service)}`,
              hint: dashboard.renewalLabel,
              dueDate: formatDate(
                activeCase.renewalDate.toISOString().slice(0, 10),
                locale,
              ),
              badge:
                days < 0
                  ? dashboard.compliance.overdue
                  : dashboard.compliance.daysLeft.replace(
                      "{days}",
                      String(days),
                    ),
              urgent: days <= 30,
            },
          ];
        })()
      : []),
    ...statutory.map((item) => ({
      id: item.key,
      title: statutoryMeta[item.key].title,
      hint: statutoryMeta[item.key].hint,
      dueDate: formatDate(item.isoDate, locale),
      badge: dashboard.compliance.daysLeft.replace(
        "{days}",
        String(item.daysLeft),
      ),
      urgent: item.daysLeft <= 10,
    })),
  ];

  return (
    <>
      <PageHero
        eyebrow={dashboard.eyebrow}
        title={dashboard.welcome.replace("{name}", client.name)}
        intro={
          activeCase
            ? `${dashboard.serviceLabel}: ${serviceLabel(activeCase.service)}`
            : dashboard.noCase
        }
        breadcrumbs={[
          { label: dictionary.common.home, href: localePath(locale) },
          { label: copy.seoTitle },
        ]}
      >
        <form action={logoutClient}>
          <input type="hidden" name="locale" value={locale} />
          <button type="submit" className={buttonOutline}>
            {dashboard.logout}
          </button>
        </form>
      </PageHero>

      <section className="bg-mist py-10 sm:py-14">
        <div className="shell">
          <PortalSessionBar
            locale={locale}
            signOutLabel={dashboard.logout}
            autoSignOutLabel={
              locale === "id"
                ? "Keluar otomatis dalam"
                : locale === "ru"
                  ? "Автовыход через"
                  : "Auto sign-out in"
            }
          />
          <PortalDashboard
            copy={dashboard}
            caseData={caseData}
            consultations={consultations}
            documents={documents}
            requirements={requirements}
            complianceReminders={complianceReminders}
            nextConsultation={nextConsultation}
            documentCounts={documentCounts}
            uploadSlot={
              <UploadForm
                locale={locale}
                copy={dashboard}
                requirements={requirements.filter(
                  (requirement) => requirement.statusKey !== "verified",
                )}
              />
            }
            followUpHref={localePath(locale, "/contact")}
          />

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-navy/10 pt-5">
            <p className="text-xs text-navy/55">{copy.login.help}</p>
            <Link
              href={localePath(locale)}
              className="text-xs font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4"
            >
              {dashboard.backHome}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
