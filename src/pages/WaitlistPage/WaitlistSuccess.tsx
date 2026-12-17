import { useEffect, useRef } from "react";
import check from "@/assets/images/waitlist-check.svg";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  waitlistContent,
  type Registration,
  type WaitlistKind,
} from "./config";

interface WaitlistSuccessProps {
  kind: WaitlistKind;
  registration: Registration;
  onSwitch: (kind: WaitlistKind) => void;
}

export function WaitlistSuccess({
  kind,
  registration,
  onSwitch,
}: WaitlistSuccessProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <section
      className={cn(
        "waitlist-success",
        kind === "personal" && "waitlist-success-personal",
      )}
    >
      <div className="waitlist-success-message" role="status">
        <span className="waitlist-success-icon" aria-hidden="true">
          <img src={check} width="33.6" height="33.6" alt="" />
        </span>
        <h2 ref={headingRef} tabIndex={-1}>
          You’re on the waitlist.
        </h2>
        <p>
          {kind === "personal" ? (
            <>We’ve reserved your early-access spot for {registration.email}</>
          ) : (
            <>
              We’ve added {registration.businessName} to the Eldora Business
              waitlist and sent a confirmation to {registration.email}.
            </>
          )}
        </p>
      </div>
      <div className="waitlist-success-actions">
        {kind === "personal" && (
          <Button asChild className="waitlist-button">
            <a href="https://app.eldora.do/">Discover the app</a>
          </Button>
        )}
        <Button
          type="button"
          variant={kind === "personal" ? "secondary" : "default"}
          className="waitlist-button"
          onClick={() => onSwitch(waitlistContent[kind].nextTab)}
        >
          {waitlistContent[kind].switchLabel}
        </Button>
      </div>
    </section>
  );
}
