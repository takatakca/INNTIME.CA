import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import type { FileRouteTypes } from "@/routeTree.gen";
import { restaurantLocations } from "@/config/locations";
import { currentOrigin } from "@/lib/brand/current";

const publicPages = [
  "/",
  "/menu",
  "/order",
  "/offers",
  "/gift-cards",
  "/track",
  "/phone-order",
  "/locations",
  "/about",
  "/help",
  "/support",
  "/faq",
  "/contact",
] as const satisfies ReadonlyArray<FileRouteTypes["to"]>;

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const origin = currentOrigin();
        const paths = [
          ...publicPages,
          ...restaurantLocations.map((loc) => `/locations/${loc.slug}`),
        ];
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...paths.map((path) => `  <url><loc>${origin}${path}</loc></url>`),
          "</urlset>",
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
