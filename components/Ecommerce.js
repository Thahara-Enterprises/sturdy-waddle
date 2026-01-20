import ProductItems from '../components/products/ProductItems'
import productService from '../lib/services/productService'
import ProductCarousel from '../components/ProductCarousel'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

export const metadata = {
    title: process.env.NEXT_PUBLIC_APP_NAME || 'Cloud Kitchen',
    description:
        process.env.NEXT_PUBLIC_APP_DESC ||
        'Freshly cooked meals delivered to your doorstep in Chennai.',
}

export default async function Ecommerce() {
    const featuredProducts = await productService.getFeatured()
    const latestProducts = await productService.getLatest()

    return (
        <>
            {/* Carousel for featured dishes */}
            <ProductCarousel featuredProducts={featuredProducts} />

            <h2 className="text-2xl font-semibold p-2 mt-6">Freshly Cooked for You</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 p-2">
                {latestProducts.map((product) => (
                    <ProductItems key={product.slug} product={product} />
                ))}
            </div>
        </>
    )
}
