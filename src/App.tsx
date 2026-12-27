import { products } from "./data/products";
import { ProductCard } from "./components/ProductCard";

function App() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold">SummitGear Market</h1>
      
      <div className="mt-6">
        <ul>
          <li>
              <ProductCard
                product={products[0]}
              />
              
          </li>
        </ul>
      </div>
    </main>
  );
}

export default App;
