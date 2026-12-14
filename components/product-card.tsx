"use client";

import { useState } from "react";
import { ArrowUpRight, Heart, Plus, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/lib/products";
import { useStore } from "@/components/store-provider";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { addToCart } = useStore();
  const [saved, setSaved] = useState(false);
  return <motion.article className="product-card" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .5, delay: index % 3 * .07 }}>
    <div className="product-image-wrap"><img className="product-image" src={product.image} alt={product.name} loading="lazy" />{product.tag && <span className="product-tag">{product.tag}</span>}<button className={`wishlist-button ${saved ? "is-saved" : ""}`} onClick={() => setSaved(!saved)} aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}><Heart size={17} fill={saved ? "currentColor" : "none"} /></button><button className="quick-add" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to bag`}><Plus size={16} /><span>Quick add</span></button><div className="image-sheen" /></div>
    <div className="product-meta"><span className="product-category">{product.category}</span><span className="product-rating"><Star size={11} fill="currentColor" /> {product.rating} <i>({product.reviews})</i></span></div><h3>{product.name}</h3><div className="product-price"><strong>₹{product.price.toLocaleString("en-IN")}</strong><del>₹{product.compareAt.toLocaleString("en-IN")}</del><span>{Math.round((1 - product.price / product.compareAt) * 100)}% off</span></div><button className="card-details" onClick={() => addToCart(product)}>Add to bag <ArrowUpRight size={14} /></button>
  </motion.article>;
}
