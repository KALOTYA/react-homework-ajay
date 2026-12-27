import type { Product } from "../types/product"

type ProductCardProps = {
    product: Product;
}

export const ProductCard = (props: ProductCardProps) => {
    return (
        <div className="relative border border-gray-200 rounded-xl p-4 w-64 bg-white shadow-sm hover:shadow-md space-y-2">
            <img src={props.product.thumbnail} alt={props.product.title} />
            {props.product.brand && <h3 className="text-gray-500">{props.product.brand}</h3>}
            <h3 className="font-bold">{props.product.title}</h3>
            <div className="flex justify-between items-center">
                <p className="font-semibold text-lg">${props.product.price.toFixed(2)}</p>
                <p className="text-yellow-500">{props.product.rating}</p>
            </div>
            {props.product.stock < 10 && (
                <span className="absolute top-2 left-2 bg-red-100 text-red-600">
                    Low Stock
                </span>
            )}
        </div>
    )
}