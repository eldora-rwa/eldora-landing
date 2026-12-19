function responseMessage(data: unknown): string | undefined {
  if (!data || typeof data !== "object" || !("message" in data)) return;
  if (typeof data.message === "string") return data.message;
  if (Array.isArray(data.message)) {
    return data.message.filter((value) => typeof value === "string").join(" ");
  }
}

export interface BusinessRegistration {
  fullName: string;
  email: string;
  businessName: string;
  country: string;
}

/** The personal waitlist API accepts email only. */
export function registerPlatformWhitelist(email: string, signal: AbortSignal) {
  return postRegistration(
    "/api/platform-whitelist/register",
    { email },
    signal,
  );
}

export function registerBusinessWhitelist(
  registration: BusinessRegistration,
  signal: AbortSignal,
) {
  const { fullName, email, businessName, country } = registration;
  return postRegistration(
    "/api/platform-whitelist/business/register",
    { fullName, email, businessName, country },
    signal,
  );
}

async function postRegistration(
  path: string,
  body: Record<string, string>,
  signal: AbortSignal,
): Promise<void> {
  const baseUrl = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, "");
  if (!baseUrl) {
    throw new Error(
      "Registration is temporarily unavailable. Please try again later.",
    );
  }

  const controller = new AbortController();
  const abort = () => controller.abort();
  let timedOut = false;
  signal.addEventListener("abort", abort, { once: true });
  if (signal.aborted) abort();
  const timeout = window.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, 20_000);

  try {
    const response = await fetch(baseUrl + path, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const data: unknown = await response.json().catch(() => null);
    const rejected =
      data !== null &&
      typeof data === "object" &&
      "success" in data &&
      data.success === false;

    if (!response.ok || rejected) {
      throw new Error(
        responseMessage(data) || "We couldn’t register you. Please try again.",
      );
    }
  } catch (error) {
    if (timedOut) {
      throw new Error("The request timed out. Please try again.");
    }
    if (error instanceof TypeError) {
      throw new Error(
        "We couldn’t connect. Check your connection and try again.",
      );
    }
    throw error;
  } finally {
    window.clearTimeout(timeout);
    signal.removeEventListener("abort", abort);
  }
}
