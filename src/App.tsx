import { products } from "./data/products";
import { Navbar } from "./components/NavBar.tsx";
import { Footer } from "./components/Footer.tsx";
import { ProductSection } from "./components/ProductSection";
import { StatsBar } from "./components/StatsBar.tsx";

function App() {
  const deals = products.filter(product => product.price < 20);
  const topRated = products.filter(product => product.rating >= 4.5 && product.stock > 0)
  const furniture = products.filter(product => product.category === "furniture")
  const luxury = products.filter(product => product.price > 5000)
  
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <Navbar/>
      <div>
        <StatsBar
        products={products}
        />
      </div>
      <div className="mt-6">
        <ProductSection
        title="Deals under $20"
        products={deals}
        />
        <ProductSection
        title="Top Rated"
        products={topRated}
        />
        <ProductSection
        title="Furniture"
        products={furniture}
        />
        <ProductSection
        title="Luxury (over $5000)"
        products={luxury}
        />
      </div>
      <Footer
        companyName="SummitGear Market"/>
    </main>
  );
}

export default App;
