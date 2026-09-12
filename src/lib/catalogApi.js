const API_BASE = (import.meta.env.VITE_API_BASE_URL || "https://tkea237-backend.onrender.com").replace(/\/$/, "");

export const imageUrl = (value) => {
    if (!value) return "/product_placeholder.jpg";
    return value.startsWith("http://") || value.startsWith("https://") || value.startsWith("/")
        ? value
        : `/${value}`;
};

export const normalizeProduct = (product) => ({
    ...product,
    product_id: product.id,
    product_title: product.title,
    product_image: imageUrl(product.mainImage),
    category: product.category?.name || product.categoryName || "Uncategorized",
    brand: product.manufacturer,
});

async function getJson(path) {
    const response = await fetch(`${API_BASE}${path}`);
    if (!response.ok) throw new Error(`Catalog request failed (${response.status})`);
    return response.json();
}

export async function getProducts() {
    const products = await getJson("/api/products?mode=admin");
    return Array.isArray(products) ? products.map(normalizeProduct) : [];
}

export async function getProduct(id) {
    return normalizeProduct(await getJson(`/api/products/${encodeURIComponent(id)}`));
}

export async function getProductImages(id) {
    const images = await getJson(`/api/images/${encodeURIComponent(id)}`);
    return Array.isArray(images) ? images.sort((a, b) => a.sortOrder - b.sortOrder).map((image) => imageUrl(image.image)) : [];
}

export { API_BASE };