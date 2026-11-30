"use client";

import { Cloud as CloudIcon, ExternalLink, FileText, FolderOpen, HardDrive, Link2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { documents, type DocumentType } from "@/data/documents";
import { kindergarten } from "@/data/kindergarten";
import { assetPath } from "@/lib/assetPath";
import SectionTitle from "./ui/SectionTitle";
import Reveal from "./ui/Reveal";
import { ButtonLink } from "./ui/Button";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import { Sparkle, Star, Wave } from "./Decorations";

const typeStyle: Record<DocumentType, { Icon: typeof FileText; cls: string }> = {
  gdrive: { Icon: HardDrive, cls: "bg-mint text-white" },
  mailru: { Icon: CloudIcon, cls: "bg-brand text-white" },
  pdf: { Icon: FileText, cls: "bg-coral text-white" },
  link: { Icon: Link2, cls: "bg-sun text-ink" },
};

/** Декоративная папка с документами для пустого состояния. */
function FolderArt() {
  return (
    <svg viewBox="0 0 160 120" className="h-full w-full" aria-hidden="true">
      <path d="M14 26a10 10 0 0 1 10-10h34l12 12h66a10 10 0 0 1 10 10v62a10 10 0 0 1-10 10H24a10 10 0 0 1-10-10z" fill="#2450D8" />
      <rect x="34" y="12" width="74" height="70" rx="8" fill="#fff" transform="rotate(-6 71 47)" />
      <rect x="52" y="20" width="74" height="70" rx="8" fill="#FFFCF2" transform="rotate(5 89 55)" />
      <g transform="rotate(5 89 55)" stroke="#BFD6FF" strokeWidth="4" strokeLinecap="round">
        <line x1="64" y1="36" x2="108" y2="36" />
        <line x1="64" y1="48" x2="114" y2="48" />
        <line x1="64" y1="60" x2="98" y2="60" />
      </g>
      <path d="M8 50a10 10 0 0 1 10-10h124a10 10 0 0 1 10 11l-6 52a10 10 0 0 1-10 9H24a10 10 0 0 1-10-9z" fill="#3264F5" />
      <circle cx="80" cy="76" r="12" fill="#FFD54A" />
      <path d="M74 76l4 4 8-8" stroke="#243453" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Documents() {
  const { t, lang } = useLanguage();

  return (
    <section id="documents" aria-labelledby="documents-title" className="relative bg-sky">
      <Wave fill="#EAF5FF" className="absolute -top-[23px] left-0 sm:-top-[39px]" />
      <div className={`${documents.length ? "screen-section" : ""} relative mx-auto flex max-w-5xl flex-col justify-center px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-16`}>
        <Star className="absolute left-[6%] top-12 w-5 animate-twinkle" />
        <Sparkle className="absolute right-[8%] top-20 w-4 animate-twinkle" color="#FF786F" style={{ animationDelay: "-1s" }} />

        <Reveal>
          <SectionTitle
            id="documents-title"
            eyebrow={t.documents.eyebrow}
            title={t.documents.title}
            subtitle={t.documents.subtitle}
            align="center"
          />
        </Reveal>

        <Reveal delay={0.1} className="relative mx-auto mt-10 w-full">
          {/* «папка»: вкладка сверху + основное поле */}
          <div className="relative">
            <div className="absolute -top-7 left-6 flex h-10 items-center gap-2 rounded-t-[1.25rem] bg-white px-5 text-sm font-extrabold text-brand sm:left-10" aria-hidden="true">
              <FolderOpen size={18} strokeWidth={2.4} />
              iBópe-3
            </div>
            <div className="relative rounded-[0.75rem_2.25rem_2.25rem_2.25rem] bg-white p-5 shadow-[0_14px_0_-6px_rgba(50,100,245,0.15)] sm:p-8">
              {documents.length === 0 ? (
                <div className="flex flex-col items-center gap-6 py-2 text-center sm:flex-row sm:text-left">
                  <div className="w-36 shrink-0 sm:w-44">
                    <FolderArt />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xl font-black text-ink sm:text-2xl">{t.documents.empty}</p>
                    <p className="mt-2 text-base leading-relaxed text-ink-soft">{t.documents.emptyHint}</p>
                    <ButtonLink
                      href={kindergarten.whatsappHref}
                      external
                      variant="whatsapp"
                      size="md"
                      className="mt-5"
                      icon={<WhatsAppIcon size={20} />}
                    >
                      {t.contacts.whatsapp}
                    </ButtonLink>
                  </div>
                </div>
              ) : (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {documents.map((doc) => {
                    const { Icon, cls } = typeStyle[doc.type];
                    const href = doc.type === "pdf" ? assetPath(doc.url) : doc.url;
                    return (
                      <li key={doc.id}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex min-h-16 items-center gap-4 rounded-[1.5rem] bg-sky/60 p-3.5 pr-4 ring-2 ring-transparent transition-[translate,box-shadow,background-color] duration-300 hover:-translate-y-0.5 hover:bg-sky hover:ring-brand/20"
                        >
                          <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 ${cls}`}>
                            <Icon size={22} strokeWidth={2.3} aria-hidden="true" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-extrabold leading-snug text-ink">{doc.title[lang]}</span>
                            <span className="mt-0.5 block text-sm text-ink-soft">
                              {doc.description?.[lang] ?? t.documents.types[doc.type]}
                            </span>
                          </span>
                          <ExternalLink size={18} className="shrink-0 text-brand" aria-hidden="true" />
                          <span className="sr-only">({t.documents.newTab})</span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
