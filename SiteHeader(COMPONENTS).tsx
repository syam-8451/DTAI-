import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { Leaf, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { LANGS, useI18n } from "@/lib/i18n";
import { useSession } from "@/lib/session";

export function SiteHeader() {
  const { t, lang, setLang } = useI18n();
  const { session, isAdmin } = useSession();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const signOut = async () => {
    await qc.cancelQueries(); qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };
  const nav = "rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground";
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-4 py-3">
        <Link to="/" className="mr-auto flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid size-8 place-items-center rounded-xl bg-primary text-primary-foreground"><Leaf className="size-4" /></span>
          {t("appName")}
        </Link>
        {session && (
          <nav className="flex items-center">
            <Link to="/scan" className={nav} activeProps={{ className: "bg-secondary text-foreground" }}>{t("navScan")}</Link>
            <Link to="/history" className={nav} activeProps={{ className: "bg-secondary text-foreground" }}>{t("navHistory")}</Link>
            {isAdmin && <Link to="/admin" className={nav} activeProps={{ className: "bg-secondary text-foreground" }}>{t("navAdmin")}</Link>}
          </nav>
        )}
        <div className="flex rounded-full bg-secondary p-1" role="group" aria-label="Language">
          {LANGS.map((l) => (
            <button key={l.code} onClick={() => setLang(l.code)}
              className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${lang === l.code ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}>
              {l.label}
            </button>
          ))}
        </div>
        {session ? (
          <Button variant="ghost" size="icon" onClick={signOut} aria-label={t("signOut")} title={t("signOut")}><LogOut /></Button>
        ) : (
          <Button asChild size="sm" className="rounded-full"><Link to="/auth">{t("signIn")}</Link></Button>
        )}
      </div>
    </header>
  );
}
