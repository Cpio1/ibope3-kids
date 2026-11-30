"use client";

import { CalendarOff, Clock, MapPin, MapPinned, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { get2gisLink, kindergarten } from "@/data/kindergarten";
import SectionTitle from "./ui/SectionTitle";
import Reveal from "./ui/Reveal";
import { ButtonLink } from "./ui/Button";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import { Balloon, Cloud, Flower, Sparkle, Star, Sun, Wave } from "./Decorations";
import { Bear, Boy, Girl } from "./Mascot";

export default function Contacts() {
  const { t } = useLanguage();
  const c = t.contacts;

  const rows = [
    { Icon: MapPin, label: c.addressLabel, value: t.address, cls: "bg-coral text-white" },
    {
      Icon: Phone,
      label: c.phoneLabel,
      value: (
        <a href={kindergarten.phoneHref} className="rounded-md underline decoration-brand/30 decoration-2 underline-offset-4 hover:text-brand hover:decoration-brand">
          {kindergarten.phoneDisplay}
        </a>
      ),
      cls: "bg-brand text-white",
    },
    { Icon: Clock, label: c.hoursLabel, value: c.hours, cls: "bg-sun text-ink" },
    { Icon: CalendarOff, label: c.weekendLabel, value: c.weekend, cls: "bg-mint text-white" },
  ];

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="relative bg-blush">
      <Wave fill="#FFF1EC" className="absolute -top-[23px] left-0 sm:-top-[39px]" />
      <div className="screen-section relative mx-auto flex max-w-7xl items-center px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-12">
        <Flower className="absolute left-[2%] top-16 hidden w-7 animate-sway md:block" color="#3264F5" />
        <Sparkle className="absolute right-[4%] top-12 w-4 animate-twinkle" color="#FF786F" />

        <div className="grid w-full items-stretch gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <Reveal className="flex flex-col justify-center">
            <SectionTitle id="contacts-title" eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} eyebrowColor="coral" />

            <p className="mt-6 text-lg font-black text-ink">{t.legalName}</p>
            <dl className="mt-3 grid gap-3 sm:grid-cols-2">
              {rows.map(({ Icon, label, value, cls }, i) => (
                <div
                  key={label}
                  className={`flex items-center gap-3 bg-white p-3.5 ${
                    ["rounded-[1.4rem_1.4rem_1.4rem_0.5rem]", "rounded-[1.4rem_0.5rem_1.4rem_1.4rem]", "rounded-[0.5rem_1.4rem_1.4rem_1.4rem]", "rounded-[1.4rem_1.4rem_0.5rem_1.4rem]"][i]
                  }`}
                >
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${cls}`}>
                    <Icon size={21} strokeWidth={2.3} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs font-extrabold uppercase tracking-wide text-ink-soft">{label}</dt>
                    <dd className="mt-0.5 font-extrabold leading-snug text-ink">{value}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <p className="mt-3 inline-flex items-center gap-2 self-start rounded-full bg-white/70 px-3.5 py-1.5 text-sm font-bold text-ink-soft">
              <Star className="w-3.5" />
              {c.schedule}
            </p>

            <div className="mt-6 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">
              <ButtonLink href={kindergarten.phoneHref} variant="primary" icon={<Phone size={20} aria-hidden="true" />}>
                {c.call}
              </ButtonLink>
              <ButtonLink href={kindergarten.whatsappHref} external variant="whatsapp" icon={<WhatsAppIcon size={20} />}>
                {c.whatsapp}
              </ButtonLink>
              <ButtonLink href={get2gisLink()} external variant="outline" icon={<MapPinned size={20} aria-hidden="true" />}>
                {c.map}
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="relative min-h-[18rem]">
            {kindergarten.map2gisEmbedUrl ? (
              <iframe
                src={kindergarten.map2gisEmbedUrl}
                title={c.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[20rem] w-full rounded-[2.5rem] border-0 bg-white"
              />
            ) : (
              <div className="relative flex h-full min-h-[18rem] flex-col items-center justify-end overflow-hidden rounded-[3rem_3rem_3rem_1rem] bg-brand px-6 pb-8 pt-16 text-center text-white">
                <Sun className="motion-desktop absolute right-6 top-5 w-14 animate-float" />
                <Cloud className="motion-desktop absolute left-5 top-8 w-24 animate-drift" />
                <Cloud className="motion-desktop absolute right-[30%] top-20 w-16 animate-drift opacity-80" style={{ animationDelay: "-10s" }} />
                <Balloon className="motion-desktop absolute left-[20%] top-[38%] w-6 animate-float" color="#FF786F" />
                <Balloon className="motion-desktop absolute right-[16%] top-[42%] w-5 animate-float" color="#FFD54A" style={{ animationDelay: "-2s" }} />
                <div className="relative flex items-end gap-1" aria-hidden="true">
                  <Girl className="w-20 animate-bob sm:w-24" animated={false} />
                  <Bear className="mb-1 w-14 sm:w-16" />
                  <Boy className="w-20 animate-bob sm:w-24" animated={false} style={{ animationDelay: "-1.5s" }} />
                </div>
                <p className="relative mt-4 text-xl font-black sm:text-2xl">{t.address}</p>
                <p className="relative mt-2 max-w-xs text-sm font-semibold text-white/85">{c.mapNote}</p>
                <svg viewBox="0 0 400 40" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-8 w-full" aria-hidden="true">
                  <path d="M0 20c50-16 100-16 150 0s100 16 150 0 70-12 100-6v26H0z" fill="#2450D8" />
                </svg>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
