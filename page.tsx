import { notFound } from "next/navigation";
import { ProductDetailHero } from "@/components/product-detail-hero";
import { ProductSpecs } from "@/components/product-specs";
import { RelatedProducts } from "@/components/related-products";
import { SiteHeader } from "@/components/site-header";
import { getProductBySlug } from "@/lib/search";

type ProductDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductDetailPage({
  params
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="pb-8">
      <SiteHeader />
      <ProductDetailHero product={product} />
      <ProductSpecs product={product} />
      <RelatedProducts product={product} />
    </main>
  );
}
