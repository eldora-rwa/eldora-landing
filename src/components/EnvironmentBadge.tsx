/**
 * Labels the staging build on every page. Staging runs the production
 * landing on a look-alike domain (eldora.dev vs eldora.do); an unmarked copy
 * reads as a phishing clone to people and to browser and wallet scanners.
 */
export function EnvironmentBadge() {
  if (import.meta.env.MODE !== "staging") return null;
  return (
    <div
      role="note"
      className="pointer-events-none fixed bottom-2 left-2 z-[2147483647] rounded bg-amber-400 px-2 py-1 text-xs font-semibold text-black shadow"
    >
      Staging · test environment, not the live Eldora site
    </div>
  );
}
