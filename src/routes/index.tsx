import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Check, ChevronLeft, Heart, Sparkles, Truck } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { PublicShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { getStorefront } from "@/lib/api";

export const Route = createFileRoute("/")({ loader: () => getStorefront(), component: Home });

function Home() {
  const { settings, banners, categories, products } = Route.useLoaderData();
  const hero = banners[0];
  const featured = products.filter((product) => product.featured).slice(0, 4);
  const edits = featured.length ? featured : products.slice(0, 4);
  const newArrivals = [...products]
    .sort((a, b) => (b.created_at ?? "").localeCompare(a.created_at ?? ""))
    .slice(0, 4);
  const promo = banners[1];
  const categoryCards = categories.slice(0, 9);
  const bestSellers = [...products]
    .filter((product) => product.in_stock)
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || a.sort_order - b.sort_order)
    .slice(0, 4);
  const categoryVisuals: Record<string, string> = {
    earrings: "/images/cat-earrings.jpg", necklaces: "/images/cat-necklaces.jpg", bracelets: "/images/cat-bracelets.jpg", sets: "/images/cat-sets.jpg", rings: "/products/crystal-ring.jpg", hair: "/products/pearl-clip.jpg",
  };

  return <PublicShell settings={settings}>
    <section className="relative isolate overflow-hidden bg-[#32101f] text-white">
      <div className="mx-auto grid min-h-[calc(100svh-6rem)] max-w-[1440px] lg:grid-cols-[1.08fr_.92fr]">
        <div className="relative flex flex-col justify-end px-5 pb-12 pt-32 md:px-12 md:pb-16 lg:px-20">
          <p className="wordmark text-[10px] text-[#f8b6cf]">Puffs accessories · Suez, Egypt</p>
          <h1 className="mt-6 max-w-xl font-display text-[clamp(4rem,8vw,8.5rem)] font-semibold leading-[.82] tracking-[-.07em]">{hero?.title || "Puffs"}</h1>
          <p className="mt-7 max-w-sm text-base leading-8 text-[#f7d9e5] md:text-lg">{hero?.subtitle || settings.hero_subtitle}</p>
          <div className="mt-9 flex flex-wrap gap-3"><Link to="/shop"><Button size="lg" className="rounded-full bg-white px-7 text-[#3b1024] hover:bg-[#f8dce7]">تسوقي القطع الجديدة <ArrowLeft className="size-4"/></Button></Link><Link to="/about" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 text-sm font-semibold transition hover:bg-white/10">عن Puffs <ArrowUpRight className="size-4"/></Link></div>
          <div className="mt-12 grid max-w-lg grid-cols-3 border-t border-white/20 pt-5 text-[11px] text-[#f7d9e5] md:mt-16"><span>اختيار بعناية</span><span>تغليف هدية</span><span>شحن لكل مصر</span></div>
          <p className="pointer-events-none absolute -bottom-6 left-3 font-display text-[clamp(6rem,17vw,16rem)] font-semibold leading-none tracking-[-.1em] text-white/[.055]">PUFFS</p>
        </div>
        <div className="relative min-h-[48svh] overflow-hidden lg:min-h-0"><img src={hero?.image_url || settings.hero_image || "/images/hero.jpg"} alt="Puffs gold and pearl accessories" className="absolute inset-0 size-full object-cover"/><div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(50,16,31,.06),rgba(50,16,31,.56))]"/><div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-white/35 pt-4 text-xs text-white/90"><span>THE DETAILS EDIT</span><span>01 / 04</span></div></div>
      </div>
    </section>

    <section id="categories" className="bg-[#fcf8f5] px-4 py-18 md:px-8 md:py-28"><div className="mx-auto max-w-7xl"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="wordmark text-[10px] text-primary">Shop by category</p><h2 className="mt-3 font-display text-5xl tracking-[-.055em] text-[#361321] md:text-7xl">اختاري تفصيلتك</h2></div><Link to="/shop" className="group hidden items-center gap-2 text-sm font-bold text-[#5e263d] md:flex">شاهدي كل الأقسام <ChevronLeft className="size-4 transition group-hover:-translate-x-1"/></Link></div><div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">{categoryCards.map((category,index)=><Link key={category.id} to="/shop" search={{cat:category.slug}} className={`group relative min-h-[220px] overflow-hidden rounded-[2px] ${index===0?"md:col-span-2 md:min-h-[320px]":""}`}><img src={category.image_url || categoryVisuals[category.slug] || "/images/cat-sets.jpg"} alt={category.name_ar} className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105"/><div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_35%,rgba(25,4,13,.77))]"/><div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-5 text-white"><div><p className="text-[10px] tracking-[.2em] text-white/70">0{index+1}</p><h3 className="mt-1 font-display text-2xl md:text-3xl">{category.name_ar}</h3></div><span className="grid size-9 place-items-center rounded-full border border-white/60 transition group-hover:bg-white group-hover:text-[#4a152c]"><ArrowUpRight className="size-4"/></span></div></Link>)}</div><Link to="/shop" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#5e263d] md:hidden">شاهدي كل الأقسام <ChevronLeft className="size-4"/></Link></div></section>

    <section className="bg-[#17060e] px-4 py-20 text-white md:px-8 md:py-28"><div className="mx-auto max-w-7xl"><div className="grid items-end gap-5 md:grid-cols-[1fr_auto]"><div><p className="wordmark text-[10px] text-[#f5a7c6]">The Puffs edit</p><h2 className="mt-3 font-display text-5xl tracking-[-.055em] md:text-7xl">مختاراتنا لهذا الأسبوع</h2></div><p className="max-w-xs text-sm leading-7 text-white/65">قطع ناعمة، سهلة التنسيق، وتُختار لترافقك في كل مناسبة.</p></div><div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-x-6">{edits.map((product)=><div key={product.id} className="puffs-dark-card"><ProductCard product={product}/></div>)}</div><Link to="/shop" className="mt-12 inline-flex items-center gap-2 border-b border-white/60 pb-1 text-sm font-bold">تسوّقي المجموعة كاملة <ArrowLeft className="size-4"/></Link></div></section>

    <section id="new" className="bg-white px-4 py-20 md:px-8 md:py-28"><div className="mx-auto max-w-7xl"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="wordmark text-[10px] text-primary">Just in</p><h2 className="mt-3 font-display text-5xl tracking-[-.055em] text-[#361321] md:text-7xl">وصل حديثاً</h2></div><Link to="/shop" className="text-sm font-bold text-[#5e263d]">كل المنتجات ←</Link></div><div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-x-6">{newArrivals.map(product=><ProductCard key={product.id} product={product}/>)}</div></div></section>

    <section id="best-sellers" className="bg-[#fff0f5] px-4 py-20 md:px-8 md:py-28"><div className="mx-auto max-w-7xl"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="wordmark text-[10px] text-primary">Most loved</p><h2 className="mt-3 font-display text-5xl tracking-[-.055em] text-[#361321] md:text-7xl">الأكثر طلباً</h2></div><p className="max-w-xs text-sm leading-7 text-[#765766]">قطع اختارتها عميلات Puffs لتكون اللمسة الأخيرة في كل لوك.</p></div><div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-x-6">{bestSellers.map(product=><ProductCard key={product.id} product={product}/>)}</div></div></section>

    <section className="bg-[#f2e2e7] px-4 py-12 md:px-8 md:py-20"><div className="mx-auto grid max-w-7xl overflow-hidden bg-[#3a1025] text-white md:grid-cols-2"><div className="flex flex-col justify-center px-7 py-14 md:px-16"><p className="wordmark text-[10px] text-[#f7b4ce]">Seasonal edit</p><h2 className="mt-4 font-display text-5xl leading-[.9] tracking-[-.06em] md:text-7xl">{promo?.title || "هديتكِ جاهزة"}</h2><p className="mt-5 max-w-md text-sm leading-7 text-white/75">{promo?.subtitle || "اختاري قطعة مميزة، ودعي التفاصيل تتكلم عنك."}</p><a href={promo?.link_url || "/shop"} className="mt-8 inline-flex w-fit rounded-full bg-white px-6 py-3 text-sm font-bold text-[#3a1025]">اكتشفي العرض <ArrowLeft className="mr-2 inline size-4"/></a></div><div className="relative min-h-[310px]"><img src={promo?.image_url || "/images/cat-sets.jpg"} alt="Puffs seasonal accessories" className="absolute inset-0 size-full object-cover"/></div></div></section>

    <section className="bg-[#ead8cf] px-4 py-18 md:px-8 md:py-24"><div className="mx-auto grid max-w-7xl overflow-hidden bg-[#fdf9f6] md:grid-cols-[.9fr_1.1fr]"><div className="relative min-h-[430px]"><img src={settings.logo_url || "/images/about.jpg"} alt="Puffs Accessories" className="absolute inset-0 size-full object-cover"/><div className="absolute inset-0 bg-[#7b244c]/20"/><p className="absolute bottom-6 left-6 font-display text-5xl tracking-[-.08em] text-white">Puffs.</p></div><div className="flex flex-col justify-center px-7 py-14 md:px-16"><p className="wordmark text-[10px] text-primary">Made for the finishing touch</p><h2 className="mt-4 max-w-md font-display text-5xl leading-[.95] tracking-[-.06em] text-[#34111f] md:text-7xl">التفصيلة التي تجعل اللوك لكِ.</h2><p className="mt-7 max-w-xl text-sm leading-8 text-[#765766] md:text-base">{settings.about_ar}</p><div className="mt-9 flex flex-wrap gap-x-8 gap-y-4 text-sm font-bold text-[#4d1e34]"><span className="flex items-center gap-2"><Check className="size-4 text-primary"/>تغليف يليق بالهدية</span><span className="flex items-center gap-2"><Truck className="size-4 text-primary"/>شحن لجميع المحافظات</span></div><Link to="/about" className="mt-10 w-fit rounded-full bg-[#3b1024] px-7 py-3 text-sm font-bold text-white transition hover:bg-primary">اكتشفي قصتنا</Link></div></div></section>

    <section className="border-y border-border bg-white px-4 py-7"><div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-x-12 gap-y-3 text-center text-[11px] font-bold tracking-wide text-[#6e5260]"><span>توصيل لجميع محافظات مصر</span><span>طلب سريع وآمن عبر واتساب</span><span>تحديثات مستمرة للمنتجات</span></div></section>
    <section className="bg-[#fff9fb] px-4 py-20 md:px-8"><div className="mx-auto max-w-7xl"><div className="flex items-end justify-between"><div><p className="wordmark text-[10px] text-primary">Follow the edit</p><h2 className="mt-3 font-display text-4xl tracking-[-.05em] text-[#361321] md:text-6xl">من إنستجرام Puffs</h2></div><a href={settings.instagram} target="_blank" rel="noreferrer" className="text-sm font-bold text-[#5e263d]">@puffs_accessories ↗</a></div><div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">{["/images/cat-earrings.jpg","/images/cat-necklaces.jpg","/products/pearl-set.jpg","/products/gold-bangle.jpg"].map((src,index)=><a href={settings.instagram} key={src} target="_blank" rel="noreferrer" className="group relative block overflow-hidden"><img src={src} alt={`Puffs accessories ${index+1}`} loading="lazy" className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"/><span className="absolute inset-0 bg-[#6d1741]/0 transition group-hover:bg-[#6d1741]/20"/></a>)}</div></div></section>
  </PublicShell>;
}
