import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { getStorefront } from "@/lib/api";

export const Route = createFileRoute("/about")({
  loader: () => getStorefront(),
  component: About,
});

function About() {
  const { settings } = Route.useLoaderData();
  return (
    <PublicShell settings={settings}>
      <div className="bg-[#fcf8f5] px-4 py-12 md:px-8 md:py-20"><div className="mx-auto max-w-7xl">
        <p className="wordmark text-[10px] text-primary">Our story</p>
        <h1 className="mt-3 font-display text-5xl tracking-[-.07em] md:text-8xl">عن بَفس</h1>
        <div className="mt-12 grid gap-10 md:grid-cols-2 md:items-center">
          <img
            src="/images/emblem.jpg"
            alt=""
            className="aspect-[4/5] w-full object-cover"
          />
          <div className="space-y-5 text-muted leading-relaxed">
            <p className="font-display text-3xl leading-snug text-fg md:text-4xl">{settings.about_ar}</p>
            <p>{settings.about_en}</p>
            <p>
              بنشتغل من {settings.address}. مواعيدنا {settings.hours}.
            </p>
            <p className="font-display text-2xl italic text-fg">{settings.tagline}</p>
            <Link to="/shop">
              <Button className="rounded-full px-7">تسوّقي المجموعة</Button>
            </Link>
          </div>
        </div>
      </div></div>
    </PublicShell>
  );
}
