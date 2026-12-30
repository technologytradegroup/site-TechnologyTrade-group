import { siFacebook, siInstagram, siX } from "simple-icons";
import { socialLinks } from "../lib/social-links";
import { useI18n } from "./I18nProvider";

const linkedinPath = "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.459-2.136 2.826v5.78H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zm1.777 13.019H3.56V9h3.554v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

const paths = {
  instagram: siInstagram.path,
  facebook: siFacebook.path,
  x: siX.path,
  linkedin: linkedinPath,
};

export function SocialLinks({ className = "" }: { className?: string }) {
  const { t } = useI18n();
  return (
    <div className={`social-links ${className}`.trim()} aria-label={t("footer.follow")}>
      <h3 className="social-heading">{t("footer.follow")}</h3>
      {socialLinks.map((social) => (
        <a
          key={social.name}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Suivre TechnologyTrade Group sur ${social.name}`}
          title={social.name}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d={paths[social.icon]} />
          </svg>
        </a>
      ))}
    </div>
  );
}
