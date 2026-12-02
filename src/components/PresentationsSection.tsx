import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, Presentation as PresentationIcon } from "lucide-react";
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
  /** Canva embed (iframe) */
  embedUrl?: string;
  /** Self-hosted page images (slideshow) */
  images?: string[];
  viewUrl: string;
  viewKey: string;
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
    viewKey: "presentations.open",
    caseUrl: "/projetos/starsense",
  },
  {
    id: "curio-mulher",
    title: "Curió Mulher — Brandbook",
    eventKey: "presentations.curio.event",
    descKey: "presentations.curio.desc",
    slides: 29,
    images: Array.from({ length: 29 }, (_, i) => `/apresentacoes/curio-mulher/${String(i + 1).padStart(2, "0")}.webp`),
    viewUrl: "/brandbook/curio-mulher.pdf",
    viewKey: "presentations.open_pdf",
    caseUrl: "/projetos/curio-mulher-brandbook",
  },
];

const SlideViewer = ({ p }: { p: Presentation }) => {
  const { t } = useLanguage();
  const images = p.images ?? [];
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + images.length) % images.length);

  return (
    <div
      className="absolute inset-0"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${t("presentations.alt")} ${p.title}`}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <img
        src={images[i]}
        alt={`${p.title} — ${i + 1}/${images.length}`}
        className="h-full w-full object-contain"
        loading={i === 0 ? "lazy" : "eager"}
      />
      {images[i + 1] && <link rel="prefetch" href={images[i + 1]} />}
      <button
        type="button"
        onClick={() => go(-1)}
        className="absolute left-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-foreground shadow transition hover:bg-primary hover:text-white"
        aria-label={t("presentations.prev")}
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        className="absolute right-2 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-foreground shadow transition hover:bg-primary hover:text-white"
        aria-label={t("presentations.next")}
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
      <span className="absolute bottom-2 right-2 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white" aria-live="polite">
        {i + 1} / {images.length}
      </span>
    </div>
  );
};

const PresentationCard = ({ p }: { p: Presentation }) => {
  const { t } = useLanguage();
  const [loaded, setLoaded] = useState(false);

  return (
    <article className="rounded-[8px] border border-border bg-white p-3 sm:p-4">
      <div className={`relative aspect-video overflow-hidden rounded-[8px] ${p.images ? "bg-muted" : "bg-[#0B1530]"}`}>
        {p.images ? (
          <SlideViewer p={p} />
        ) : loaded ? (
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
            {t(p.viewKey)}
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

        <div className="grid gap-6 lg:grid-cols-2">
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
