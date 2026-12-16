"use client";

import { CircleAlert } from "lucide-react";
import {
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type Values = {
  name: string;
  email: string;
  phone: string;
  area: string;
  message: string;
  consent: boolean;
};

type Field = keyof Values;
type Errors = Partial<Record<Field, string>>;

const empty: Values = {
  name: "",
  email: "",
  phone: "",
  area: "",
  message: "",
  consent: false,
};

// In page order, so the first error found is the first one on screen.
const fieldOrder: Field[] = [
  "name",
  "email",
  "phone",
  "area",
  "message",
  "consent",
];

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter an email address in the format name@example.com.";
  }
  const phone = values.phone.trim();
  if (phone && (!/^\+?[\d\s().-]+$/.test(phone) || !/\d{6}/.test(phone.replace(/\D/g, "")))) {
    errors.phone = "Enter a phone number using digits, or leave this empty.";
  }
  if (!values.area) errors.area = "Choose a practice area, or “I’m not sure”.";
  if (!values.message.trim()) errors.message = "Tell us how we can help.";
  if (!values.consent) errors.consent = "Tick the box so we can respond to you.";
  return errors;
}

const control =
  "w-full rounded-sm border bg-paper px-4 text-body text-ink aria-invalid:border-2 aria-invalid:border-ink";

function ErrorMessage({
  id,
  message,
}: {
  id: string;
  message: string | undefined;
}): ReactNode {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-2 text-small font-medium">
      <CircleAlert aria-hidden="true" className="mt-1 size-4 shrink-0" />
      {message}
    </p>
  );
}

const subscribe = (): (() => void) => () => {};

type EnquiryFormProps = {
  areas: string[];
  consentText: string;
};

export function EnquiryForm({
  areas,
  consentText,
}: EnquiryFormProps): ReactNode {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [attempted, setAttempted] = useState(false);
  const [notice, setNotice] = useState(false);
  // False in the server HTML. Keeps the browser from submitting the form
  // natively (and putting the message in the URL) before React has loaded.
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const update = <K extends Field>(field: K, value: Values[K]): void => {
    const next = { ...values, [field]: value };
    setValues(next);
    setNotice(false);
    // Errors wait for the first submit, then follow the visitor's typing.
    if (attempted) setErrors(validate(next));
  };

  const submit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    setAttempted(true);

    const first = fieldOrder.find((field) => found[field]);
    if (first) {
      setNotice(false);
      const element = formRef.current?.elements.namedItem(first);
      if (element instanceof HTMLElement) element.focus();
      return;
    }

    // TODO: replace with a server action once the client confirms where
    // enquiries go and how they are stored. Validate again on the server.
    setNotice(true);
  };

  const fieldProps = (
    field: Field,
  ): {
    id: string;
    name: Field;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
  } => ({
    id: `${id}-${field}`,
    name: field,
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${id}-${field}-error` : undefined,
  });

  const error = (field: Field): ReactNode => (
    <ErrorMessage id={`${id}-${field}-error`} message={errors[field]} />
  );

  const label = "mb-2 block font-medium";

  return (
    <form ref={formRef} noValidate onSubmit={submit} className="space-y-6">
      <div>
        <label htmlFor={`${id}-name`} className={label}>
          Name
        </label>
        <input
          {...fieldProps("name")}
          type="text"
          autoComplete="name"
          required
          value={values.name}
          onChange={(event) => update("name", event.target.value)}
          className={cn(control, "min-h-12 border-control")}
        />
        {error("name")}
      </div>

      <div>
        <label htmlFor={`${id}-email`} className={label}>
          Email
        </label>
        <input
          {...fieldProps("email")}
          type="email"
          autoComplete="email"
          required
          value={values.email}
          onChange={(event) => update("email", event.target.value)}
          className={cn(control, "min-h-12 border-control")}
        />
        {error("email")}
      </div>

      <div>
        <label htmlFor={`${id}-phone`} className={label}>
          Phone <span className="font-normal text-muted">(optional)</span>
        </label>
        <input
          {...fieldProps("phone")}
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={(event) => update("phone", event.target.value)}
          className={cn(control, "min-h-12 border-control")}
        />
        {error("phone")}
      </div>

      <div>
        <label htmlFor={`${id}-area`} className={label}>
          Practice area
        </label>
        <select
          {...fieldProps("area")}
          required
          value={values.area}
          onChange={(event) => update("area", event.target.value)}
          className={cn(control, "min-h-12 border-control")}
        >
          <option value="">Choose an area</option>
          {areas.map((area) => (
            <option key={area}>{area}</option>
          ))}
          <option>I’m not sure</option>
        </select>
        {error("area")}
      </div>

      <div>
        <label htmlFor={`${id}-message`} className={label}>
          How can we help?
        </label>
        <textarea
          {...fieldProps("message")}
          required
          rows={6}
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          className={cn(control, "border-control py-2")}
        />
        {error("message")}
      </div>

      <div>
        {/* The whole label is the touch target. */}
        <label className="flex min-h-12 cursor-pointer items-start gap-4 py-2">
          <input
            {...fieldProps("consent")}
            type="checkbox"
            required
            checked={values.consent}
            onChange={(event) => update("consent", event.target.checked)}
            className="mt-1 size-6 shrink-0 cursor-pointer accent-ink"
          />
          <span>{consentText}</span>
        </label>
        {error("consent")}
      </div>

      {/* Secondary: brass on this page belongs to the header. */}
      <Button
        type="submit"
        size="lg"
        disabled={!ready}
        className="w-full sm:w-auto"
      >
        Send enquiry
      </Button>

      {/* Always rendered, so screen readers hear the notice when it appears. */}
      <div role="status">
        {notice && (
          <div className="rounded-md border border-ink bg-stone-50 p-6">
            <p className="font-medium">Form not connected yet</p>
            <p className="mt-2">
              Your enquiry has not been sent or saved. This form will start
              working once the firm’s inbox is connected.
            </p>
          </div>
        )}
      </div>
    </form>
  );
}
