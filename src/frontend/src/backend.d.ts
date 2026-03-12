import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    name: string;
    description: string;
    isDeal: boolean;
    discountPercent: bigint;
    imageUrl: string;
    isFeatured: boolean;
    category: string;
    affiliateLink: string;
    price: number;
}
export interface backendInterface {
    addProduct(name: string, description: string, price: number, imageUrl: string, affiliateLink: string, category: string, isFeatured: boolean, isDeal: boolean, discountPercent: bigint): Promise<bigint>;
    getAllProducts(): Promise<Array<Product>>;
    getDealProducts(): Promise<Array<Product>>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    initialize(): Promise<void>;
}
