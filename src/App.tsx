import { products } from "./data/products";
import { ProductGrid } from "./components/ProductGrid";

function App() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold">SummitGear Market</h1>
      
      <div className="mt-6">
        <ProductGrid
          products={products}
        />
      </div>
    </main>
  );
}

export default App;
