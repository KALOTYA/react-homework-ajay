import type { Product } from "../types/product"
import { ProductGrid } from "./ProductGrid"


type ProductSectionProps = {
    title: string;
    products: Product[];
}


export const ProductSection = (props: ProductSectionProps) => {
    return (
        <section className="mb-8">
            <h2 className="text-2x1 font-bold mb-4">{props.title}</h2>
            <ProductGrid
                products={props.products}
            />
        </section>
    )
}