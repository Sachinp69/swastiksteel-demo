"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "./components/FeaturedCard";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center text-center overflow-hidden">
        <Image
          src="/images/hero-bg.jpg"
          alt="Steel manufacturing background"
          fill
          className="object-cover opacity-70"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/50 to-black/80" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10 text-white"
        >
          <h1 className="text-5xl font-bold mb-4">
            Forging <span className="text-blue-400">Strength</span>, Delivering Quality
          </h1>
          <p className="text-lg mb-6 text-gray-200">
            Premium Steel Solutions for Every Industry
          </p>
          <Link
            href="/products"
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-lg text-white font-semibold transition"
          >
            Explore Products
          </Link>
        </motion.div>
      </section>

      {/* About / Overview */}
      <section className="py-20 px-6 md:px-20 text-center bg-gray-100">
        <h2 className="text-3xl font-semibold mb-6 text-gray-800">About Us</h2>
        <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed">
          We are a leading steel trading and manufacturing company providing
          high-quality materials across construction, automotive, and
          industrial sectors. With decades of experience, we deliver
          precision-engineered steel that meets the toughest standards.
        </p>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-6 md:px-20 bg-white">
        <h2 className="text-3xl font-semibold mb-12 text-center text-gray-800">
          Featured Products
        </h2>
        <ProductCard />
        <Link href="/products" className="mt-10 flex justify-center">
          <div className="px-6 py-3 bg-blue-500/90 text-white font-semibold text-lg rounded-xl shadow-md 
                          hover:bg-blue-600 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
            Go to Products Page
          </div>
        </Link>

      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-linear-to-r from-blue-600 to-blue-800 text-center text-white">
        <h2 className="text-3xl font-semibold mb-4">Need Custom Steel Solutions?</h2>
        <p className="mb-6 text-gray-200">
          Let’s talk about your project and find the perfect fit.
        </p>
        <Link
          href="/contact"
          className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
        >
          Contact Us
        </Link>
      </section>
    </main>
  );
}
