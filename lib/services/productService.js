import data from "../data"
// Simulate async fetch from local JSON
const getLatest = async () => {
    // Sort products by name or any other property
    const sorted = [...data.products].sort((a, b) =>
        a.name.localeCompare(b.name)
    )
    return sorted.slice(0, 8) // latest 8
}

const getFeatured = async () => {
    return data.products.filter((p) => p.isFeatured)
}

const getBySlug = async (slug) => {
    return data.products.find((p) => p.slug === slug)
}

const getCategories = async () => {
    const categories = [...new Set(data.products.map((p) => p.category))]
    return categories
}

const getByCategory = async (category) => {
    return data.products.filter((p) => p.category === category)
}

const productService = {
    getLatest,
    getFeatured,
    getBySlug,
    getCategories,
    getByCategory,
}

export default productService
