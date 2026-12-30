import Link from "next/link";
import { cookies } from "next/headers";
import { isLocale } from "../../../lib/i18n";
import { translate } from "../../../lib/translations";

export default async function AuthenticationErrorPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  const { reason } = await searchParams;
  const localeCookie = (await cookies()).get("ttg-locale")?.value;
  const locale = isLocale(localeCookie) ? localeCookie : "fr";
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
  const message =
    reason === "callback"
      ? t("auth.error.callback")
      : t("auth.error.generic");

  return (
    <main className="j-auth">
      <section className="j-auth-area">
        <div>
          <h1>{t("auth.error.title")}</h1>
          <p role="alert">{message}</p>
          <Link className="j-button primary" href="/espace-client/connexion">
            {t("auth.back.login")}
          </Link>
        </div>
      </section>
    </main>
  );
}
