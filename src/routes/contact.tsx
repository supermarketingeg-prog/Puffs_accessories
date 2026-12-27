import { createFileRoute } from "@tanstack/react-router";
import { Clock3, MapPin, Phone } from "lucide-react";
import { PublicShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { getStorefront } from "@/lib/api";
import { waLink } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  loader: () => getStorefront(),
  component: Contact,
});

function Contact() {
  const { settings } = Route.useLoaderData();
  return (
    <PublicShell settings={settings}>
      <div className="bg-[#fcf8f5] px-4 py-12 md:px-8 md:py-20"><div className="mx-auto max-w-7xl">
        <p className="wordmark text-[10px] text-primary">Visit Puffs</p>
        <h1 className="mt-3 font-display text-5xl tracking-[-.06em] md:text-7xl">تواصلي معانا</h1>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <InfoCard icon={Phone} title="موبايل / واتساب" body={settings.phone} href={`tel:${settings.phone}`} />
          <InfoCard icon={MapPin} title="العنوان" body={settings.address} />
          <InfoCard icon={Clock3} title="المواعيد" body={settings.hours} />
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={waLink(settings.whatsapp, "مرحباً Puffs، عايزة أطلب")} target="_blank" rel="noreferrer">
            <Button size="lg">واتساب</Button>
          </a>
          <a href={settings.instagram} target="_blank" rel="noreferrer">
            <Button size="lg" variant="outline">
              إنستجرام
            </Button>
          </a>
          <a href={settings.facebook} target="_blank" rel="noreferrer">
            <Button size="lg" variant="outline">
              فيسبوك
            </Button>
          </a>
        </div>
        <img
          src="/images/hero.jpg"
          alt=""
          className="mt-12 h-72 w-full object-cover md:h-[420px]"
        />
      </div></div>
    </PublicShell>
  );
}

function InfoCard({
  icon: Icon,
  title,
  body,
  href,
}: {
  icon: typeof Phone;
  title: string;
  body: string;
  href?: string;
}) {
  const inner = (
    <>
      <Icon className="size-5 text-primary" />
      <p className="mt-4 text-sm text-muted">{title}</p>
      <p className="mt-1 text-lg">{body}</p>
    </>
  );
  const cls = "border border-[#ead7df] bg-white p-6 transition hover:-translate-y-1 hover:shadow-[0_20px_45px_-28px_rgba(81,0,34,.35)]";
  return href ? (
    <a className={cls} href={href}>
      {inner}
    </a>
  ) : (
    <div className={cls}>{inner}</div>
  );
}
