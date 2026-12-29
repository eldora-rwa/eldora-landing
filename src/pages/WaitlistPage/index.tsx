import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useLocation, useSearchParams } from "react-router";
import logo from "@/assets/imgs/logo-app.svg";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import countries from "@/constants/list_country.json";
import {
  registerBusinessWhitelist,
  registerPlatformWhitelist,
} from "@/lib/platform-whitelist";
import {
  createFormState,
  waitlistContent,
  type WaitlistFieldName,
  type WaitlistFormState,
  type WaitlistKind,
} from "./config";
import { WaitlistBackground } from "./WaitlistBackground";
import { WaitlistForm } from "./WaitlistForm";
import { WaitlistSuccess } from "./WaitlistSuccess";

const kinds: WaitlistKind[] = ["personal", "business"];

export default function WaitlistPage() {
  const { state } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab: WaitlistKind =
    searchParams.get("tab") === "business" ? "business" : "personal";
  const pendingTabNavigation = useRef<WaitlistKind | null>(null);
  const [forms, setForms] = useState<Record<WaitlistKind, WaitlistFormState>>(
    () => ({
      personal: createFormState(),
      business: {
        ...createFormState(),
        email:
          tab === "business" && typeof state?.email === "string"
            ? state.email
            : "",
      },
    }),
  );
  const requests = useRef<Partial<Record<WaitlistKind, AbortController>>>({});

  useEffect(() => {
    pendingTabNavigation.current = null;
  }, [tab]);

  useEffect(() => {
    const controllers = requests.current;
    window.scrollTo(0, 0);
    return () => {
      Object.values(controllers).forEach((controller) => controller?.abort());
    };
  }, []);

  function selectTab(next: WaitlistKind) {
    // Radix can notify from both mouse-down and focus before the URL updates.
    if (next === tab || next === pendingTabNavigation.current) return;
    pendingTabNavigation.current = next;
    setForms((previous) => {
      if (previous[next].email) return previous;
      return {
        ...previous,
        [next]: { ...previous[next], email: previous[tab].email.trim() },
      };
    });
    setSearchParams(
      (previous) => {
        const params = new URLSearchParams(previous);
        if (next === "business") {
          params.set("tab", "business");
        } else {
          params.delete("tab");
        }
        return params;
      },
      { preventScrollReset: true },
    );
  }

  function updateField(
    kind: WaitlistKind,
    name: WaitlistFieldName,
    value: string,
  ) {
    setForms((previous) => ({
      ...previous,
      [kind]: {
        ...previous[kind],
        [name]: value,
        error: "",
        fieldErrors: { ...previous[kind].fieldErrors, [name]: undefined },
      },
    }));
  }

  async function submit(event: FormEvent<HTMLFormElement>, kind: WaitlistKind) {
    event.preventDefault();
    if (!waitlistContent[kind].registrationEnabled) return;
    if (requests.current[kind]) return;
    const form = event.currentTarget;
    const registration = {
      fullName: forms[kind].fullName.trim(),
      email: forms[kind].email.trim(),
      businessName: forms[kind].businessName.trim(),
      country: forms[kind].country,
    };
    const fieldErrors: WaitlistFormState["fieldErrors"] = {};
    const emailControl = form.elements.namedItem("email") as HTMLInputElement;
    if (
      !emailControl.validity.valid ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registration.email)
    ) {
      fieldErrors.email = "Please enter a valid email address.";
    }
    if (kind === "business") {
      if (!registration.fullName) {
        fieldErrors.fullName = "Please enter your full name.";
      }
      if (!registration.businessName) {
        fieldErrors.businessName = "Please enter your business name.";
      }
      if (
        !Object.prototype.hasOwnProperty.call(countries, registration.country)
      ) {
        fieldErrors.country = "Please select a country.";
      }
    }
    if (Object.keys(fieldErrors).length) {
      setForms((previous) => ({
        ...previous,
        [kind]: { ...previous[kind], fieldErrors, error: "" },
      }));
      const firstInvalid = (
        ["fullName", "email", "businessName", "country"] as const
      ).find((name) => fieldErrors[name]);
      if (firstInvalid) {
        document.getElementById(`waitlist-${kind}-${firstInvalid}`)?.focus();
      }
      return;
    }

    const controller = new AbortController();
    requests.current[kind] = controller;
    setForms((previous) => ({
      ...previous,
      [kind]: {
        ...previous[kind],
        ...registration,
        pending: true,
        fieldErrors: {},
        error: "",
      },
    }));
    try {
      if (kind === "business") {
        await registerBusinessWhitelist(registration, controller.signal);
      } else {
        await registerPlatformWhitelist(registration.email, controller.signal);
      }
      if (controller.signal.aborted) return;
      setForms((previous) => ({
        ...previous,
        [kind]: { ...previous[kind], pending: false, submitted: registration },
      }));
    } catch (error) {
      if (controller.signal.aborted) return;
      setForms((previous) => ({
        ...previous,
        [kind]: {
          ...previous[kind],
          pending: false,
          error:
            error instanceof Error
              ? error.message
              : "Something went wrong. Please try again.",
        },
      }));
    } finally {
      delete requests.current[kind];
    }
  }

  return (
    <main className="waitlist-page">
      <WaitlistBackground />
      <Tabs
        value={tab}
        onValueChange={(value) => selectTab(value as WaitlistKind)}
        className="waitlist-tabs"
      >
        <Card className="waitlist-card">
          <CardHeader className="waitlist-sidebar">
            <div className="waitlist-sidebar-heading">
              <div className="waitlist-brand-row">
                <Link
                  to={tab === "business" ? "/?tab=business" : "/"}
                  aria-label="Eldora home"
                  className="waitlist-brand"
                >
                  <img src={logo} alt="Eldora" width="100" height="15.45" />
                </Link>
                <TabsList aria-label="Waitlist account type">
                  <TabsTrigger value="personal">Personal</TabsTrigger>
                  <TabsTrigger value="business">Business</TabsTrigger>
                </TabsList>
              </div>
              <CardTitle>
                <h1>
                  {waitlistContent[tab].title.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h1>
              </CardTitle>
            </div>
            <CardDescription>
              {waitlistContent[tab].description.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </CardDescription>
          </CardHeader>
          <CardContent className="waitlist-content">
            {kinds.map((kind) => (
              <TabsContent key={kind} value={kind} className="waitlist-panel">
                {forms[kind].submitted ? (
                  <WaitlistSuccess
                    kind={kind}
                    registration={forms[kind].submitted}
                    onSwitch={selectTab}
                  />
                ) : (
                  <>
                    <WaitlistForm
                      kind={kind}
                      state={forms[kind]}
                      onChange={(name, value) => updateField(kind, name, value)}
                      onSubmit={(event) => void submit(event, kind)}
                    />
                    <CardFooter className="waitlist-legal">
                      <p>
                        By joining the waitlist you agree to the{" "}
                        <Link to="/eldora#terms">Terms of Use</Link> and
                        acknowledge our{" "}
                        <Link to="/eldora#policy">Privacy Policy</Link>.
                      </p>
                    </CardFooter>
                  </>
                )}
              </TabsContent>
            ))}
          </CardContent>
        </Card>
      </Tabs>
    </main>
  );
}
