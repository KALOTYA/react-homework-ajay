
import type { Product } from "../types/product";
import { ProductCard } from "./ProductCard";

type ProductGridProps = {
    products: Product[];
}


export const ProductGrid = (props: ProductGridProps) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {props.products.map(product => <ProductCard key={product.id} product={product}/>)}
        </div>
    )
}