import Link from "next/link";
import {
  consultationModes,
  consultationStatuses,
  topicLabels,
} from "@/lib/admin-schedule";
import {
  adminButton,
  adminButtonLight,
  adminInput,
  adminLabel,
} from "@/lib/styles";

export type ConsultationFormDefaults = {
  clientId: string;
  service: string;
  topicKey: string;
  date: string;
  time: string;
  durationMin: number;
  mode: string;
  status: string;
  lawyer: string;
  reference: string;
};

type ConsultationFormProps = {
  action: (formData: FormData) => Promise<void>;
  clients: Array<{ id: string; name: string; company: string | null }>;
  services: Array<{ value: string; label: string }>;
  defaults: ConsultationFormDefaults;
  submitLabel: string;
  cancelHref: string;
  /** Id of the consultation being edited, omitted when creating. */
  consultationId?: string;
};

const durations = [30, 45, 60, 90, 120];

export function ConsultationForm({
  action,
  clients,
  services,
  defaults,
  submitLabel,
  cancelHref,
  consultationId,
}: ConsultationFormProps) {
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      {consultationId ? (
        <input type="hidden" name="id" value={consultationId} />
      ) : null}

      <div className="sm:col-span-2">
        <label htmlFor="consult-client" className={adminLabel}>
          Client
        </label>
        <select
          id="consult-client"
          name="clientId"
          defaultValue={defaults.clientId}
          required
          className={adminInput}
        >
          <option value="" disabled>
            Choose a client
          </option>
          {clients.map((client) => (
            <option key={client.id} value={client.id}>
              {client.name}
              {client.company ? ` · ${client.company}` : ""}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="consult-service" className={adminLabel}>
          Service
        </label>
        <select
          id="consult-service"
          name="service"
          defaultValue={defaults.service}
          required
          className={adminInput}
        >
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((service) => (
            <option key={service.value} value={service.value}>
              {service.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="consult-topic" className={adminLabel}>
          Topic
        </label>
        <select
          id="consult-topic"
          name="topicKey"
          defaultValue={defaults.topicKey}
          required
          className={adminInput}
        >
          {Object.entries(topicLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="consult-date" className={adminLabel}>
          Date (WIB)
        </label>
        <input
          id="consult-date"
          name="date"
          type="date"
          defaultValue={defaults.date}
          required
          className={adminInput}
        />
      </div>

      <div>
        <label htmlFor="consult-time" className={adminLabel}>
          Start time (WIB)
        </label>
        <input
          id="consult-time"
          name="time"
          type="time"
          defaultValue={defaults.time}
          required
          className={adminInput}
        />
      </div>

      <div>
        <label htmlFor="consult-duration" className={adminLabel}>
          Duration
        </label>
        <select
          id="consult-duration"
          name="durationMin"
          defaultValue={String(defaults.durationMin)}
          className={adminInput}
        >
          {durations.map((minutes) => (
            <option key={minutes} value={minutes}>
              {minutes} minutes
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="consult-mode" className={adminLabel}>
          Format
        </label>
        <select
          id="consult-mode"
          name="mode"
          defaultValue={defaults.mode}
          className={adminInput}
        >
          {consultationModes.map((mode) => (
            <option key={mode.value} value={mode.value}>
              {mode.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="consult-status" className={adminLabel}>
          Status
        </label>
        <select
          id="consult-status"
          name="status"
          defaultValue={defaults.status}
          className={adminInput}
        >
          {consultationStatuses.map((status) => (
            <option key={status.value} value={status.value}>
              {status.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="consult-lawyer" className={adminLabel}>
          Advisor
        </label>
        <input
          id="consult-lawyer"
          name="lawyer"
          defaultValue={defaults.lawyer}
          required
          maxLength={120}
          className={adminInput}
        />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="consult-reference" className={adminLabel}>
          Reference (optional)
        </label>
        <input
          id="consult-reference"
          name="reference"
          defaultValue={defaults.reference}
          maxLength={40}
          placeholder="Leave blank to generate the next number"
          className={adminInput}
        />
        <p className="mt-1.5 text-xs text-slate-500">
          Unique per consultation, for example TA-2026-0246. Blank values are
          generated automatically from the session year.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4 sm:col-span-2">
        <button type="submit" className={adminButton}>
          {submitLabel}
        </button>
        <Link href={cancelHref} className={adminButtonLight}>
          Cancel
        </Link>
        <p className="text-xs text-slate-500">
          Times are stored in WIB (Asia/Jakarta) and shown the same way to the
          client.
        </p>
      </div>
    </form>
  );
}
