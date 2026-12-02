import { useState } from "react";
import { ArrowUpRight, Play, Presentation as PresentationIcon } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { RevealTitle } from "@/components/motion/RevealTitle";
import { useLanguage } from "@/contexts/LanguageContext";
import SectionBridge from "@/components/SectionBridge";

interface Presentation {
  id: string;
  title: string;
  eventKey: string;
  descKey: string;
  slides: number;
  embedUrl: string;
  viewUrl: string;
  caseUrl?: string;
}

const presentations: Presentation[] = [
  {
    id: "starsense",
    title: "StarSense — Pitch",
    eventKey: "presentations.starsense.event",
    descKey: "presentations.starsense.desc",
    slides: 15,
    embedUrl: "https://www.canva.com/design/DAHa7XtOzUo/gNHrBQy1ldw6IXt-mJvviw/view?embed",
    viewUrl: "https://www.canva.com/design/DAHa7XtOzUo/gNHrBQy1ldw6IXt-mJvviw/view",
    caseUrl: "/projetos/starsense",
  },
];

const PresentationCard = ({ p }: { p: Presentation }) => {
  const { t } = useLanguage();
  const [loaded, setLoaded] = useState(false);

  return (
    <article className="rounded-[8px] border border-border bg-white p-3 sm:p-4">
      <div className="relative aspect-video overflow-hidden rounded-[8px] bg-[#0B1530]">
        {loaded ? (
          <iframe
            src={p.embedUrl}
            title={`${t("presentations.alt")} ${p.title}`}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            allow="fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="group absolute inset-0 flex flex-col items-center justify-center gap-4 text-white"
            aria-label={`${t("presentations.play")}: ${p.title}`}
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary transition-transform duration-300 group-hover:scale-110">
              <Play className="h-7 w-7 translate-x-0.5 fill-white" aria-hidden="true" />
            </span>
            <span className="font-display text-2xl md:text-3xl">{p.title}</span>
            <span className="text-xs uppercase tracking-[0.3em] text-white/70">
              {p.slides} slides · {t("presentations.play")}
            </span>
          </button>
        )}
      </div>

      <div className="px-1 pt-4 pb-1">
        <p className="text-[0.65rem] font-medium uppercase tracking-[0.15em] sm:tracking-[0.4em] text-foreground mb-2">
          {t(p.eventKey)}
        </p>
        <h3 className="font-display text-2xl text-primary leading-tight mb-2">{p.title}</h3>
        <p className="text-sm md:text-base text-muted-foreground mb-4 max-w-2xl">{t(p.descKey)}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a
            href={p.viewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-extrabold text-foreground underline decoration-primary decoration-2 underline-offset-4"
          >
            {t("presentations.open")}
            <ArrowUpRight className="btn-arrow h-4 w-4 text-primary" aria-hidden="true" />
          </a>
          {p.caseUrl && (
            <a
              href={p.caseUrl}
              className="inline-flex items-center gap-1.5 text-sm font-extrabold text-foreground underline decoration-primary decoration-2 underline-offset-4"
            >
              {t("presentations.case")}
              <ArrowUpRight className="btn-arrow h-4 w-4 text-primary" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const PresentationsSection = () => {
  const { t } = useLanguage();

  return (
    <section id="apresentacoes" className="section-paper scroll-mt-24 py-16 md:py-20">
      <div className="container mx-auto px-6">
        <Reveal>
          <SectionBridge bridgeKey="presentations.bridge" />
          <h2 className="font-display text-4xl md:text-5xl text-primary mb-4 flex items-center gap-3">
            <PresentationIcon className="h-8 w-8 md:h-10 md:w-10 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <RevealTitle text={t("presentations.title")} />
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-xl mb-10">
            {t("presentations.subtitle")}
          </p>
        </Reveal>

        <div className="grid gap-6">
          {presentations.map((p) => (
            <Reveal key={p.id}>
              <PresentationCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PresentationsSection;
