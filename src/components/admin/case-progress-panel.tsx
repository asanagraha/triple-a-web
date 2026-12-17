import {
  addCaseRequirement,
  addCaseStep,
  deleteCaseRequirement,
  deleteCaseStep,
  moveCaseRequirement,
  moveCaseStep,
  updateCaseRequirement,
  updateCaseStep,
} from "@/app/admin/actions";
import { ConfirmSubmitButton } from "@/components/admin/confirm-button";
import { adminButton, adminLabel } from "@/lib/styles";

export type CaseStepRow = {
  id: string;
  title: string;
  note: string | null;
  status: string;
};

export type CaseRequirementRow = {
  id: string;
  label: string;
  note: string | null;
  status: string;
};

type CaseProgressPanelProps = {
  clientId: string;
  steps: CaseStepRow[];
  requirements: CaseRequirementRow[];
};

const field =
  "w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10";

const quietButton =
  "border border-slate-300 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 transition-colors hover:border-slate-500 hover:text-slate-900";

const stepStatusLabels: Record<string, string> = {
  done: "Done",
  current: "In progress",
  upcoming: "Upcoming",
};

const requirementStatusLabels: Record<string, string> = {
  needed: "Needed from client",
  received: "Received",
  verified: "Verified",
};

export function CaseProgressPanel({
  clientId,
  steps,
  requirements,
}: CaseProgressPanelProps) {
  return (
    <section id="progress" className="scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl text-slate-900">
            Progress and requested files
          </h2>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">
            Shape the timeline for this matter and list the files the client
            still has to send. Both appear in the client portal exactly as you
            write them here.
          </p>
        </div>
        <p className="text-xs text-slate-500">
          {steps.length} steps · {requirements.length} files
        </p>
      </div>

      <div className="mt-5 grid items-start gap-6 xl:grid-cols-2">
        <article className="border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h3 className="text-sm font-semibold text-slate-900">
              Matter progress
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Ordered steps. Mark the step the client is on as “In progress”.
              With no steps, the portal shows the default stages.
            </p>
          </div>

          {steps.length > 0 ? (
            <ul className="divide-y divide-slate-100 px-5">
              {steps.map((step, index) => (
                <li key={step.id} className="py-4">
                  <form action={updateCaseStep} className="grid gap-2">
                    <input type="hidden" name="id" value={step.id} />
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-slate-200 bg-slate-50 text-[11px] font-semibold tabular-nums text-slate-500">
                        {index + 1}
                      </span>
                      <input
                        name="title"
                        defaultValue={step.title}
                        required
                        minLength={2}
                        maxLength={160}
                        aria-label={`Step ${index + 1} title`}
                        className={field}
                      />
                    </div>
                    <input
                      name="note"
                      defaultValue={step.note ?? ""}
                      maxLength={600}
                      placeholder="Optional note shown to the client"
                      aria-label={`Step ${index + 1} note`}
                      className={field}
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="sr-only" htmlFor={`step-status-${step.id}`}>
                        Step status
                      </label>
                      <select
                        id={`step-status-${step.id}`}
                        name="status"
                        defaultValue={step.status}
                        className={`${field} w-auto`}
                      >
                        {Object.entries(stepStatusLabels).map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                      <button type="submit" className={adminButton}>
                        Save
                      </button>
                      <button
                        type="submit"
                        formAction={moveCaseStep}
                        formNoValidate
                        name="direction"
                        value="up"
                        disabled={index === 0}
                        className={`${quietButton} disabled:cursor-not-allowed disabled:opacity-40`}
                        aria-label={`Move ${step.title} up`}
                      >
                        ↑
                      </button>
                      <button
                        type="submit"
                        formAction={moveCaseStep}
                        formNoValidate
                        name="direction"
                        value="down"
                        disabled={index === steps.length - 1}
                        className={`${quietButton} disabled:cursor-not-allowed disabled:opacity-40`}
                        aria-label={`Move ${step.title} down`}
                      >
                        ↓
                      </button>
                      <ConfirmSubmitButton
                        action={deleteCaseStep}
                        message={`Delete the step “${step.title}”? The client portal will no longer show it.`}
                        className="border border-red-200 px-2.5 py-1.5 text-[11px] font-semibold text-red-700 transition-colors hover:bg-red-50"
                      >
                        Delete
                      </ConfirmSubmitButton>
                    </div>
                  </form>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-6 text-sm leading-6 text-slate-500">
              No custom steps yet. The portal is showing the default case stages
              until you add the first step below.
            </p>
          )}

          <form
            action={addCaseStep}
            className="grid gap-2 border-t border-slate-200 bg-slate-50 p-5"
          >
            <input type="hidden" name="clientId" value={clientId} />
            <label htmlFor="new-step-title" className={adminLabel}>
              Add a step
            </label>
            <input
              id="new-step-title"
              name="title"
              required
              minLength={2}
              maxLength={160}
              placeholder="For example: Deed signing at the notary"
              className={field}
            />
            <input
              name="note"
              maxLength={600}
              placeholder="Optional note shown to the client"
              aria-label="New step note"
              className={field}
            />
            <div className="flex flex-wrap items-center gap-2">
              <select
                name="status"
                defaultValue="upcoming"
                aria-label="New step status"
                className={`${field} w-auto`}
              >
                {Object.entries(stepStatusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <button type="submit" className={adminButton}>
                Add step
              </button>
            </div>
          </form>
        </article>

        <article className="border border-slate-200 bg-white">
          <div className="border-b border-slate-200 px-5 py-4">
            <h3 className="text-sm font-semibold text-slate-900">
              Requested files
            </h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Files the client must send. “Needed from client” is highlighted in
              the portal; mark a file received or verified once it arrives.
            </p>
          </div>

          {requirements.length > 0 ? (
            <ul className="divide-y divide-slate-100 px-5">
              {requirements.map((requirement, index) => (
                <li key={requirement.id} className="py-4">
                  <form action={updateCaseRequirement} className="grid gap-2">
                    <input type="hidden" name="id" value={requirement.id} />
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-slate-200 bg-slate-50 text-[11px] font-semibold tabular-nums text-slate-500">
                        {index + 1}
                      </span>
                      <input
                        name="label"
                        defaultValue={requirement.label}
                        required
                        minLength={2}
                        maxLength={160}
                        aria-label={`File ${index + 1} label`}
                        className={field}
                      />
                    </div>
                    <input
                      name="note"
                      defaultValue={requirement.note ?? ""}
                      maxLength={600}
                      placeholder="Optional detail, for example: signed and stamped"
                      aria-label={`File ${index + 1} note`}
                      className={field}
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <label
                        className="sr-only"
                        htmlFor={`requirement-status-${requirement.id}`}
                      >
                        File status
                      </label>
                      <select
                        id={`requirement-status-${requirement.id}`}
                        name="status"
                        defaultValue={requirement.status}
                        className={`${field} w-auto`}
                      >
                        {Object.entries(requirementStatusLabels).map(
                          ([value, label]) => (
                            <option key={value} value={value}>
                              {label}
                            </option>
                          ),
                        )}
                      </select>
                      <button type="submit" className={adminButton}>
                        Save
                      </button>
                      <button
                        type="submit"
                        formAction={moveCaseRequirement}
                        formNoValidate
                        name="direction"
                        value="up"
                        disabled={index === 0}
                        className={`${quietButton} disabled:cursor-not-allowed disabled:opacity-40`}
                        aria-label={`Move ${requirement.label} up`}
                      >
                        ↑
                      </button>
                      <button
                        type="submit"
                        formAction={moveCaseRequirement}
                        formNoValidate
                        name="direction"
                        value="down"
                        disabled={index === requirements.length - 1}
                        className={`${quietButton} disabled:cursor-not-allowed disabled:opacity-40`}
                        aria-label={`Move ${requirement.label} down`}
                      >
                        ↓
                      </button>
                      <ConfirmSubmitButton
                        action={deleteCaseRequirement}
                        message={`Delete the requested file “${requirement.label}”? The client will no longer see it in the portal.`}
                        className="border border-red-200 px-2.5 py-1.5 text-[11px] font-semibold text-red-700 transition-colors hover:bg-red-50"
                      >
                        Delete
                      </ConfirmSubmitButton>
                    </div>
                  </form>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-6 text-sm leading-6 text-slate-500">
              No files requested yet. Add the first one below so the client sees
              exactly what to send.
            </p>
          )}

          <form
            action={addCaseRequirement}
            className="grid gap-2 border-t border-slate-200 bg-slate-50 p-5"
          >
            <input type="hidden" name="clientId" value={clientId} />
            <label htmlFor="new-file-label" className={adminLabel}>
              Request a file
            </label>
            <input
              id="new-file-label"
              name="label"
              required
              minLength={2}
              maxLength={160}
              placeholder="For example: Passport scan of all shareholders"
              className={field}
            />
            <input
              name="note"
              maxLength={600}
              placeholder="Optional detail, for example: colour scan, all pages"
              aria-label="New file note"
              className={field}
            />
            <div className="flex flex-wrap items-center gap-2">
              <select
                name="status"
                defaultValue="needed"
                aria-label="New file status"
                className={`${field} w-auto`}
              >
                {Object.entries(requirementStatusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <button type="submit" className={adminButton}>
                Add file request
              </button>
            </div>
          </form>
        </article>
      </div>
    </section>
  );
}
