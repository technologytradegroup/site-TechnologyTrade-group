"use server";

import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "../../lib/supabase/server";
import {
  getSupabasePublicConfig,
  isSupabaseConfigured,
  SupabaseConfigurationError,
} from "../../lib/supabase/config";
import { isLocale } from "../../lib/i18n";
import { translate } from "../../lib/translations";

export type AuthActionState = {
  error?: string;
  notice?: string;
};

function readSafeNext(formData: FormData): string {
  const value = formData.get("next");
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\") ||
    /[\r\n]/.test(value)
  ) {
    return "/auth/connected";
  }

  try {
    const url = new URL(value, "https://local.invalid");
    if (
      url.origin !== "https://local.invalid" ||
      !["/admin", "/auth/connected"].includes(url.pathname)
    ) {
      return "/auth/connected";
    }
    return url.pathname;
  } catch {
    return "/auth/connected";
  }
}

function readEmail(formData: FormData): string | null {
  const value = formData.get("email");
  if (typeof value !== "string") return null;

  const email = value.trim().toLowerCase();
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? email
    : null;
}

function readLocale(formData: FormData) {
  const value = formData.get("locale");
  const candidate = typeof value === "string" ? value : undefined;
  return isLocale(candidate) ? candidate : "fr";
}

function readSiteUrl(): string | null {
  try {
    return getSupabasePublicConfig().siteUrl?.replace(/\/$/, "") ?? null;
  } catch (error) {
    if (error instanceof SupabaseConfigurationError) return null;
    throw error;
  }
}

function missingConfiguration(locale: "fr" | "en" | "zh-CN"): AuthActionState {
  return {
    error: translate(locale, "auth.server.backend"),
  };
}

export async function signInAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const locale = readLocale(formData);
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
  if (!isSupabaseConfigured()) return missingConfiguration(locale);

  const email = readEmail(formData);
  const password = formData.get("password");
  if (
    !email ||
    typeof password !== "string" ||
    password.length === 0 ||
    password.length > 128
  ) {
    return { error: t("auth.server.credentials") };
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return {
      error: t("auth.server.signin"),
    };
  }

  redirect(readSafeNext(formData));
}

export async function signUpAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const locale = readLocale(formData);
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
  if (!isSupabaseConfigured()) return missingConfiguration(locale);

  const email = readEmail(formData);
  const password = formData.get("password");
  const firstName = formData.get("first_name");
  const lastName = formData.get("last_name");
  const organizationName = formData.get("organization_name");
  const accountType = formData.get("account_type");
  const organizationType = formData.get("organization_type");

  if (
    !email ||
    typeof password !== "string" ||
    password.length < 12 ||
    password.length > 128 ||
    typeof firstName !== "string" ||
    firstName.trim().length < 1 ||
    firstName.trim().length > 100 ||
    typeof lastName !== "string" ||
    lastName.trim().length < 1 ||
    lastName.trim().length > 100 ||
    typeof organizationName !== "string" ||
    organizationName.trim().length < 2 ||
    organizationName.trim().length > 200 ||
    typeof organizationType !== "string" ||
    !["company", "public_institution", "nonprofit", "independent"].includes(
      organizationType,
    ) ||
    (accountType !== "buyer" && accountType !== "supplier") ||
    formData.get("terms") !== "on"
  ) {
    return {
      error: t("auth.server.signup.fields"),
    };
  }

  const siteUrl = readSiteUrl();
  if (!siteUrl) {
    return {
      error: t("auth.server.siteurl"),
    };
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${siteUrl}/auth/callback?next=/auth/connected`,
      data: {
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        organization_name: organizationName.trim(),
        organization_type: organizationType,
        account_type: accountType,
      },
    },
  });

  if (error) {
    return {
      error: t("auth.server.signup.error"),
    };
  }

  if (data.session) redirect("/auth/connected");

  return {
    notice: t("auth.server.signup.notice"),
  };
}

export async function requestPasswordResetAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const locale = readLocale(formData);
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
  if (!isSupabaseConfigured()) return missingConfiguration(locale);

  const email = readEmail(formData);
  if (!email) return { error: t("auth.server.reset.email") };

  const siteUrl = readSiteUrl();
  if (!siteUrl) {
    return {
      error: t("auth.server.reset.site"),
    };
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${siteUrl}/auth/callback?next=/auth/reset-password`,
  });

  if (error) {
    return {
      error: t("auth.server.reset.error"),
    };
  }

  return {
    notice: t("auth.server.reset.notice"),
  };
}

export async function updatePasswordAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const locale = readLocale(formData);
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
  if (!isSupabaseConfigured()) return missingConfiguration(locale);

  const password = formData.get("password");
  const confirmation = formData.get("password_confirmation");
  if (
    typeof password !== "string" ||
    password.length < 12 ||
    password.length > 128
  ) {
    return {
      error: t("auth.server.password.length"),
    };
  }
  if (password !== confirmation) {
    return { error: t("auth.server.password.match") };
  }

  const supabase = await createServerSupabaseClient();
  const { data, error: userError } = await supabase.auth.getUser();
  if (userError || !data.user) {
    return {
      error: t("auth.server.password.invalid"),
    };
  }

  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    return {
      error: t("auth.server.password.update"),
    };
  }

  redirect("/auth/connected");
}

export async function signOutAction(): Promise<void> {
  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error("La déconnexion n’a pas pu être terminée.");
  redirect("/espace-client/connexion");
}
