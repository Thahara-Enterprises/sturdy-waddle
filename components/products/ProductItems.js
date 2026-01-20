import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { Rating } from './Rating'

export default function ProductItems({ product }) {
    return (
        <div className="card bg-base-300 shadow-xl mb-4 max-w-sm rounded">
            <figure>
                <Link href={`/product/${product.slug}`}>
                    <Image
                        src={product.image}
                        alt={product.name}
                        width={400}
                        height={300}
                        className="object-cover w-full rounded-t-lg"
                    />
                </Link>
            </figure>
            <div className="card-body p-2">
                <Link href={`/product/${product.slug}`}>
                    <h2 className="card-title text-base font-medium">
                        {product.name}
                    </h2>
                </Link>
                <Rating value={product.rating} caption={`${product.numReviews}`} />
                <p className="text-sm text-gray-600">{product.category}</p>
                <div className="card-actions flex items-center justify-between mt-2">
                    <span className="text-2xl font-bold text-green-600">₹ {product.price}</span>
                </div>
            </div>
        </div>
    )
}
