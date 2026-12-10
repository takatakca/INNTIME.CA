import { Phone } from "lucide-react";
import { pppBusiness } from "@/config/business";
import { takeoutPromosFor } from "@/data/takeout-promos";
import type { Lang, OrderMode } from "@/data/menu";

/**
 * Takeout promotions: shown in pickup mode only, to order by phone. There is deliberately no add-to-cart
 * button, no link to the cart and no item id a checkout could accept.
 */
export function TakeoutPromos({ mode, lang }: { mode: OrderMode; lang: Lang }) {
  const promos = takeoutPromosFor(mode);
  if (promos.length === 0) return null;
  const fr = lang === "fr";
  return (
    <section
      className="mx-auto mt-4 max-w-[110rem] px-3 sm:px-6"
      aria-label={fr ? "Promotions à emporter" : "Takeout promotions"}
      data-testid="takeout-promos"
    >
      <h2 className="font-display text-xl uppercase leading-none sm:text-2xl">
        {fr ? "Promos à emporter" : "Takeout promos"}
      </h2>
      <p className="mt-1 text-xs text-muted-foreground">
        {fr
          ? "Pour emporter seulement, par téléphone. Prix de l'affiche, taxes en sus."
          : "Takeout only, by phone. Poster price, taxes extra."}
      </p>
      <ul className="mt-2 grid gap-2 sm:grid-cols-3">
        {promos.map((p) => (
          <li key={p.id} className="border border-border p-3">
            <p className="font-display text-base uppercase leading-tight">
              {fr ? p.nameFr : p.nameEn}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {fr ? p.descriptionFr : p.descriptionEn}
            </p>
            <p className="mt-2 font-display text-lg leading-none text-flame">
              ${p.price.toFixed(2)}
            </p>
          </li>
        ))}
      </ul>
      <a
        href={pppBusiness.phone.href}
        className="focus-ppp mt-2 inline-flex items-center gap-2 border border-border px-3 py-2 text-[0.65rem] font-bold uppercase tracking-widest"
      >
        <Phone className="h-3.5 w-3.5" />
        {fr ? "Commander par téléphone" : "Order by phone"} · {pppBusiness.phone.display}
      </a>
    </section>
  );
}
