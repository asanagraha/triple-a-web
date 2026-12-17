import type {
  AdminConsultation,
  AdminDocument,
  AdminFileRow,
} from "@/components/admin/admin-schedule-board";
import { formatFileSize } from "@/lib/documents";
import { WIB_TIME_ZONE } from "@/lib/schedule";

export type AdminConsultationRow = {
  id: string;
  reference: string;
  service: string;
  topicKey: string;
  scheduledAt: Date;
  durationMin: number;
  mode: string;
  status: string;
  lawyer: string;
  client: {
    id: string;
    name: string;
    company: string | null;
    email: string;
  };
};

export type AdminDocumentRow = {
  id: string;
  originalName: string;
  category: string | null;
  status: string;
  size: number;
  createdAt: Date;
  clientId: string;
  client: { id: string; name: string; company: string | null };
};

export const topicLabels: Record<string, string> = {
  structure: "Ownership and structure",
  documents: "Document review",
  approval: "Approval and filing",
  licensing: "Licensing and compliance",
  tax: "Tax and reporting",
  immigration: "Immigration",
  dispute: "Dispute strategy",
};

export const topicKeys = Object.keys(topicLabels);

const modeLabels = {
  video: "Video call",
  office: "In person",
  phone: "Phone call",
} as const;

const statusLabels = {
  scheduled: "Scheduled",
  completed: "Completed",
  cancelled: "Cancelled",
} as const;

export const consultationModes = Object.entries(modeLabels).map(
  ([value, label]) => ({ value: value as keyof typeof modeLabels, label }),
);

export const consultationStatuses = Object.entries(statusLabels).map(
  ([value, label]) => ({
    value: value as keyof typeof statusLabels,
    label,
  }),
);

const documentStatusLabels = {
  verified: "Verified",
  in_review: "In review",
  needed: "Needed",
} as const;

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  timeZone: WIB_TIME_ZONE,
});

const weekdayFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  timeZone: WIB_TIME_ZONE,
});

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: WIB_TIME_ZONE,
});

const uploadedFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

function asModeKey(value: string): AdminConsultation["modeKey"] {
  return value === "office" || value === "phone" ? value : "video";
}

function asStatusKey(value: string): AdminConsultation["statusKey"] {
  return value === "completed" || value === "cancelled" ? value : "scheduled";
}

function asDocumentStatusKey(value: string): AdminDocument["statusKey"] {
  return value === "verified" || value === "needed" ? value : "in_review";
}

export function mapDocument(document: AdminDocumentRow): AdminDocument {
  const statusKey = asDocumentStatusKey(document.status);
  return {
    id: document.id,
    name: document.originalName,
    category: document.category ?? "General",
    uploaded: uploadedFormat.format(document.createdAt),
    size: formatFileSize(document.size),
    statusKey,
    status: documentStatusLabels[statusKey],
  };
}

export function mapFileRow(document: AdminDocumentRow): AdminFileRow {
  return {
    ...mapDocument(document),
    clientId: document.clientId,
    clientName: document.client.name,
    company: document.client.company ?? "",
  };
}

export function mapConsultation(
  consultation: AdminConsultationRow,
  documents: AdminDocumentRow[],
): AdminConsultation {
  const statusKey = asStatusKey(consultation.status);
  const modeKey = asModeKey(consultation.mode);

  return {
    id: consultation.id,
    reference: consultation.reference,
    clientId: consultation.client.id,
    clientName: consultation.client.name,
    company: consultation.client.company ?? "",
    email: consultation.client.email,
    service: consultation.service,
    topic: topicLabels[consultation.topicKey] ?? consultation.topicKey,
    startsAt: consultation.scheduledAt.getTime(),
    date: dateFormat.format(consultation.scheduledAt),
    day: String(consultation.scheduledAt.getDate()),
    weekday: weekdayFormat.format(consultation.scheduledAt),
    time: timeFormat.format(consultation.scheduledAt),
    duration: `${consultation.durationMin} min`,
    modeKey,
    mode: modeLabels[modeKey],
    statusKey,
    status: statusLabels[statusKey],
    lawyer: consultation.lawyer,
    files: documents
      .filter((document) => document.clientId === consultation.client.id)
      .map(mapDocument),
  };
}
