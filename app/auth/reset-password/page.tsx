"use client";

import Link from "next/link";
import { BackendAuthForm } from "../../../components/BackendAuthForm";
import { useI18n } from "../../../components/I18nProvider";

export default function ResetPasswordPage() {
  const { t } = useI18n();
  return (
    <main className="j-auth">
      <section className="j-auth-area">
        <div>
          <h1>{t("auth.reset.title")}</h1>
          <p>{t("auth.reset.description")}</p>
          <BackendAuthForm mode="reset-password" />
          <Link href="/espace-client/connexion">{t("auth.back.login")}</Link>
        </div>
      </section>
    </main>
  );
}
