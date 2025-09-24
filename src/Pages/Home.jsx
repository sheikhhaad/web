// src/pages/Home.jsx
import { useEffect, useState } from "react";
import { supabase } from "../../supabse"; // spelling check: make sure file name is supabase.js
import Card from "../Component/Card";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      // Pehle localStorage check karo
      const cached = localStorage.getItem("products");
      if (cached) {
        setProducts(JSON.parse(cached));
        setLoading(false);
        return;
      }

      setLoading(true);
      let { data, error } = await supabase.from("addproduct").select("*");
      if (error) {
        console.error(error);
      } else {
        setProducts(data);
        localStorage.setItem("products", JSON.stringify(data)); // cache store
      }
      setLoading(false);
    };

    fetchProducts();
  }, []);

  const addToCart = (id) => {
    console.log("Added to cart:", id);
    // yahan tum cart state ya localStorage me add kar sakte ho
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-indigo-600 text-white text-center py-20">
        <h2 className="text-4xl font-bold mb-4">Welcome to MyShop</h2>
        <p className="text-lg">Find the best products at the best prices</p>
      </section>

      {/* Products */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        <h3 className="text-2xl font-semibold mb-6">Featured Products</h3>
        {loading && <p className="text-center text-gray-500">Loading...</p>}
        {!loading && products.length === 0 && (
          <p className="text-center text-gray-500">No products available.</p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card
              key={product.id}
              id={product.id}
              title={product.title}
              img={product.image}
              price={product.price}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;
