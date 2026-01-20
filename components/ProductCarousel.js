import Slider from 'react-slick'
import Image from 'next/image'
import Link from 'next/link'

const ProductCarousel = ({ featuredProducts }) => {
    const settings = {
        speed: 500,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: true,
        dots: false,
        infinite: true,
        pauseOnHover: true,
    }

    return (
        <Slider {...settings} className="slider-container">
            {featuredProducts.map((product) => (
                <div key={product.slug} className="w-full carousel mt-4">
                    <Link href={`/product/${product.slug}`}>
                        <Image
                            src={product.banner}
                            alt={product.name}
                            width={1700}
                            height={500}
                            priority
                            className="object-cover w-full h-[400px] rounded-lg"
                        />
                    </Link>
                </div>
            ))}
        </Slider>
    )
}

export default ProductCarousel
