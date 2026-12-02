import type { Metadata } from "next";
import CatalogueView from "@/components/catalogue/CatalogueView";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Catalogue — ${site.name}`,
  description:
    "Oxidised jewellery, jhuttis and quilted bags from Jaipur. Pick the products you like and ask us about them on WhatsApp.",
};

export default function CataloguePage() {
  return <CatalogueView />;
}
