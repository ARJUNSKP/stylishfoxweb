'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { fetchProductById } from '@/utils/api';
import { Product } from '@/data/products';
import ProductDetailClient from '@/components/ProductDetailClient';
import TopBanner from '@/components/TopBanner';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingIcons from '@/components/FloatingIcons';

// Skeleton displayed while fetching dynamic product data on client
function ProductDetailSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
      <div className="h-4 w-32 bg-zinc-800 rounded mb-6" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 lg:sticky lg:top-24 self-start aspect-[3/4] bg-zinc-900 rounded-xl border border-zinc-800/80" />
        <div className="lg:col-span-5 space-y-5">
          <div className="h-8 w-3/4 bg-zinc-800 rounded" />
          <div className="h-6 w-1/3 bg-zinc-800 rounded" />
          <div className="h-10 w-1/2 bg-zinc-900 rounded" />
          <div className="h-24 w-full bg-zinc-900 rounded" />
          <div className="h-14 w-full bg-zinc-800 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFoundState, setNotFoundState] = useState(false);

  useEffect(() => {
    if (!id) return;

    let isMounted = true;
    setLoading(true);

    fetchProductById(id)
      .then((prod) => {
        if (!isMounted) return;
        if (!prod) {
          setNotFoundState(true);
          return;
        }
        setProduct(prod);
      })
      .catch((err) => {
        console.error('Error fetching product details:', err);
        if (isMounted) setNotFoundState(true);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <TopBanner />
      <Header />
      <main className="flex-1">
        {loading ? (
          <ProductDetailSkeleton />
        ) : notFoundState || !product ? (
          <div className="max-w-7xl mx-auto px-4 py-24 text-center">
            <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
            <p className="text-zinc-400 mb-8">
              The product you are looking for does not exist or has been removed.
            </p>
            <button
              onClick={() => router.push('/')}
              className="px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-zinc-200 transition-colors"
            >
              Back to Home
            </button>
          </div>
        ) : (
          <ProductDetailClient product={product} />
        )}
      </main>
      <Footer />
      <FloatingIcons />
    </div>
  );
}
