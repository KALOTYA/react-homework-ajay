
import type { Product } from "../types/product";

export const groupByCategory = (
    products: Product[]
): Record<string, Product[]> => {

    return products.reduce<Record<string, Product[]>>((groups, product) => {

        const category = product.category;

        if (!groups[category]) {
            groups[category] = [];
        }

        groups[category].push(product);

        return groups;

    }, {});
}