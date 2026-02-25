import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { productService } from '@/services/productService';
import ProductDetail from '@/shared/components/main-components/product-detail/ProductDetail';

// Generate dynamic metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  try {
    const product = await productService.getById(id);

    return {
      title: product.product_name,
      description: product.description ?? '',
      openGraph: {
        title: `${product.product_name} | Pizza Store`,
        description: product.description ?? '',
        images: product.image
          ? [
              {
                url: product.image,
                width: 800,
                height: 800,
                alt: product.product_name,
              },
            ]
          : [],
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: `${product.product_name} | Pizza Store`,
        description: product.description ?? '',
        images: product.image ? [product.image] : [],
      },
    };
  } catch {
    return {
      title: 'Product Not Found | Pizza Store',
      description: 'The requested product could not be found.',
    };
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product = await productService.getById(id).catch(() => notFound());

  return <ProductDetail product={product} />;
}
