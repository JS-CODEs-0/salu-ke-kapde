import { PRODUCTS } from "@/lib/mockData";
import ProductDetailClient from "./ProductDetailClient";

// Required for `output: 'export'` — pre-generates all product slugs at build time
export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

interface Props {
  params: { id: string };
}

export default function ProductDetailPage({ params }: Props) {
  return <ProductDetailClient id={params.id} />;
}
