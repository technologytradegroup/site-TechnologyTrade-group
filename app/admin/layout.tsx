import Link from "next/link";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { signOutAction } from "../actions/auth";
import { getAdminAccess } from "../../lib/supabase/administration";
import { isLocale } from "../../lib/i18n";
import { translate } from "../../lib/translations";
import "./admin.css";

export const dynamic = "force-dynamic";

function AccessMessage({
  title,
  children,
  backLabel,
}: {
  title: string;
  children: React.ReactNode;
  backLabel: string;
}) {
  return (
    <main className="ttg-admin-message">
      <section>
        <p className="ttg-admin-kicker">TechnologyTrade Group · Administration</p>
        <h1>{title}</h1>
        {children}
        <Link href="/" className="ttg-admin-link">
          {backLabel}
        </Link>
      </section>
    </main>
  );
}

export default async function AdministrationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const localeCookie = (await cookies()).get("ttg-locale")?.value;
  const locale = isLocale(localeCookie) ? localeCookie : "fr";
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
  const access = await getAdminAccess();

  if (access.status === "unconfigured") {
    return (
      <AccessMessage title={t("admin.layout.backend")} backLabel={t("admin.footer.return")}>
        <p>
          {t("admin.layout.backend.desc")}
        </p>
      </AccessMessage>
    );
  }

  if (access.status === "configuration-error") {
    return (
      <AccessMessage title={t("admin.layout.invalid")} backLabel={t("admin.footer.return")}>
        <p>
          {t("admin.layout.invalid.desc")}
        </p>
      </AccessMessage>
    );
  }

  if (access.status === "unauthenticated") {
    redirect("/espace-client/connexion?next=%2Fadmin");
  }

  if (access.status === "forbidden") {
    return (
      <AccessMessage title={t("admin.layout.forbidden")} backLabel={t("admin.footer.return")}>
        <p role="alert">
          {t("admin.layout.forbidden.desc")}
        </p>
      </AccessMessage>
    );
  }

  if (access.status === "verification-error") {
    return (
      <AccessMessage title="Vérification indisponible" backLabel={t("admin.footer.return")}>
        <p role="alert">
          La session ou les permissions n’ont pas pu être vérifiées. Aucun contenu
          privé n’a été affiché. Vérifiez la connexion et les migrations Supabase.
        </p>
      </AccessMessage>
    );
  }

  if (access.status !== "authorized") {
    return (
      <AccessMessage title="Accès indisponible" backLabel={t("admin.footer.return")}>
        <p role="alert">
          L’accès à l’administration n’a pas pu être établi. Aucun contenu privé
          n’a été affiché.
        </p>
      </AccessMessage>
    );
  }

  return (
    <div className="ttg-admin-shell">
      <header className="ttg-admin-header">
        <div>
          <p className="ttg-admin-kicker">Espace privé</p>
          <Link href="/admin" className="ttg-admin-brand">
            TechnologyTrade Group
          </Link>
        </div>
        <div className="ttg-admin-account">
          <span>{access.user.email}</span>
          <form action={signOutAction}>
            <button type="submit">{t("admin.layout.signout")}</button>
          </form>
        </div>
      </header>
      <nav className="ttg-admin-nav" aria-label={t("admin.layout.nav")}>
        <Link href="/admin" aria-current="page">
          {t("admin.layout.overview")}
        </Link>
      </nav>
      <main className="ttg-admin-content">{children}</main>
    </div>
  );
}
