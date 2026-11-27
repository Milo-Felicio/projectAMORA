import { createFileRoute } from "@tanstack/react-router";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { useState } from "react";
import { Page } from "@/components/amora/chrome";
import { dateKey, useAmora } from "@/lib/amora/store";

export const Route = createFileRoute("/diario")({ component: DiarioPage });

function dayLabel(key: string) {
  const [year, month, day] = key.split("-").map(Number);
  return format(new Date(year, (month ?? 1) - 1, day), "EEEE, d 'de' MMMM", { locale: ptBR });
}

function DiarioPage() {
  const { today, journal, setJournal, ready } = useAmora();
  const [day, setDay] = useState("");
  const selected = day || today;
  const [draft, setDraft] = useState<string | null>(null);
  const note = draft ?? (selected ? (journal[selected] ?? "") : "");
  const past = Object.keys(journal)
    .filter((key) => key !== today)
    .sort((a, b) => (a < b ? 1 : -1));

  return (
    <Page title="Diário" lede="Anote como tem sido o dia, longe do consultório. Só fica neste aparelho.">
      <form
        className="stack"
        onSubmit={(event) => {
          event.preventDefault();
          if (!selected) return;
          setJournal(selected, note);
          setDraft(null);
        }}
      >
        <label className="panel stack" htmlFor="diario-nota">
          <span className="text-sm font-extrabold">{selected ? dayLabel(selected) : "hoje"}</span>
          <textarea
            id="diario-nota"
            className="note"
            maxLength={1000}
            value={note}
            disabled={!ready || !selected}
            placeholder="O que ficou do dia, sem pressa."
            onChange={(event) => setDraft(event.target.value)}
          />
          <span className="text-sm font-bold text-muted">{note.length}/1000</span>
        </label>
        <button className="primary" type="submit" disabled={!ready || !selected || note.trim() === (journal[selected] ?? "")}>
          Guardar nota
        </button>

        {past.length > 0 ? (
          <section className="stack">
            <h2 className="text-sm font-extrabold text-muted">Dias anteriores</h2>
            {past.map((key) => (
              <button
                key={key}
                type="button"
                className="check-row"
                onClick={() => {
                  setDay(key);
                  setDraft(null);
                }}
              >
                <span className="min-w-0">
                  <span className="check-title">{dayLabel(key)}</span>
                  <span className="check-detail">{journal[key]}</span>
                </span>
              </button>
            ))}
            {day ? (
              <button
                type="button"
                className="ghost"
                onClick={() => {
                  setDay("");
                  setDraft(null);
                }}
              >
                voltar para hoje
              </button>
            ) : null}
          </section>
        ) : null}
      </form>
    </Page>
  );
}
