import type { SupabaseClient } from "@supabase/supabase-js";
import { getAdminAccess } from "../../lib/supabase/administration";
import type { Database } from "../../lib/supabase/database.types";
import { cookies } from "next/headers";
import { isLocale } from "../../lib/i18n";
import { translate } from "../../lib/translations";

export const dynamic = "force-dynamic";

type CountQuery = () => Promise<{
  count: number | null;
  error: { message: string } | null;
}>;

async function loadCount(
  supabase: SupabaseClient<Database>,
  permission: string,
  query: CountQuery,
): Promise<{ value: number | null; error: boolean }> {
  const { data: permitted, error: permissionError } = await supabase.rpc(
    "has_admin_permission",
    { required_permission: permission },
  );
  if (permissionError) {
    console.error(`Could not verify the administration permission ${permission}.`, permissionError);
    return { value: null, error: true };
  }
  if (!permitted) return { value: null, error: false };

  const result = await query();
  if (result.error) {
    console.error(`Could not load administration metric for ${permission}.`, result.error);
    return { value: null, error: true };
  }
  return { value: result.count ?? 0, error: false };
}

export default async function AdministrationDashboardPage() {
  const localeCookie = (await cookies()).get("ttg-locale")?.value;
  const locale = isLocale(localeCookie) ? localeCookie : "fr";
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
  const access = await getAdminAccess();
  if (access.status !== "authorized") return null;

  const metrics = await Promise.all([
    loadCount(access.supabase, "pillars.read", async () =>
      access.supabase.from("company_pillars").select("id", {
        count: "exact",
        head: true,
      }),
    ),
    loadCount(access.supabase, "partners.read", async () =>
      access.supabase.from("partners").select("id", {
        count: "exact",
        head: true,
      }),
    ),
    loadCount(access.supabase, "services.read", async () =>
      access.supabase.from("company_services").select("id", {
        count: "exact",
        head: true,
      }),
    ),
    loadCount(access.supabase, "quotes.read", async () =>
      access.supabase.from("company_quote_requests").select("id", {
        count: "exact",
        head: true,
      }),
    ),
  ]);

  const cards = [
    { title: t("admin.dashboard.pillars"), description: t("admin.dashboard.pillars.desc"), metric: metrics[0] },
    { title: t("admin.dashboard.partners"), description: t("admin.dashboard.partners.desc"), metric: metrics[1] },
    { title: t("admin.dashboard.services"), description: t("admin.dashboard.services.desc"), metric: metrics[2] },
    { title: t("admin.dashboard.quotes"), description: t("admin.dashboard.quotes.desc"), metric: metrics[3] },
  ];

  return (
    <>
      <p className="ttg-admin-kicker">{t("admin.dashboard.kicker")}</p>
      <h1>{t("admin.dashboard.title")}</h1>
      <p className="ttg-admin-intro">
        {t("admin.dashboard.intro")}
      </p>
      <section className="ttg-admin-metrics" aria-label="Indicateurs issus de la base">
        {cards.map(({ title, description, metric }) => (
          <article className="ttg-admin-metric" key={title}>
            <h2>{title}</h2>
            <strong>{metric.error ? "!" : metric.value ?? "—"}</strong>
            <p>{metric.error ? t("admin.dashboard.unavailable") : description}</p>
          </article>
        ))}
      </section>
      {metrics.some((metric) => metric.error) && (
        <p className="ttg-admin-error" role="alert">
          {t("admin.dashboard.error")}
        </p>
      )}
    </>
  );
}
