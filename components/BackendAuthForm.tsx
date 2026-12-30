"use client";

import { useActionState } from "react";
import { useI18n } from "./I18nProvider";
import {
  requestPasswordResetAction,
  signInAction,
  signUpAction,
  updatePasswordAction,
  type AuthActionState,
} from "../app/actions/auth";

type AuthMode = "sign-in" | "sign-up" | "reset-request" | "reset-password";
type AccountType = "buyer" | "supplier";

const emptyState: AuthActionState = {};

export function BackendAuthForm({
  mode,
  accountType = "buyer",
  nextPath,
}: {
  mode: AuthMode;
  accountType?: AccountType;
  nextPath?: string;
}) {
  const { t, locale } = useI18n();
  const action =
    mode === "sign-in"
      ? signInAction
      : mode === "sign-up"
        ? signUpAction
        : mode === "reset-request"
          ? requestPasswordResetAction
          : updatePasswordAction;
  const [state, formAction, pending] = useActionState(action, emptyState);

  return (
    <form action={formAction} className="j-form">
      <input type="hidden" name="locale" value={locale} />
      {mode === "sign-in" && nextPath === "/admin" && (
        <input type="hidden" name="next" value="/admin" />
      )}
      {mode === "sign-up" && (
        <>
          <div className="j-grid">
            <label className="j-field">
              <span>{t("auth.first")} *</span>
              <input name="first_name" autoComplete="given-name" required maxLength={100} />
            </label>
            <label className="j-field">
              <span>{t("auth.last")} *</span>
              <input name="last_name" autoComplete="family-name" required maxLength={100} />
            </label>
          </div>
          <label className="j-field">
            <span>{t("auth.organization")} *</span>
            <input name="organization_name" autoComplete="organization" required minLength={2} maxLength={200} />
          </label>
          {accountType === "buyer" && (
            <label className="j-field">
              <span>{t("auth.organization.type")} *</span>
              <select name="organization_type" required defaultValue="company">
                <option value="company">{t("auth.company")}</option>
                <option value="public_institution">{t("auth.institution")}</option>
                <option value="nonprofit">{t("auth.ngo")}</option>
                <option value="independent">{t("auth.independent")}</option>
              </select>
            </label>
          )}
          {accountType === "supplier" && (
            <input type="hidden" name="organization_type" value="company" />
          )}
          <input type="hidden" name="account_type" value={accountType} />
        </>
      )}

      {mode !== "reset-password" && (
        <label className="j-field">
          <span>{t("auth.email")} *</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="prenom.nom@organisation.org"
          />
        </label>
      )}

      {(mode === "sign-in" || mode === "sign-up") && (
        <label className="j-field">
          <span>{t("auth.password")} *</span>
          <input
            name="password"
            type="password"
            autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
            required
            minLength={mode === "sign-up" ? 12 : 1}
            maxLength={128}
          />
        </label>
      )}

      {mode === "reset-password" && (
        <>
          <label className="j-field">
            <span>{t("auth.new.password")} *</span>
            <input name="password" type="password" autoComplete="new-password" minLength={12} maxLength={128} required />
          </label>
          <label className="j-field">
            <span>{t("auth.confirm.password")} *</span>
            <input name="password_confirmation" type="password" autoComplete="new-password" minLength={12} maxLength={128} required />
          </label>
        </>
      )}

      {mode === "sign-up" && (
        <label className="j-check">
          <input name="terms" type="checkbox" required />
          {t("auth.terms")}
        </label>
      )}

      <button className="j-button primary" type="submit" disabled={pending}>
        {pending
          ? t("auth.pending")
          : mode === "sign-in"
            ? t("auth.signin")
            : mode === "sign-up"
              ? t("auth.signup")
              : mode === "reset-request"
                ? t("auth.reset.request")
                : t("auth.reset.password")}
      </button>
      {state.error && (
        <p className="j-feedback" role="alert">
          {state.error}
        </p>
      )}
      {state.notice && (
        <p className="j-feedback" role="status">
          {state.notice}
        </p>
      )}
    </form>
  );
}
