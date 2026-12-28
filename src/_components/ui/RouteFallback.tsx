import { detectLocale } from "../../lib/locale";
import { getUi } from "../../locales/ui";

// Affiché hors de MainLayout : la langue est lue directement.
export default function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen items-center justify-center"
    >
      <p className="text-foreground-alt-a">{getUi(detectLocale()).common.loading}</p>
    </div>
  );
}
