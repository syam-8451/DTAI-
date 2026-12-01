import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, Sprout, Pill, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/SiteHeader";
import { useI18n } from "@/lib/i18n";
import { DownloadAppDialog } from "@/components/DownloadAppDialog";
import hero from "@/assets/hero-scan.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Disease Detector — AI crop disease detection for farmers" },
      { name: "description", content: "Photograph a plant and get the crop, disease, cause and suitable pesticide in English, Hindi or Telugu." },
      { property: "og:title", content: "Disease Detector — AI crop disease detection" },
      { property: "og:description", content: "Snap a leaf, get the disease and treatment in your language." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { t } = useI18n();
  const features = [
    { icon: Sprout, title: t("f1"), desc: t("f1d") },
    { icon: Pill, title: t("f2"), desc: t("f2d") },
    { icon: Volume2, title: t("f3"), desc: t("f3d") },
  ];
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 pb-20">
        <section className="grid items-center gap-10 py-12 md:grid-cols-2 md:py-20">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">{t("heroTitle")}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{t("heroSub")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-14 rounded-full px-8 text-base shadow-soft">
              <Link to="/scan"><Camera className="!size-5" />{t("startScan")}</Link>
            </Button>
            <DownloadAppDialog />
            </div>
          </div>
          <img src={hero} alt="Farmer scanning a crop leaf with a phone" width={1280} height={960}
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
        </section>
        <section className="grid gap-4 sm:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-card p-6">
              <f.icon className="size-6 text-primary" />
              <h3 className="mt-4 font-display font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
