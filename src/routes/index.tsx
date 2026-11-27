import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ChartColumn, ListChecks, Phone, SunMedium } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Wordmark } from "@/components/amora/chrome";
import { MOODS } from "@/lib/amora/data";
import { useAmora } from "@/lib/amora/store";

export const Route = createFileRoute("/")({ component: Home });

const BALLOONS: {
  to: "/atividades" | "/rotina" | "/diario" | "/estatisticas" | "/emergencia";
  title: string;
  hint: string;
  icon: LucideIcon;
  urgent?: boolean;
}[] = [
  {
    to: "/atividades",
    title: "Atividades",
    hint: "Coisas leves para hoje",
    icon: SunMedium,
  },
  {
    to: "/rotina",
    title: "Rotina",
    hint: "O ritmo do seu dia",
    icon: ListChecks,
  },
  {
    to: "/diario",
    title: "Diário",
    hint: "Notas longe do consultório",
    icon: BookOpen,
  },
  {
    to: "/estatisticas",
    title: "Estatísticas",
    hint: "Como os dias têm sido",
    icon: ChartColumn,
  },
  {
    to: "/emergencia",
    title: "Ligar para serviços de emergência",
    hint: "Números que atendem agora",
    icon: Phone,
    urgent: true,
  },
];

function Home() {
  const { mood, setMood } = useAmora();
  const current = MOODS.find((item) => item.value === mood) ?? null;
  const todayLabel = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <div className="shell">
      <Wordmark />
      <section className="mood-band">
        <div className="column px-4 py-6">
          <p className="text-center text-sm font-extrabold text-muted" suppressHydrationWarning>
            {todayLabel}
          </p>
          <h1 className="mt-2 text-center text-2xl font-extrabold leading-tight">Como está sendo seu dia?</h1>
          <div className="mood-row" role="radiogroup" aria-label="Como está sendo seu dia?">
            {MOODS.map((item) => {
              const selected = mood === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className="mood-btn"
                  onClick={() => setMood(item.value)}
                >
                  <span className="mood-face" aria-hidden="true">
                    {item.emoji}
                  </span>
                  {item.label}
                </button>
              );
            })}
          </div>
          <p className={`mt-4 min-h-6 text-center text-sm font-extrabold ${current ? "text-berry" : "text-muted"}`} aria-live="polite">
            {current ? `anotado para hoje: ${current.label}` : "escolha um rosto, do mais feliz ao mais difícil"}
          </p>
        </div>
      </section>
      <section className="orchard">
        <Orchard />
        <div className="column px-4 py-6">
        <div className="balloon-list">
          {BALLOONS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="balloon rise"
              >
                <span className={item.urgent ? "chip chip-solid" : "chip"}>
                  <Icon className="size-5" strokeWidth={2.3} />
                </span>
                <span className="min-w-0">
                  <span className="balloon-title">{item.title}</span>
                  <span className="balloon-hint">{item.hint}</span>
                </span>
              </Link>
            );
          })}
        </div>
        <p className="mt-4 text-center text-sm font-bold text-muted">Os registros ficam neste aparelho.</p>
      </div>
      </section>
    </div>
  );
}

function Orchard() {
  return (
    <div className="orchard-art" aria-hidden="true">
      <svg className="sprig sprig-a" viewBox="0 0 80 120" fill="none">
        <path d="M40 118C40 78 18 62 16 28" stroke="#7c2f56" strokeWidth="2" />
        <circle cx="16" cy="22" r="7" fill="#7c2f56" />
        <circle cx="28" cy="30" r="6" fill="#9a446c" />
        <circle cx="12" cy="36" r="5" fill="#5e2342" />
        <path d="M40 70c16-4 24-18 22-30" stroke="#2f6b45" strokeWidth="2" />
        <ellipse cx="62" cy="36" rx="10" ry="6" fill="#6ea57a" transform="rotate(-20 62 36)" />
      </svg>
      <svg className="sprig sprig-b" viewBox="0 0 90 90" fill="none">
        <circle cx="24" cy="28" r="8" fill="#7c2f56" opacity="0.85" />
        <circle cx="38" cy="22" r="6" fill="#b56b8c" />
        <circle cx="18" cy="42" r="5" fill="#5e2342" />
        <path d="M30 48c18 8 34 6 48-8" stroke="#2f6b45" strokeWidth="2" />
        <ellipse cx="70" cy="34" rx="12" ry="7" fill="#8fbf96" transform="rotate(18 70 34)" />
      </svg>
      <svg className="sprig sprig-c" viewBox="0 0 70 70" fill="none">
        <circle cx="22" cy="40" r="6" fill="#7c2f56" />
        <circle cx="34" cy="32" r="5" fill="#c489a4" />
        <path d="M8 58c14-16 28-18 46-8" stroke="#6ea57a" strokeWidth="2" />
        <ellipse cx="52" cy="42" rx="9" ry="5" fill="#d7ecda" transform="rotate(-12 52 42)" />
      </svg>
    </div>
  );
}
