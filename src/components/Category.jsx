import Link from "next/link";

import ProductCard from "@/components/ProductCard";
import { catalogue, categoryList } from "@/Data/products";

export default function Category({ category }) {
  const items = catalogue.filter((p) => p.category === category.name);

  return (
    <main>

      <section className="bg-soft pb-16 pt-28 px-5 md:px-20">
        <div className="section-pad">
          <nav className="flex flex-wrap items-center gap-2 text-[13px] text-navy/60">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-brand">Products</Link>
            <span>/</span>
            <span className="font-semibold text-navy">{category.name}</span>
          </nav>
          <h1 className="mt-4 text-[34px] font-extrabold tracking-tight sm:text-[40px]">
            <span className="text-brand">{category.name}</span>
          </h1>
          <p className="mt-2 text-[15px] text-navy/70">{items.length} products</p>

      
<div className="mt-6">

  {/* DESKTOP - ORIGINAL DESIGN */}
  <div className="hidden flex-wrap gap-2 md:flex">
    <Link
      href="/products"
      className="rounded-full border border-[#dbe3f3] bg-white px-4 py-2 text-[13px] font-semibold text-navy hover:border-brand hover:text-brand"
    >
      All products
    </Link>

    {categoryList.map((c) => (
      <Link
        key={c.slug}
        href={`/${c.slug}`}
        className={`rounded-full border px-4 py-2 text-[13px] font-semibold transition ${
          c.slug === category.slug
            ? "border-brand bg-brand text-white"
            : "border-[#dbe3f3] bg-white text-navy hover:border-brand hover:text-brand"
        }`}
      >
        {c.name}
      </Link>
    ))}
  </div>

  {/* MOBILE - HORIZONTAL SLIDER */}
  <div className="relative md:hidden">
    <div
      className="flex gap-2 overflow-x-auto pb-2 scroll-smooth"
      style={{
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        WebkitOverflowScrolling: "touch",
      }}
    >
      <Link
        href="/products"
        className="shrink-0 rounded-full border border-[#dbe3f3] bg-white px-4 py-2 text-[13px] font-semibold text-navy"
      >
        All products
      </Link>

      {categoryList.map((c) => (
        <Link
          key={c.slug}
          href={`/${c.slug}`}
          className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[13px] font-semibold transition ${
            c.slug === category.slug
              ? "border-brand bg-brand text-white"
              : "border-[#dbe3f3] bg-white text-navy"
          }`}
        >
          {c.name}
        </Link>
      ))}
    </div>

    {/* Hide scrollbar
    <style jsx>{`
      div::-webkit-scrollbar {
        display: none;
      }
    `}</style> */}
  </div>

</div>


<div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>
   
    </main>
  );
}