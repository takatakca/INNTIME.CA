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
  const copy = {
    fr: {
      heading: "Promos à emporter",
      notice: "Pour emporter seulement. Commandez par téléphone. Taxes en sus.",
      call: "Commander par téléphone",
      name: "nameFr",
      description: "descriptionFr",
      locale: "fr-CA",
    },
    en: {
      heading: "Takeout promos",
      notice: "Takeout only. Order by phone. Taxes extra.",
      call: "Order by phone",
      name: "nameEn",
      description: "descriptionEn",
      locale: "en-CA",
    },
    es: {
      heading: "Promociones para llevar",
      notice: "Solo para recoger. Pide por teléfono. Impuestos aparte.",
      call: "Pedir por teléfono",
      name: "nameEs",
      description: "descriptionEs",
      locale: "es-CA",
    },
  } as const;
  const text = copy[lang];
  const currency = new Intl.NumberFormat(text.locale, {
    style: "currency",
    currency: "CAD",
    currencyDisplay: "narrowSymbol",
  });
  return (
    <section
      className="mx-auto mt-4 max-w-[110rem] px-3 sm:px-6"
      aria-label={text.heading}
      data-testid="takeout-promos"
    >
      <h2 className="font-display text-xl uppercase leading-none sm:text-2xl">{text.heading}</h2>
      <p className="mt-1 text-xs text-muted-foreground">{text.notice}</p>
      <ul className="mt-2 grid gap-2 sm:grid-cols-3">
        {promos.map((p) => (
          <li key={p.id} className="border border-border p-3">
            <p className="font-display text-base uppercase leading-tight">{p[text.name]}</p>
            <p className="mt-1 text-xs text-muted-foreground">{p[text.description]}</p>
            <p className="mt-2 font-display text-lg leading-none text-flame">
              {currency.format(p.price)}
            </p>
          </li>
        ))}
      </ul>
      <a
        href={pppBusiness.phone.href}
        className="focus-ppp mt-2 inline-flex items-center gap-2 border border-border px-3 py-2 text-[0.65rem] font-bold uppercase tracking-widest"
      >
        <Phone className="h-3.5 w-3.5" />
        {text.call} · {pppBusiness.phone.display}
      </a>
    </section>
  );
}
