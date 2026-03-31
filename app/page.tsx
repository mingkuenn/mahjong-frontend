// import ProductCard from "@/components/ui/product-card";
// import { getProducts } from "@/server/products";

export default async function Home() {
  // const products = await getProducts();
  return (
    <main className="flex flex-col gap-6 max-w-6xl mx-9">
      <h1>Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"></div>
    </main>
  );
}
