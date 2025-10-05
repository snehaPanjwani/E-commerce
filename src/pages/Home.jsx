import products from "../data/products";
import ProductCard from "../components/ProductCard";
import Category from "../components/Category";

function Home() {
  return (
    <main className="min-h-screen bg-pink-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-pink-600 mb-8 text-center">
          👕 KidsEarth
        </h1>
        <div className="grid grid-cols-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 justify-center">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div><br />
        <Category/>
      </div>
    </main>
  );
}

export default Home;
