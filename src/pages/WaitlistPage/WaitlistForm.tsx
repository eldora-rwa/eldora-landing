import type { FormEvent } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import {
  waitlistContent,
  type WaitlistFieldName,
  type WaitlistFormState,
  type WaitlistKind,
} from "./config";

interface WaitlistFormProps {
  kind: WaitlistKind;
  state: WaitlistFormState;
  onChange: (name: WaitlistFieldName, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function WaitlistForm({
  kind,
  state,
  onChange,
  onSubmit,
}: WaitlistFormProps) {
  const fields: WaitlistFieldName[] =
    kind === "business" ? ["email", "businessName"] : ["email"];

  return (
    <form noValidate onSubmit={onSubmit} aria-busy={state.pending}>
      <FieldGroup className="waitlist-fields">
        {fields.map((name) => {
          const id = "waitlist-" + kind + "-" + name;
          const error = state.fieldErrors[name];
          const isEmail = name === "email";
          return (
            <Field
              key={name}
              data-invalid={Boolean(error)}
              data-disabled={state.pending}
            >
              <div className="waitlist-control">
                <FieldLabel htmlFor={id}>
                  {isEmail ? "Email address" : "Business name"}
                </FieldLabel>
                <Input
                  id={id}
                  name={name}
                  type={isEmail ? "email" : "text"}
                  autoComplete={isEmail ? "email" : "organization"}
                  autoCapitalize={isEmail ? "none" : "words"}
                  spellCheck={false}
                  placeholder={
                    isEmail
                      ? kind === "personal"
                        ? "you@domain.com"
                        : "you@company.com"
                      : "Acme Labs"
                  }
                  maxLength={isEmail ? 254 : 200}
                  value={state[name]}
                  onChange={(event) => onChange(name, event.target.value)}
                  required
                  disabled={state.pending}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? id + "-error" : undefined}
                />
              </div>
              {error && <FieldError id={id + "-error"}>{error}</FieldError>}
            </Field>
          );
        })}
        <Button
          type="submit"
          className="waitlist-button"
          disabled={state.pending || !waitlistContent[kind].registrationEnabled}
        >
          {state.pending && <Spinner data-icon="inline-start" />}
          {state.pending
            ? "Joining the waitlist…"
            : waitlistContent[kind].submitLabel}
        </Button>
        {state.error && (
          <Alert variant="destructive">
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        )}
      </FieldGroup>
    </form>
  );
}
