import { useEffect, useState } from "react";
import { Download, Monitor, Share, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useI18n } from "@/lib/i18n";

type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

// Set these when desktop/APK builds exist; buttons show "Coming soon" until then.
const DESKTOP_URL = "";
const APK_URL = "";

export function DownloadAppDialog() {
  const { t } = useI18n();
  const [evt, setEvt] = useState<BIPEvent | null>(null);
  const [ios, setIos] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const ua = navigator.userAgent;
    setIos(/iphone|ipad|ipod/i.test(ua) || (ua.includes("Mac") && navigator.maxTouchPoints > 1));
    setInstalled(window.matchMedia("(display-mode: standalone)").matches);
    const onPrompt = (e: Event) => { e.preventDefault(); setEvt(e as BIPEvent); };
    const onInstalled = () => { setInstalled(true); setEvt(null); };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => { window.removeEventListener("beforeinstallprompt", onPrompt); window.removeEventListener("appinstalled", onInstalled); };
  }, []);

  const install = async () => {
    if (!evt) return;
    await evt.prompt();
    const c = await evt.userChoice;
    if (c.outcome === "accepted") setInstalled(true);
    setEvt(null);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="lg" className="h-14 rounded-full px-8 text-base"><Download className="!size-5" />{t("downloadApp")}</Button>
      </DialogTrigger>
      <DialogContent className="rounded-3xl">
        <DialogHeader>
          <DialogTitle className="font-display">{t("installTitle")}</DialogTitle>
          <DialogDescription>{t("installSub")}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          {installed ? (
            <p className="rounded-2xl bg-secondary p-4 font-semibold text-primary">{t("installed")}</p>
          ) : evt ? (
            <Button onClick={install} size="lg" className="h-12 w-full rounded-full"><Download />{t("installNow")}</Button>
          ) : ios ? (
            <p className="flex gap-3 rounded-2xl bg-secondary p-4 text-sm"><Share className="size-5 shrink-0 text-primary" />{t("iosSteps")}</p>
          ) : (
            <p className="rounded-2xl bg-secondary p-4 text-sm">{t("otherSteps")}</p>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            {[{ url: DESKTOP_URL, icon: Monitor, label: t("desktopApp") }, { url: APK_URL, icon: Smartphone, label: t("androidApk") }].map((d) =>
              d.url ? (
                <Button key={d.label} asChild variant="outline" className="h-12 rounded-full"><a href={d.url} download><d.icon />{d.label}</a></Button>
              ) : (
                <Button key={d.label} variant="outline" disabled className="h-12 rounded-full"><d.icon />{d.label} · {t("comingSoon")}</Button>
              ),
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
