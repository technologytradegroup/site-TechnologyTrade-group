"use client";

import "../app/institutional.css";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { MapArtwork } from "./MapArtwork";
import { SocialLinks } from "./SocialLinks";
import { LanguageSelector } from "./LanguageSelector";
import { useI18n } from "./I18nProvider";
import type { TranslationKey } from "../lib/translations";
import { pages, type PageId } from "../lib/institutional-pages";
import {
  ArrowRight, BadgeCheck, BriefcaseBusiness, Building2, CalendarDays, ChartNoAxesColumn,
  Check, ChevronDown, CircleCheck, Cloud, Code2, Eye, FileText, FlaskConical, Globe2, GraduationCap,
  Handshake, HeartHandshake, Info, Landmark, Leaf, LockKeyhole, Mail, MapPin, Menu,
  MessageCircle, Network, Phone, Rocket, Scale, Search, Send, ShieldCheck, Sparkles,
  Store, Wallet, X, type LucideIcon,
} from "lucide-react";

type IconType = LucideIcon;

const iconBox = (Icon: IconType) => <span className="institutional-icon"><Icon size={19} strokeWidth={1.8} aria-hidden="true" /></span>;

export function InstitutionalHeader({ current }: { current: PageId }) {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [
    [t("nav.marketplace"), "/marketplace", false],
    [t("nav.opportunities"), "/opportunites", false],
    [t("nav.ecosystem"), "/ecosysteme", true],
    [t("nav.resources"), "/ressources", true],
    [t("nav.about"), "/presentation-du-groupe", true],
  ] as const;
  return <header className="institutional-header">
    <div className="institutional-utility"><div className="institutional-container utility-inner">
      <span><Globe2 size={12} aria-hidden="true" /> Plateforme numérique Afrique et international</span>
      <div><Link href="/faq">{t("nav.help")}</Link><Link href="/espace-fournisseur/inscription-professionnelle">{t("nav.supplier")}</Link><LanguageSelector compact /><span>EUR € <ChevronDown size={10} /></span></div>
    </div></div>
    <div className="institutional-nav-wrap"><div className="institutional-container institutional-nav-row">
      <Link className="institutional-brand" href="/#accueil" aria-label="TechnologyTrade Group — accueil"><Image src="/brand/Logo_horizontal_couleur.svg" alt="TechnologyTrade Group" width={1221} height={382} priority /></Link>
      <nav className={`institutional-nav${menuOpen ? " is-open" : ""}`} aria-label="Navigation principale">
        {nav.map(([label, href, chevron]) => {
          const className = (current === "ecosysteme" && label === t("nav.ecosystem")) || (["fonctionnement", "solutions", "tarifs"].includes(current) && label === t("nav.marketplace")) || (["vision", "gouvernance", "carrieres"].includes(current) && label === t("nav.about")) ? "is-active" : undefined;
          return href ? <Link key={label} className={className} href={href}>{label}{chevron && <ChevronDown size={11} aria-hidden="true" />}</Link> : <span key={label} className={className} aria-disabled="true">{label}</span>;
        })}
      </nav>
      <div className="institutional-actions"><Link className="institutional-search" href="/marketplace/recherche" aria-label={t("nav.search")}><Search size={16} /></Link><Link className="button button--outline" href="/espace-client/connexion">{t("nav.login")}</Link><Link className="button button--primary" href="/demande/presentation-du-service">{t("nav.need")}</Link></div>
      <button className="institutional-menu" type="button" aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
    </div></div>
  </header>;
}

export function InstitutionalFooter() {
  const { t } = useI18n();
  return <footer className="institutional-footer">
    <div className="institutional-container institutional-footer-main">
      <div className="institutional-footer-brand"><Link href="/#accueil" aria-label="TechnologyTrade Group — accueil"><Image src="/brand/Logo_horizontal_blanc.svg" alt="TechnologyTrade Group" width={1221} height={382} /></Link><p>{t("footer.tagline")}</p><SocialLinks className="institutional-social" /></div>
      <FooterColumn title={t("footer.platform")} links={[["Marketplace", "/marketplace"], [t("footer.submit"), "/demande/presentation-du-service"], [t("nav.opportunities"), "/opportunites"], [t("footer.functioning"), "/fonctionnement-de-la-plateforme"], [t("footer.pricing"), "/tarifs"]]} />
      <FooterColumn title={t("footer.ecosystem")} links={[["Fournisseurs", "/marketplace/fournisseurs/atlas-software-studio"], [t("footer.partners"), "/partenariats"], [t("footer.startups"), "/opportunites"], [t("footer.institutions"), "/opportunites"], [t("footer.ngos"), "/opportunites"]]} />
      <FooterColumn title={t("footer.resources")} links={[["Actualités", "/ressources"], [t("footer.reports"), "/ressources"], [t("footer.cases"), "/ressources"], [t("footer.guides"), "/ressources"], [t("footer.events"), "/ressources"]]} />
      <FooterColumn title={t("footer.group")} links={[[t("nav.about"), "/presentation-du-groupe"], [t("footer.vision"), "/vision-et-mission"], [t("footer.governance"), "/gouvernance-et-equipe"], [t("footer.careers"), "/carrieres"], [t("footer.contact"), "/contact"]]} />
    </div>
    <div className="institutional-legal"><div className="institutional-container"><span>© 2026 TechnologyTrade Group. {t("footer.rights")}</span><nav aria-label="Informations légales"><Link href="/conditions-utilisation">{t("footer.terms")}</Link><Link href="/politique-de-confidentialite">{t("footer.privacy")}</Link><Link href="/mentions-legales">{t("footer.legal")}</Link><Link href="/politique-de-confidentialite">{t("footer.cookies")}</Link></nav></div></div>
  </footer>;
}

function FooterColumn({ title, links }: { title: string; links: [string, string | null][] }) {
  return <div className="institutional-footer-column"><h2>{title}</h2>{links.map(([label, href]) => href ? <Link key={label} href={href}>{label}</Link> : <span key={label} aria-disabled="true">{label}</span>)}</div>;
}

function PageIntro({ id }: { id: PageId }) {
  const { t } = useI18n();
  const page = pages[id];
  const legal = id === "conditions" || id === "mentions";
  const title = t(`page.${id}.title` as TranslationKey);
  const description = t(`page.${id}.description` as TranslationKey);
  return <section className="institutional-intro"><div className="institutional-container">
    <nav className="institutional-breadcrumb" aria-label="Fil d’Ariane"><Link href="/">{t("nav.home")}</Link><span>›</span>{id === "contact" ? <span aria-current="page">{t("footer.contact")}</span> : id === "ecosysteme" ? <span aria-current="page">{t("nav.ecosystem")}</span> : <>{page.parent === "Informations légales" ? <Link href="/mentions-legales">{t("footer.legal")}</Link> : page.parent === "À propos" ? <Link href="/presentation-du-groupe">{t("nav.about")}</Link> : page.parent === "Plateforme" ? <Link href="/fonctionnement-de-la-plateforme">{t("footer.platform")}</Link> : page.parent === "Écosystème" ? <Link href="/ecosysteme">{t("nav.ecosystem")}</Link> : <Link href="/faq">{t("nav.help")}</Link>}<span>›</span><span aria-current="page">{id === "faq" ? "FAQ" : id === "fonctionnement" ? t("footer.functioning") : title}</span></>}</nav>
    <div className="institutional-intro-content"><div><h1>{title}</h1><p>{description}</p></div>{legal && <span className="institutional-updated"><CalendarDays size={13} /> Dernière mise à jour : 15 octobre 2026</span>}</div>
  </div></section>;
}

function Card({ icon: Icon, title, children, className = "" }: { icon?: IconType; title: string; children: React.ReactNode; className?: string }) {
  return <article className={`institutional-card ${className}`}>{Icon && iconBox(Icon)}<h3>{title}</h3>{children}</article>;
}

const faqPreview = [
  ["La plateforme est-elle gratuite pour les acheteurs ?", "Oui. L’expression d’un besoin, la consultation du catalogue et la demande de devis sont gratuites."],
  ["Comment les fournisseurs sont-ils sélectionnés ?", ""],
  ["Puis-je comparer plusieurs devis ?", ""],
  ["Dans quelles langues puis-je utiliser la plateforme ?", ""],
];

function Vision() {
  const { t } = useI18n();
  const values = [[BadgeCheck, t("vision.values.trust"), t("vision.values.trust.text")], [Eye, t("vision.values.transparency"), t("vision.values.transparency.text")], [Handshake, t("vision.values.cooperation"), t("vision.values.cooperation.text")], [Leaf, t("vision.values.impact"), t("vision.values.impact.text")]] as const;
  const milestones = [["2026", "Lancement", "Marketplace, expression des besoins et espaces clients."], ["2027", "Extension", "Opportunités, appels d’offres et programmes startups."], ["2028", "Intégration", "Paiement sécurisé et contrats numériques."], ["2030", "Rayonnement", "Hub entre l’Afrique et les autres continents."]] as const;
  const commitments = [[ShieldCheck, "Sécurité des échanges", "Données hébergées sur le continent, chiffrement et contrôle d’accès."], [Scale, "Équité d’accès", "Mêmes règles pour les startups et les grands groupes."], [Sparkles, "Multilinguisme", "Plateforme en français et en anglais, d’autres langues à venir."]] as const;
  return <>
    <main className="institutional-container institutional-section vision-main">
      <div className="vision-feature-grid"><article className="vision-feature vision-feature--dark"><span>{t("vision.eyebrow")}</span><h2>{t("vision.title")}</h2><div className="vision-rays" aria-hidden="true" /></article><article className="vision-feature vision-feature--light"><span>{t("mission.eyebrow")}</span><h2>{t("mission.title")}</h2><p>{t("mission.description")}</p></article></div>
      <section className="vision-subsection"><p className="institutional-eyebrow">{t("vision.values.eyebrow")}</p><h2>{t("vision.values.title")}</h2><div className="vision-values">{values.map(([Icon, title, text]) => <div key={title}>{iconBox(Icon)}<h3>{title}</h3><p>{text}</p></div>)}</div></section>
      <section className="vision-subsection"><p className="institutional-eyebrow">Feuille de route</p><h2>Les prochaines étapes</h2><div className="vision-roadmap">{milestones.map(([year, title, text], index) => <article key={year} className={index === 0 ? "is-current" : ""}><h3>{year}</h3><strong>{title}</strong><p>{text}</p></article>)}</div></section>
    </main>
    <section className="vision-commitments"><div className="institutional-container"><h2>{t("vision.commitments.title")}</h2><div>{commitments.map(([Icon, title, text]) => <Card key={title} icon={Icon} title={title}><p>{text}</p></Card>)}</div></div></section>
    <JoinBanner title={t("vision.join.title")} description={t("vision.join.description")} action={t("vision.join.action")} href="/partenariats" />
  </>;
}

function Functioning() {
  const { t } = useI18n();
  const processGroups = [
    { icon: Building2, title: t("functioning.business"), steps: [t("functioning.business.account"), t("functioning.business.need"), t("functioning.business.compare"), t("functioning.business.contract")], action: t("functioning.create.account"), href: "/espace-client/connexion" },
    { icon: BriefcaseBusiness, title: t("functioning.supplier"), steps: [t("functioning.supplier.verify"), t("functioning.supplier.publish"), t("functioning.supplier.respond"), t("functioning.supplier.deliver")], action: t("functioning.become.supplier"), href: "/espace-fournisseur/inscription-professionnelle" },
    { icon: Rocket, title: t("functioning.startup"), steps: [t("functioning.startup.explore"), t("functioning.startup.apply"), t("functioning.startup.partners"), t("functioning.startup.follow")], action: t("functioning.explore.opportunities"), href: "/opportunites" },
  ];
  const assurances = [[BadgeCheck, "Fournisseurs vérifiés", "Existence légale, références et solidité financière contrôlées avant publication."], [LockKeyhole, "Échanges sécurisés", "Messages, documents et devis restent dans la plateforme."], [MessageCircle, "Réponse garantie", "Les fournisseurs s’engagent à répondre sous cinq jours ouvrés."], [Scale, "Médiation", "En cas de désaccord, un médiateur indépendant intervient."]] as const;
  const [open, setOpen] = useState(0);
  return <>
    <main className="institutional-container institutional-section"><div className="centered-heading"><h2>{t("functioning.heading")}</h2><p>{t("functioning.subtitle")}</p></div><div className="process-grid">{processGroups.map(({ icon: Icon, title, steps, action, href }) => <Card key={title} icon={Icon} title={title} className="process-card"><ol>{steps.map((step, index) => <li key={step}><span>{index + 1}</span>{step}</li>)}</ol>{href ? <Link className="button button--outline" href={href}>{action}</Link> : <button className="button button--outline" type="button" disabled title="Cette destination n’est pas incluse dans ce lot.">{action}</button>}</Card>)}</div></main>
    <section className="process-assurances"><div className="institutional-container"><div><p className="institutional-eyebrow">{t("functioning.assurances.eyebrow")}</p><h2>{t("functioning.assurances.title")}</h2><p>{t("functioning.assurances.description")}</p></div><div className="assurance-grid">{assurances.map(([Icon, title, text]) => <article key={title}>{iconBox(Icon)}<h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="institutional-container process-faq"><div><h2>{t("functioning.faq.title")}</h2><p>{t("functioning.faq.description")}</p><Link className="text-link" href="/faq">{t("functioning.faq.link")} <ArrowRight size={14} /></Link></div><div className="process-accordion">{faqPreview.map(([question, answer], index) => <div key={question} className="institutional-accordion"><button aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}>{question}<span>{open === index ? "−" : "+"}</span></button>{open === index && answer && <p>{answer}</p>}</div>)}</div></section>
    <JoinBanner title={t("functioning.join.title")} description={t("functioning.join.description")} action={t("functioning.join.action")} href="/demande/presentation-du-service" secondary={t("functioning.join.secondary")} secondaryHref="/marketplace" />
  </>;
}

function Solutions() {
  const { t } = useI18n();
  const services = [
    [FileText, t("solutions.service.need"), t("solutions.service.need.text"), "/fonctionnement-de-la-plateforme"],
    [Store, t("solutions.service.market"), t("solutions.service.market.text"), "/tarifs"],
    [Handshake, t("solutions.service.match"), t("solutions.service.match.text"), "/contact"],
    [Scale, t("solutions.service.tender"), t("solutions.service.tender.text"), "/partenariats"],
    [GraduationCap, t("solutions.service.support"), t("solutions.service.support.text"), "/contact"],
    [ChartNoAxesColumn, t("solutions.service.research"), t("solutions.service.research.text"), "/ecosysteme"],
  ] as const;
  const domains = [
    [Code2, "TechnologyTrade Software", "Logiciels et applications", "ERP, applications métier, e-gouvernement", "software"],
    [Sparkles, "TechnologyTrade AI", "Intelligence artificielle et données", "Analyse de données, assistants, cartographie", "ai"],
    [Cloud, "TechnologyTrade Cloud", "Cloud et infrastructures", "Hébergement, réseaux, matériel", "cloud"],
    [ShieldCheck, "TechnologyTrade Cyber", "Cybersécurité", "Audit, SOC, conformité", "cyber"],
    [GraduationCap, "TechnologyTrade Academy", "Formation et compétences", "Formations certifiantes, coaching", "academy"],
    [FlaskConical, "TechnologyTrade Labs", "Recherche et innovation", "Prototypage, recherche appliquée", "labs"],
    [Landmark, "TechnologyTrade Capital", "Financement et investissement", "Paiement, financement, investissement", "capital"],
    [Store, "TechnologyTrade Market", "Marketplace", "Services numériques et produits", "market"],
    [HeartHandshake, "TechnologyTrade Foundation", "Impact et ONG", "Programmes d’impact, ONG, bailleurs", "foundation"],
  ] as const;
  return <>
    <main className="institutional-container institutional-section"><div className="service-grid">{services.map(([Icon, title, text, href]) => <Card key={title} icon={Icon} title={title}><p>{text}</p><Link className="text-link" href={href}>{t("solutions.learn")} <ArrowRight size={14} /></Link></Card>)}</div></main>
    <section className="domain-section"><div className="institutional-container"><h2>{t("solutions.domains.title")}</h2><p>{t("solutions.domains.description")}</p><div className="domain-grid">{domains.map(([Icon, brand, title, description, color]) => <article className={`domain-item domain-item--${color}`} key={brand}>{iconBox(Icon)}<div><span>{brand}</span><h3>{title}</h3></div><p>{description}</p></article>)}</div></div></section>
    <JoinBanner title={t("solutions.join.title")} description={t("solutions.join.description")} action={t("solutions.join.action")} href="/demande/presentation-du-service" />
  </>;
}

function Ecosystem() {
  const { t } = useI18n();
  const ecosystemActors = [[Building2, t("ecosystem.companies"), "640"], [Landmark, t("ecosystem.institutions"), "86"], [BriefcaseBusiness, t("ecosystem.suppliers"), "1 240"], [Rocket, t("ecosystem.startups"), "310"], [HeartHandshake, t("ecosystem.ngos"), "74"], [GraduationCap, t("ecosystem.universities"), "42"]] as const;
  const hubs = [[t("ecosystem.west"), "Dakar · Abidjan · Lagos"], [t("ecosystem.north"), "Casablanca · Le Caire"], [t("ecosystem.central"), "Brazzaville · Douala"], [t("ecosystem.east"), "Nairobi · Kigali · Addis-Abeba"], [t("ecosystem.south"), "Johannesburg · Lusaka"]] as const;
  const names = ["Casablanca", "Le Caire", "Dakar", "Abidjan", "Lagos", "Douala", "Brazzaville", "Kigali", "Nairobi", "Addis-Abeba", "Johannesburg"];
  return <>
    <section className="institutional-container institutional-section actor-section"><div><h2>{t("ecosystem.heading")}</h2><p>{t("ecosystem.subtitle")}</p></div><div className="actor-stats">{ecosystemActors.map(([Icon, label, value]) => <article key={label}>{iconBox(Icon)}<h3>{label}</h3><strong>{value}</strong></article>)}</div></section>
    <section className="hub-section"><div className="institutional-container hub-grid"><div><p className="institutional-eyebrow">{t("ecosystem.hubs.eyebrow")}</p><h2>{t("ecosystem.hubs.title")}</h2><p>{t("ecosystem.hubs.description")}</p><ul>{hubs.map(([region, cities]) => <li key={region}><strong>{region}</strong><span>{cities}</span></li>)}</ul></div><div className="hub-map" role="img" aria-label="Carte de l’Afrique et des villes des hubs régionaux"><MapArtwork variant="ecosystem" />{names.map((name, index) => <span className={`hub-city hub-city--${index}`} key={name}><i />{name}</span>)}</div></div></section>
    <section className="institutional-container ecosystem-brands"><p>{t("ecosystem.brands")}</p><div>{["Atlas", "Kivu", "Sahel", "Nexora", "Baobab", "Zambezi", "Mara", "Lumen"].map(name => <span key={name}>{name}</span>)}</div></section>
    <JoinBanner title={t("ecosystem.join.title")} description={t("ecosystem.join.description")} action={t("ecosystem.join.action")} disabled secondary={t("ecosystem.join.secondary")} secondaryHref="/partenariats" />
  </>;
}

function Partnership() {
  const { t } = useI18n();
  const partnerTypes = [
    [Landmark, t("partner.institutional"), t("partner.institutional.text")],
    [Network, t("partner.technological"), t("partner.technological.text")],
    [Wallet, t("partner.financial"), t("partner.financial.text")],
    [GraduationCap, t("partner.academic"), t("partner.academic.text")],
  ] as const;
  const benefits = [[t("partner.benefit.visibility"), t("partner.benefit.visibility.text")], [t("partner.benefit.data"), t("partner.benefit.data.text")], [t("partner.benefit.programs"), t("partner.benefit.programs.text")], [t("partner.benefit.governance"), t("partner.benefit.governance.text")]] as const;
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSent(true); }
  return <>
    <main className="institutional-container institutional-section"><div className="partner-type-grid">{partnerTypes.map(([Icon, title, text]) => <Card key={title} icon={Icon} title={title}><p>{text}</p></Card>)}</div></main>
    <section className="partner-content"><div className="institutional-container partner-content-grid"><div><p className="institutional-eyebrow">{t("partner.why")}</p><h2>{t("partner.benefits.title")}</h2><ul className="benefit-list">{benefits.map(([title, text]) => <li key={title}><CircleCheck size={20} /><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul></div>
      <form className="institutional-form partner-form" onSubmit={submit}><h2>{t("partner.form.title")}</h2><p>{t("partner.form.description")}</p><label>{t("partner.form.organization")} <em>*</em><input required placeholder="Nom de l’organisation" /></label><label>{t("partner.form.type")} <em>*</em><select required defaultValue=""><option value="" disabled>{t("partner.form.choose")}</option>{partnerTypes.map(([, type]) => <option key={type}>{type}</option>)}</select></label><label>{t("partner.form.contact")} <em>*</em><input type="email" required placeholder="Nom et adresse e-mail" /></label><label>{t("partner.form.proposal")}<textarea placeholder={t("partner.form.proposal.placeholder")} /></label><button className="button button--primary" type="submit">{t("partner.form.submit")}</button>{sent && <p className="form-status" role="status">{t("partner.form.sent")}</p>}</form>
    </div></section>
  </>;
}

function Contact() {
  const { t } = useI18n();
  const subjectOptions = [t("contact.subject.quote")];
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSent(true); }
  const contacts = [[Mail, t("contact.general"), "contact@technologytrade.group"], [BriefcaseBusiness, t("contact.suppliers"), "fournisseurs@technologytrade.group"], [Landmark, t("contact.institutions"), "partenariats@technologytrade.group"], [Phone, t("contact.phone"), "+242 06 458 3661"]] as const;
  return <>
    <main className="institutional-container institutional-section contact-grid">
      <form className="institutional-form contact-form" onSubmit={submit}><h2>{t("contact.write")}</h2><div className="form-two-columns"><label>{t("contact.fullname")} <em>*</em><input required placeholder="Prénom et nom" /></label><label>{t("contact.email")} <em>*</em><input type="email" required placeholder="adresse@organisation.org" /></label><label>{t("contact.organization")}<input placeholder="Nom de l’organisation" /></label><label>{t("contact.profile")} <em>*</em><select required defaultValue=""><option value="" disabled>{t("contact.choose.profile")}</option><option>{t("contact.buyer")}</option><option>{t("contact.supplier")}</option><option>{t("contact.partner")}</option></select></label></div><label>{t("contact.subject")} <em>*</em><select defaultValue={subjectOptions[0]}>{subjectOptions.map(subject => <option key={subject}>{subject}</option>)}</select></label><label>{t("contact.message")} <em>*</em><textarea required placeholder={t("contact.message.placeholder")} /></label><label className="consent"><input type="checkbox" required defaultChecked /><span>{t("contact.consent")}</span></label><div className="contact-submit"><button className="button button--primary" type="submit"><Send size={16} />{t("contact.submit")}</button><span>{t("contact.response")}</span></div>{sent && <p className="form-status" role="status">{t("contact.sent")}</p>}</form>
      <aside className="contact-aside"><div className="contact-details">{contacts.map(([Icon, title, text]) => <div key={title}>{iconBox(Icon)}<h3>{title}</h3><p>{text}</p></div>)}</div><div className="contact-hours"><h3>{t("contact.hours")}</h3><p>{t("contact.hours.text")}</p></div><div className="contact-note"><Info size={18} /><p>{t("contact.note")}</p></div></aside>
    </main>
    <section className="contact-offices"><div className="institutional-container"><h2>{t("contact.offices")}</h2><div>{[1, 2, 3].map(number => <article key={number}><div className="office-art"><span /><span /><span /></div><p>{t("contact.address")}</p></article>)}</div></div></section>
  </>;
}

function FAQ() {
  const { t } = useI18n();
  const faqSections = [
    { title: t("faq.start"), count: "12", icon: Rocket, items: [] },
    { title: t("faq.need"), count: "9", icon: FileText, items: [] },
    { title: t("faq.marketplace"), count: "14", icon: Store, items: [[t("faq.compare.q"), t("faq.compare.a")], [t("faq.badge.q"), ""], [t("faq.demo.q"), ""], [t("faq.taxes.q"), ""], [t("faq.rating.q"), ""], [t("faq.search.save.q"), ""]] },
    { title: t("faq.suppliers"), count: "11", icon: BriefcaseBusiness, items: [] },
    { title: t("faq.payment"), count: "8", icon: Wallet, items: [] },
    { title: t("faq.account"), count: "7", icon: ShieldCheck, items: [] },
  ] as const;
  const [selected, setSelected] = useState(t("faq.marketplace"));
  const [expanded, setExpanded] = useState(0);
  const [query, setQuery] = useState("");
  const section = faqSections.find(item => item.title === selected) ?? faqSections[2];
  const questions = useMemo(() => section.items.filter(([question]) => question.toLowerCase().includes(query.trim().toLowerCase())), [section, query]);
  return <>
    <section className="faq-search-band"><div className="institutional-container faq-search-inner"><p>{t("page.faq.description")}</p><form onSubmit={event => event.preventDefault()}><Search size={18} /><input aria-label={t("faq.search")} value={query} onChange={event => setQuery(event.target.value)} placeholder={t("faq.search.placeholder")} /><button className="button button--primary">{t("faq.search.submit")}</button></form></div></section>
    <main className="institutional-container institutional-section faq-layout"><nav className="faq-categories" aria-label="Catégories FAQ">{faqSections.map(({ icon: Icon, title, count }) => <button className={selected === title ? "is-selected" : ""} key={title} onClick={() => { setSelected(title); setExpanded(0); }} aria-pressed={selected === title}><Icon size={17} />{title}<span>{count}</span></button>)}</nav><section className="faq-questions"><div className="faq-section-title"><h2>{section.title}</h2><span>{selected === t("faq.marketplace") ? "14" : section.count} {t("faq.questions")}</span></div>{questions.length ? questions.map(([question, answer], index) => <div className="institutional-accordion" key={question}><button aria-expanded={expanded === index} onClick={() => setExpanded(expanded === index ? -1 : index)}>{question}<span>{expanded === index ? "−" : "+"}</span></button>{expanded === index && answer && <p>{answer}</p>}</div>) : query ? <p className="faq-empty">{t("faq.empty")}</p> : null}</section></main>
    <section className="faq-support"><div className="institutional-container"><div><h2>{t("faq.support.title")}</h2><p>{t("faq.support.description")}</p></div><div><Link href="/contact" className="button button--dark"><MessageCircle size={16} />{t("faq.support.contact")}</Link><Link href="/fonctionnement-de-la-plateforme" className="button button--outline">{t("faq.support.guides")}</Link></div></div></section>
  </>;
}

function LegalDocument({ id }: { id: "conditions" | "confidentialite" | "mentions" }) {
  const { t } = useI18n();
  const terms = [
    [t("legal.conditions.object"), t("legal.copy")],
    [t("legal.conditions.account"), ""], [t("legal.conditions.roles"), ""], [t("legal.conditions.offers"), ""], [t("legal.conditions.quotes"), ""], [t("legal.conditions.ip"), ""], [t("legal.conditions.responsibilities"), ""], [t("legal.conditions.mediation"), ""],
  ] as const;
  const privacy = [
    [t("legal.privacy.collected"), ""], [t("legal.privacy.purposes"), ""], [t("legal.privacy.sharing"), ""], [t("legal.privacy.hosting"), ""], [t("legal.privacy.retention"), ""], [t("legal.privacy.rights"), ""], [t("legal.privacy.cookies"), ""], [t("legal.privacy.contact"), ""],
  ] as const;
  const legalInfo = [
    [t("legal.mentions.publisher"), ""], [t("legal.mentions.director"), ""], [t("legal.mentions.host"), ""], [t("legal.mentions.ip"), ""], [t("legal.mentions.data"), ""], [t("legal.mentions.credits"), ""],
  ] as const;
  const entries = id === "conditions" ? terms : id === "confidentialite" ? privacy : legalInfo;
  const [active, setActive] = useState(0);
  return <main className="institutional-container legal-layout"><aside><span>{t("legal.summary")}</span><nav>{entries.map(([title], index) => <a className={active === index ? "is-active" : ""} href={`#legal-${index + 1}`} key={title} onClick={() => setActive(index)}>{index + 1}. {title}</a>)}</nav><div className="legal-help"><strong>{t("legal.help")}</strong><p>{t("legal.help.text")}</p><Link href="/contact" className="button button--outline">{t("legal.write")}</Link></div></aside><article>{entries.map(([title, text], index) => <section id={`legal-${index + 1}`} key={title} onMouseEnter={() => setActive(index)}><h2>{index + 1}. {title}</h2><p>{text || t("legal.copy")}</p></section>)}</article></main>;
}

function Governance() {
  const { t } = useI18n();
  const leaders = [
    { name: "Roslain Daril KINGUENGA", role: t("governance.president"), team: t("governance.executive"), photo: "/members/roslain-daril-kinguenga.jpeg" },
    { name: "Smith Blave MAYINDOU D.", role: t("governance.security"), team: t("governance.security.team"), photo: "/members/smith-blave-mayindou.png" },
  ] as const;
  return <><main className="institutional-container institutional-section leaders-section"><p className="institutional-eyebrow">{t("governance.eyebrow")}</p><h2>{t("governance.members.title")}</h2><div className="leader-grid">{leaders.map(({ name, role, team, photo }) => <article key={name}><div className="leader-art leader-art--photo"><Image src={photo} alt={`${t("governance.portrait")} ${name}`} fill sizes="(max-width: 720px) 50vw, 33vw" /></div><h3>{name}</h3><p>{role}</p><small>{team}</small></article>)}</div></main><section className="governance-section"><div className="institutional-container"><div><h2>{t("governance.title")}</h2><p>{t("governance.description")}</p></div></div></section></>;
}

function Careers() {
  const { t } = useI18n();
  const jobs = [
    [t("careers.job.designer"), "Brazzaville · Hybride", t("careers.product"), t("careers.contract.permanent")],
    [t("careers.job.fullstack"), "Lagos · Hybride", t("careers.tech"), t("careers.contract.permanent")],
    [t("careers.job.partnership"), "Brazzaville", t("careers.partnership"), t("careers.contract.permanent")],
    [t("careers.job.data"), "Nairobi · À distance", "Études", t("careers.contract.fixed")],
    [t("careers.job.verification"), "Dakar", t("careers.operations"), t("careers.contract.permanent")],
    [t("careers.job.support"), "Abidjan", t("careers.operations"), t("careers.contract.permanent")],
  ] as const;
  const teams = [t("careers.all"), t("careers.product"), t("careers.tech"), t("careers.operations"), t("careers.partnership")];
  const [active, setActive] = useState(teams[0]);
  const shown = jobs.filter(job => active === teams[0] || job[2] === active);
  const benefits = [[Rocket, t("careers.benefit.project"), t("careers.benefit.project.text")], [Globe2, t("careers.benefit.team"), t("careers.benefit.team.text")], [GraduationCap, t("careers.benefit.growth"), t("careers.benefit.growth.text")]] as const;
  return <><main className="institutional-container careers-main"><h2>{shown.length} {t("careers.open")}</h2><div className="career-filters" role="group" aria-label="Filtrer les offres par équipe">{teams.map(team => <button key={team} className={active === team ? "is-active" : ""} aria-pressed={active === team} onClick={() => setActive(team)}>{team}</button>)}</div><div className="job-list">{shown.map(([title, location, team, contract]) => <article key={title}><div><h3>{title}</h3><p><MapPin size={13} />{location}</p></div><span>{team}</span><small>{contract}</small><button type="button" disabled aria-label={`${t("careers.application.unavailable")} : ${title}`} title="Les détails des postes et candidatures ne sont pas disponibles dans cette maquette."><ArrowRight size={18} /></button></article>)}</div></main><section className="career-benefits"><div className="institutional-container"><h2>{t("careers.why")}</h2><div>{benefits.map(([Icon, title, text]) => <article key={title}>{iconBox(Icon)}<h3>{title}</h3><p>{text}</p></article>)}</div></div></section></>;
}

function Pricing() {
  const { t } = useI18n();
  const plans = [
    { name: t("pricing.discovery"), description: t("pricing.discovery.description"), monthly: 0, priceSuffix: t("pricing.forever"), features: ["Profil d’entreprise vérifié", "3 offres publiées", "Réponse à 5 demandes par mois", "Commission de 6 % sur les contrats"] },
    { name: t("pricing.professional"), description: t("pricing.professional.description"), monthly: 89, priceSuffix: t("pricing.per.month"), features: ["Offres illimitées", "Demandes illimitées", "Statistiques détaillées", "Jusqu’à 5 collaborateurs", "Commission de 4 % sur les contrats"], featured: true },
    { name: t("pricing.enterprise"), description: t("pricing.enterprise.description"), monthly: null, priceSuffix: "", features: ["Collaborateurs illimités", "API et intégrations", "Conseiller dédié", "Commission négociée", "Contrat-cadre"] },
  ] as const;
  const [annual, setAnnual] = useState(false);
  const comparisons = [[t("pricing.offers"), "3", "Illimitées", "Illimitées"], [t("pricing.requests"), "5 / mois", "Illimitées", "Illimitées"], [t("pricing.collaborators"), "1", "5", "Illimités"], [t("pricing.stats"), "Basiques", "Détaillées", "Personnalisées"], [t("pricing.commission"), "6 %", "4 %", "Négociée"]] as const;
  return <>
    <main className="institutional-container pricing-main">
      <div className="billing-toggle" role="group" aria-label="Période de facturation">
        <button className={!annual ? "is-active" : ""} aria-pressed={!annual} onClick={() => setAnnual(false)}>{t("pricing.monthly")}</button>
        <button className={annual ? "is-active" : ""} aria-pressed={annual} onClick={() => setAnnual(true)}>{t("pricing.annual")}</button>
      </div>
      <div className="pricing-grid">{plans.map(plan => {
        const featured = "featured" in plan && plan.featured;
        return <article className={`pricing-card${featured ? " is-featured" : ""}`} key={plan.name}>
          {featured && <span className="plan-badge">{t("pricing.most.chosen")}</span>}
          <h2>{plan.name}</h2><p>{plan.description}</p>
          <div className="plan-price">{plan.monthly === null ? t("pricing.quote") : <>{annual && plan.monthly > 0 ? plan.monthly * 10 : plan.monthly} €<small>{annual && plan.monthly > 0 ? t("pricing.per.year") : plan.priceSuffix}</small></>}</div>
          <button className={`button ${featured ? "button--primary" : "button--outline"}`} disabled title="Le choix d’un abonnement nécessite un parcours qui n’est pas inclus dans ce prototype.">{plan.name === t("pricing.enterprise") ? t("pricing.advisor") : featured ? t("pricing.try") : t("pricing.choose")}</button>
          <ul>{plan.features.map(feature => <li key={feature}><Check size={15} />{feature}</li>)}</ul>
        </article>;
      })}</div>
      <section className="buyers-free"><h2>{t("pricing.buyers.free")}</h2><p>{t("pricing.buyers.free.text")}</p></section>
    </main>
    <section className="pricing-comparison"><div className="institutional-container"><h2>{t("pricing.compare")}</h2><div className="comparison-scroll"><table><thead><tr>{[t("pricing.feature"), t("pricing.discovery"), t("pricing.professional"), t("pricing.enterprise")].map(item => <th key={item}>{item}</th>)}</tr></thead><tbody>{comparisons.map(([name, basic, pro, enterprise]) => <tr key={name}>{[name, basic, pro, enterprise].map((value, index) => <td key={`${name}-${index}`}>{value}</td>)}</tr>)}</tbody></table></div></div></section>
  </>;
}

function JoinBanner({ title, description, action, href, disabled = false, secondary, secondaryHref }: { title: string; description: string; action: string; href?: string; disabled?: boolean; secondary?: string; secondaryHref?: string }) {
  const isDisabled = disabled || !href;
  return <section className="institutional-join"><div className="institutional-container"><div><h2>{title}</h2><p>{description}</p></div><div>{isDisabled ? <button className="button button--primary" type="button" disabled title="Cette destination n’est pas incluse dans ce lot.">{action}</button> : <Link className="button button--primary" href={href}>{action}</Link>}{secondary && secondaryHref && <Link className="button button--on-dark" href={secondaryHref}>{secondary}</Link>}</div></div></section>;
}

export function InstitutionalPage({ id }: { id: PageId }) {
  const body = {
    vision: <Vision />,
    fonctionnement: <Functioning />,
    solutions: <Solutions />,
    ecosysteme: <Ecosystem />,
    partenariats: <Partnership />,
    contact: <Contact />,
    faq: <FAQ />,
    conditions: <LegalDocument id="conditions" />,
    confidentialite: <LegalDocument id="confidentialite" />,
    gouvernance: <Governance />,
    carrieres: <Careers />,
    tarifs: <Pricing />,
    mentions: <LegalDocument id="mentions" />,
  } satisfies Record<PageId, React.ReactNode>;
  return <div className="institutional-page"><InstitutionalHeader current={id} /><PageIntro id={id} />{body[id]}<InstitutionalFooter /></div>;
}
