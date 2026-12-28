import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { useState } from "react";
import { ProductCard } from "@/components/product-card";
import { PublicShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { getProductBySlug, getStorefront } from "@/lib/api";
import { useCart } from "@/lib/cart";
import { formatPrice, waLink } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/product/$slug")({
  loader: async ({ params }) => {
    const [store, product] = await Promise.all([
      getStorefront(),
      getProductBySlug({ data: { slug: params.slug } }),
    ]);
    return { store, product };
  },
  component: ProductPage,
});

function ProductPage() {
  const { store, product } = Route.useLoaderData();
  const add = useCart((s) => s.add);
  const { settings, products } = store;
  const [qty, setQty] = useState(1);
  if (!product) {
    return (
      <PublicShell settings={settings}>
        <div className="mx-auto max-w-xl px-4 py-24 text-center">
          <h1 className="font-display text-4xl">القطعة مش موجودة</h1>
          <Link to="/shop" className="mt-6 inline-block text-sm underline">
            رجوع للمتجر
          </Link>
        </div>
      </PublicShell>
    );
  }
  const related = products.filter((p) => p.id !== product.id && p.category_id === product.category_id).slice(0, 4);
  const msg = `مرحباً، عايزة أطلب: ${product.name_ar} — ${product.price} ج.م`;

  return (
    <PublicShell settings={settings}>
      <div className="bg-[#fcf8f5]"><div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-2 md:px-8 md:py-20">
        <div className="relative overflow-hidden bg-surface">
          <img src={product.image_url} alt={product.name_ar} className="aspect-square w-full object-cover" />
          {product.compare_at && product.compare_at > product.price ? <span className="absolute right-4 top-4 bg-[#3d1026] px-3 py-1.5 text-xs font-bold text-white">عرض خاص</span> : null}
        </div>
        <div className="flex flex-col justify-center">
          <p className="wordmark text-[10px] text-primary">Puffs select</p>
          <h1 className="mt-3 font-display text-5xl tracking-[-.06em] md:text-7xl">{product.name_ar}</h1>
          {product.name_en ? <p className="mt-1 text-muted">{product.name_en}</p> : null}
          <div className="mt-6 flex items-baseline gap-3 tabular-nums">
            <span className="text-2xl text-primary">{formatPrice(product.price)}</span>
            {product.compare_at && product.compare_at > product.price ? (
              <span className="text-muted line-through">{formatPrice(product.compare_at)}</span>
            ) : null}
          </div>
          <p className="mt-6 max-w-md leading-relaxed text-muted">{product.description_ar}</p>
          <div className="mt-7 flex items-center gap-4"><span className="text-sm font-bold">الكمية</span><div className="flex items-center border border-[#e5cfd9] bg-white"><button type="button" className="grid size-10 place-items-center" onClick={() => setQty((value) => Math.max(1, value - 1))} aria-label="تقليل الكمية"><Minus className="size-4" /></button><span className="grid size-10 place-items-center tabular-nums">{qty}</span><button type="button" className="grid size-10 place-items-center" onClick={() => setQty((value) => Math.min(10, value + 1))} aria-label="زيادة الكمية"><Plus className="size-4" /></button></div></div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button className="rounded-full"
              size="lg"
              disabled={!product.in_stock}
              onClick={() => {
                add(product, qty);
                toast.success(`اتضاف ${qty > 1 ? `${qty} قطع` : "للسلة"}`);
              }}
            >
              أضيفي للسلة
            </Button>
            <a href={waLink(settings.whatsapp, msg)} target="_blank" rel="noreferrer">
              <Button size="lg" variant="outline" className="w-full rounded-full">
                اطلبي واتساب
              </Button>
            </a>
          </div>
          <div className="mt-8 grid max-w-md grid-cols-2 gap-3 border-t border-[#eadde3] pt-5 text-xs text-[#715666]"><span className="flex items-center gap-2"><Truck className="size-4 text-primary" />شحن لكل مصر</span><span className="flex items-center gap-2"><ShieldCheck className="size-4 text-primary" />تأكيد عبر واتساب</span></div>
        </div>
      </div></div>
      {related.length ? (
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <p className="wordmark text-[10px] text-primary">You may also like</p><h2 className="mb-8 mt-2 font-display text-4xl tracking-[-.05em]">قطع مشابهة</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-x-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      ) : null}
    </PublicShell>
  );
}
