import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, ShieldCheck, Volume2, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LANGS, useI18n, type Lang } from "@/lib/i18n";
import type { CropResult } from "@/lib/crop.functions";

export function ResultCard({ r, lang }: { r: CropResult; lang: Lang }) {
  const { t } = useI18n();
  const [speaking, setSpeaking] = useState(false);
  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  if (!r.is_plant) return <div className="rounded-2xl border border-warning/40 bg-warning/10 p-5 text-sm">{t("notPlant")}</div>;

  const speak = () => {
    const s = window.speechSynthesis;
    if (speaking) { s.cancel(); setSpeaking(false); return; }
    const text = [
      `${t("crop")}: ${r.crop}.`, r.healthy ? t("healthy") : `${t("disease")}: ${r.disease}.`,
      `${t("cause")}: ${r.cause}`, !r.healthy && `${t("pesticide")}: ${r.pesticide}. ${t("dosage")}: ${r.dosage}`,
      `${t("organic")}: ${r.organic_remedies.join(". ")}`, `${t("prevention")}: ${r.prevention.join(". ")}`,
    ].filter(Boolean).join(" ");
    const u = new SpeechSynthesisUtterance(text);
    const code = LANGS.find((l) => l.code === lang)!.speech;
    u.lang = code;
    const v = s.getVoices().find((v) => v.lang === code) ?? s.getVoices().find((v) => v.lang.startsWith(lang));
    if (v) u.voice = v;
    u.rate = 0.95; u.onend = () => setSpeaking(false);
    s.cancel(); s.speak(u); setSpeaking(true);
  };

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="rounded-2xl bg-secondary/60 p-4">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{title}</h3>
      <div className="mt-1.5 leading-relaxed">{children}</div>
    </div>
  );

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm text-muted-foreground">{t("crop")}: <span className="font-semibold text-foreground">{r.crop}</span></p>
            <h2 className="mt-1 flex items-center gap-2 font-display text-2xl font-bold">
              {r.healthy ? <CheckCircle2 className="size-6 text-primary" /> : <AlertTriangle className="size-6 text-destructive" />}
              {r.healthy ? t("healthy") : r.disease}
            </h2>
            {!r.healthy && r.scientific_name && <p className="text-sm italic text-muted-foreground">{r.scientific_name}</p>}
          </div>
          <Button variant={speaking ? "secondary" : "default"} onClick={speak} className="rounded-full">
            {speaking ? <Square /> : <Volume2 />}{speaking ? t("stop") : t("readAloud")}
          </Button>
        </div>
        <div className="mt-4">
          <div className="flex justify-between text-xs text-muted-foreground"><span>{t("confidence")}</span><span>{Math.round(r.confidence)}%</span></div>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(100, r.confidence)}%` }} /></div>
          {r.confidence < 70 && <p className="mt-3 flex gap-2 rounded-xl bg-warning/10 p-3 text-sm"><AlertTriangle className="size-4 shrink-0 text-warning" />{t("lowConf")}</p>}
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Section title={t("cause")}>{r.cause}</Section>
        <Section title={t("symptoms")}>{r.symptoms}</Section>
        {!r.healthy && <Section title={t("pesticide")}><span className="font-semibold">{r.pesticide}</span></Section>}
        {!r.healthy && <Section title={t("dosage")}>{r.dosage}</Section>}
        <Section title={t("organic")}><ul className="list-disc space-y-1 pl-5">{r.organic_remedies.map((x) => <li key={x}>{x}</li>)}</ul></Section>
        <Section title={t("prevention")}><ul className="list-disc space-y-1 pl-5">{r.prevention.map((x) => <li key={x}>{x}</li>)}</ul></Section>
      </div>
      {!r.healthy && <p className="flex gap-2 text-sm text-muted-foreground"><ShieldCheck className="size-4 shrink-0 text-primary" />{t("safety")}</p>}
    </div>
  );
}
