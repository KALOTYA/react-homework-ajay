import { products } from "./data/products";
import { ProductGrid } from "./components/ProductGrid.tsx";
import { Navbar } from "./components/NavBar.tsx";
import { Footer } from "./components/Footer.tsx";

function App() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <Navbar/>
      <div className="mt-6">
        <ProductGrid
          products={products}
        />
      </div>
      <Footer
        companyName="SummitGear Market"/>
    </main>
  );
}

export default App;
