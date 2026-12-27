import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";

export function ProductCard({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  return <article className="group relative flex flex-col"><Link to="/product/$slug" params={{ slug: product.slug }} className="relative block overflow-hidden bg-[#f4ece8]"><img src={product.image_url} alt={product.name_ar} className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.045]"/>{product.compare_at && product.compare_at>product.price?<span className="absolute right-3 top-3 bg-[#3d1026] px-2.5 py-1 text-[10px] font-bold text-white">وفر {formatPrice(product.compare_at-product.price)}</span>:null}{!product.in_stock?<span className="absolute left-3 top-3 bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#5f4050]">نفدت الكمية</span>:null}</Link><div className="flex flex-1 items-start justify-between gap-2 pt-4"><Link to="/product/$slug" params={{ slug: product.slug }} className="min-w-0"><p className="text-[10px] font-bold tracking-[.14em] text-primary/75">PUFFS SELECT</p><h3 className="mt-1 truncate text-[15px] font-bold">{product.name_ar}</h3><div className="mt-1 flex items-center gap-2"><span className="font-display text-lg font-semibold text-primary">{formatPrice(product.price)}</span>{product.compare_at&&product.compare_at>product.price?<span className="text-xs text-muted line-through">{formatPrice(product.compare_at)}</span>:null}</div></Link><button type="button" disabled={!product.in_stock} onClick={()=>{add(product);toast.success("اتضافت للسلة")}} className="grid size-10 shrink-0 place-items-center rounded-full border border-[#d9c0cb] text-[#52132d] transition hover:border-[#52132d] hover:bg-[#52132d] hover:text-white disabled:opacity-40" aria-label={`أضيفي ${product.name_ar} للسلة`}><Plus className="size-4"/></button></div></article>;
}
