import { EmptyState } from "./EmptyState";
import type { Product } from "../types/product";
import { ProductCard } from "./ProductCard";

type ProductGridProps = {
    products: Product[];
}


export const ProductGrid = (props: ProductGridProps) => {
    return (
        <>
            {props.products.length === 0 && (
                <EmptyState
                message="No products found"
                />
            )}
            {props.products.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {props.products.map(product => <ProductCard key={product.id} product={product}/>)}
                </div>
            )}
            
        </>
    )
}