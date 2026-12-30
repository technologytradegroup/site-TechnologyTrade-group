import Link from "next/link";
import { redirect } from "next/navigation";
import { signOutAction } from "../../actions/auth";
import { createServerSupabaseClient } from "../../../lib/supabase/server";
import { isSupabaseConfigured } from "../../../lib/supabase/config";
import { cookies } from "next/headers";
import { isLocale } from "../../../lib/i18n";
import { translate } from "../../../lib/translations";

export const dynamic = "force-dynamic";

export default async function ConnectedAccountPage() {
  const localeCookie = (await cookies()).get("ttg-locale")?.value;
  const locale = isLocale(localeCookie) ? localeCookie : "fr";
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
  if (!isSupabaseConfigured()) {
    return (
      <main className="j-auth">
        <section className="j-auth-area">
          <div>
            <h1>{t("auth.backend.title")}</h1>
            <p>{t("auth.backend.description")}</p>
            <Link className="j-button primary" href="/espace-client/connexion">
              {t("auth.back.login")}
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) redirect("/espace-client/connexion");

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("first_name, last_name, account_type")
    .eq("id", data.user.id)
    .maybeSingle();

  if (profileError) {
    return (
      <main className="j-auth">
        <section className="j-auth-area">
          <div>
            <h1>{t("auth.profile.title")}</h1>
            <p role="alert">{t("auth.profile.description")}</p>
            <form action={signOutAction}>
              <button className="j-button primary">{t("auth.signout")}</button>
            </form>
          </div>
        </section>
      </main>
    );
  }

  const displayName = [profile?.first_name, profile?.last_name]
    .filter(Boolean)
    .join(" ");

  return (
    <main className="j-auth">
      <section className="j-auth-area">
        <div>
          <h1>{t("auth.connected.title")}</h1>
          <p>{displayName || data.user.email}</p>
          <p>{t("auth.account.type")} : {profile?.account_type ?? t("auth.to.verify")}</p>
          <p>{t("auth.connected.description")}</p>
          <form action={signOutAction}>
            <button className="j-button primary">{t("auth.signout")}</button>
          </form>
        </div>
      </section>
    </main>
  );
}
