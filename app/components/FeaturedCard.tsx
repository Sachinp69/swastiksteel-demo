"use client"
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'  

const FeaturedCard = () => {
  return (
    <>
    <div>product-card</div>
    <div className="grid gap-8 md:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <motion.div
              key={item}
              whileHover={{ scale: 1.05 }}
              className="p-6 rounded-2xl shadow-md bg-gray-50 hover:shadow-xl transition"
            >
              <Image
                src={`/images/prod${item}.jpg`}
                alt={`Product ${item}`}
                width={400}
                height={250}
                className="rounded-lg mb-4 object-cover"
              />
              <h3 className="text-xl text-slate-700 font-semibold mb-2">Steel Product {item}</h3>
              <p className="text-gray-600 text-sm mb-4">
                Durable, corrosion-resistant, and ready for industrial-grade
                applications.
              </p>
              <Link
                href="/products"
                className="text-blue-600 hover:underline font-medium"
              >
                View Details →
              </Link>
            </motion.div>
          ))}
    </div></>
  )
}

export default FeaturedCard;