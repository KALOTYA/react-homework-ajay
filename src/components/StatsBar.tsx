
import type { Product } from "../types/product"

type StatsBarProps = {
    products: Product[];
}

export const StatsBar = (props: StatsBarProps) => {
    const totalStock = props.products.reduce((sum, product) => sum + product.stock, 0);
    const totalValue = props.products.reduce((sum, product) => sum + product.price * product.stock, 0);
    const totalRating = props.products.reduce((sum, product) => sum + product.rating, 0);
    const averageRating = totalRating / props.products.length;
    const lowStockProducts = props.products.filter(product => product.stock <= 10).length
    return (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <h3 className="text-sm text-gray-500">Total Stock</h3>
                <p>{totalStock}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <h3 className="text-sm text-gray-500">Inventory Value</h3>
                <p>{totalValue.toFixed(2)}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <h3 className="text-sm text-gray-500">Average Rating</h3>
                <p>{averageRating.toFixed(1)}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                <h3 className="text-sm text-gray-500">Low Stock Items</h3>
                <p>{lowStockProducts}</p>
            </div>
        </div>
    )
}