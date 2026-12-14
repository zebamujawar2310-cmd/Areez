"use client";

import { useState } from "react";
import { useStore } from "@/components/store-provider";
import Link from "next/link";
import { ArrowRight, Menu, Search, ShoppingBag, Sparkles, X, Trash2 } from "lucide-react";

export function SiteHeader() {
  const { count, cart, subtotal, removeFromCart } = useStore();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  return (
    <>
      <div className="announcement"><span>Complimentary shipping across India</span><span className="announcement-sep">✦</span><span>Extra ₹75 off on prepaid orders</span><a href="#shop">Discover the edit <ArrowRight size={12} /></a></div>
      <header className="site-header">
        <div className="nav-main">
          <button className="mobile-menu icon-button" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
          <Link href="/" className="wordmark" aria-label="Areez home"><span>AREEZ</span><small>JEWELS · EST. 2025</small></Link>
          <nav className={`main-nav ${menuOpen ? "is-open" : ""}`}>
            <a href="#shop" onClick={() => setMenuOpen(false)}>Shop all</a><a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a><a href="#shop" onClick={() => setMenuOpen(false)}>Mangalsutras</a><a href="#shop" onClick={() => setMenuOpen(false)}>Bangles</a><a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
          </nav>
          <div className="nav-actions"><button className="icon-button search-action" aria-label="Search" onClick={() => setSearchOpen(true)}><Search /></button><button className="icon-button bag-action" aria-label={`Shopping bag, ${count} items`} onClick={() => setCartOpen(true)}><ShoppingBag /><span className="bag-count">{count}</span></button></div>
        </div>
        <div className="nav-bottom"><span><Sparkles size={13} /> Thoughtfully made, forever yours</span><a href="#collections">Explore our collections <ArrowRight size={13} /></a><span>Made for every day, and every day worth celebrating</span></div>
      </header>
      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
      {cartOpen && <div className="cart-overlay"><button className="cart-scrim" aria-label="Close bag" onClick={() => setCartOpen(false)} /><aside className="cart-drawer" aria-label="Your shopping bag"><div className="cart-head"><div><span className="eyebrow">YOUR SELECTION</span><h2>Your bag <span>({count})</span></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close bag"><X /></button></div>{cart.length === 0 ? <div className="empty-bag"><ShoppingBag size={30} /><h3>A little room for something lovely.</h3><p>Your bag is waiting for its first keepsake.</p><button className="button-dark" onClick={() => setCartOpen(false)}>Explore jewellery <ArrowRight size={15} /></button></div> : <><div className="cart-lines">{cart.map(({ product, quantity }) => <div className="cart-line" key={product.id}><img src={product.image} alt="" /><div className="cart-line-copy"><span className="eyebrow">{product.category}</span><strong>{product.name}</strong><span>Qty {quantity} · ₹{(product.price * quantity).toLocaleString("en-IN")}</span></div><button className="remove-line" onClick={() => removeFromCart(product.id)} aria-label={`Remove ${product.name}`}><Trash2 size={15} /></button></div>)}</div><div className="cart-summary"><div><span>Subtotal</span><strong>₹{subtotal.toLocaleString("en-IN")}</strong></div><p>Shipping is on us. Prepaid orders get an extra ₹75 off.</p><Link className="button-dark" href="/checkout" onClick={() => setCartOpen(false)}>Continue to checkout <ArrowRight size={15} /></Link></div></>}</aside></div>}
    </>
  );
}

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const suggestions = ["mangalsutra", "everyday gold", "bangles", "gifts under ₹999"];
  return <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search Areez"><div className="search-panel"><div className="search-top"><span className="eyebrow">FIND YOUR SOMETHING SPECIAL</span><button className="icon-button" onClick={onClose} aria-label="Close search"><X /></button></div><div className="search-input-wrap"><Search /><input autoFocus placeholder="Search jewellery, occasions, gifts…" value={query} onChange={(event) => setQuery(event.target.value)} /><button onClick={onClose} aria-label="Go to search">↵</button></div><p className="eyebrow">{query ? "SEARCHING FOR" : "POPULAR SEARCHES"}</p><div className="search-suggestions">{suggestions.filter((item) => !query || item.includes(query.toLowerCase())).map((item) => <button key={item} onClick={() => { window.location.href = `/#shop`; }}>{item}<ArrowRight size={13} /></button>)}</div></div><button className="search-backdrop" aria-label="Close search" onClick={onClose} /></div>;
}
