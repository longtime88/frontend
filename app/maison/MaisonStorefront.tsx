"use client";

import { useState, useCallback } from "react"

interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  category: string
  image: string
  badge?: "Sale" | "New"
  rating: number
  reviews: number
}

interface CartItem extends Product {
  quantity: number
}

const COPY = {
  newArrivals: "New Arrivals",
  collections: "Collections",
  sale: "Sale",
  account: "Account",
  wishlist: "Wishlist",
  searchPlaceholder: "Search for products…",
  added: "✓ Added",
  addToCart: "Add to Cart",
  cart: "Your Cart",
  emptyCart: "Your cart is empty",
  subtotal: "Subtotal",
  checkoutNote: "Shipping and taxes calculated at checkout",
  checkout: "Proceed to Checkout",
  continueShopping: "Continue Shopping",
  heroEyebrow: "New Collection — Autumn 2026",
  heroTitle: "Dressed for",
  heroTitleEmphasis: "the occasion.",
  heroDescription:
    "Refined pieces for every chapter. Thoughtfully made, made to last — explore the new autumn edit.",
  shopNow: "Shop Now",
  viewLookbook: "View Lookbook",
  heroImageAlt: "Autumn collection — clothing boutique interior",
  happyCustomers: "Happy Customers",
  products: "Products",
  free: "Free",
  returns: "Returns",
  browseBy: "Browse by",
  categories: "Categories",
  allCategories: "All categories →",
  items: "items",
  curatedForYou: "Curated for you",
  featuredProducts: "Featured Products",
  noProducts: "No products found.",
  limitedTime: "Limited Time",
  upToOff: "Up to 40% off",
  selectStyles: "select styles",
  saleDescription:
    "Season's end clearance. Premium pieces at exceptional value — while stocks last.",
  shopSale: "Shop the Sale",
  saleImageAlt: "Sale collection — fashion store interior",
  freeShipping: "Free Shipping",
  freeShippingSub: "On orders over €75",
  freeReturns: "Free Returns",
  freeReturnsSub: "30-day return policy",
  securePayment: "Secure Payment",
  securePaymentSub: "SSL encrypted checkout",
  expertSupport: "Expert Support",
  expertSupportSub: "Mon–Fri, 9am–6pm",
  newsletterEyebrow: "Stay in the know",
  newsletterTitle: "Join the Maison community",
  newsletterDescription:
    "Subscribe for early access to new collections, exclusive offers, and style inspiration.",
  emailPlaceholder: "your@email.com",
  subscribe: "Subscribe",
  noSpam: "No spam, unsubscribe anytime.",
  footerDescription:
    "Premium fashion for the discerning wardrobe. Crafted with care, worn with intention.",
  shop: "Shop",
  help: "Help",
  company: "Company",
  footerShopLinks: [
    "New Arrivals",
    "Outerwear",
    "Tops",
    "Bottoms",
    "Accessories",
  ],
  footerHelpLinks: [
    "Shipping & Returns",
    "Size Guide",
    "Track Order",
    "Contact Us",
    "FAQ",
  ],
  footerCompanyLinks: [
    "About",
    "Sustainability",
    "Careers",
    "Press",
    "Affiliates",
  ],
  copyright: "© 2026 Maison. All rights reserved.",
  all: "All",
} as const

const PRODUCTS: Product[] = []

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3 h-3 ${
            star <= Math.round(rating) ? "text-[#c8a97e]" : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function ProductCard({
  product,
  onAddToCart,
}: {
  product: Product
  onAddToCart: (p: Product) => void
}) {
  const [hovered, setHovered] = useState(false)
  const [added, setAdded] = useState(false)

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    onAddToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1400)
  }

  return (
    <div
      className="group cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden bg-[#ede9e4] aspect-[4/5] mb-3">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-700 ${
            hovered ? "scale-105" : "scale-100"
          }`}
        />
        {product.badge && (
          <span
            className={`absolute top-3 left-3 text-xs font-medium tracking-widest uppercase px-2.5 py-1 ${
              product.badge === "Sale"
                ? "bg-[#c8a97e] text-white"
                : "bg-[#0d0d0d] text-white"
            }`}
          >
            {product.badge}
          </span>
        )}
        <button
          onClick={handleAdd}
          className={`absolute bottom-0 left-0 right-0 py-3 text-sm font-medium tracking-wider uppercase transition-all duration-300 ${
            hovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
          } ${
            added
              ? "bg-[#c8a97e] text-white"
              : "bg-[#0d0d0d] text-white hover:bg-[#3a3a3a]"
          }`}
        >
          {added ? COPY.added : COPY.addToCart}
        </button>
      </div>
      <div>
        <p className="text-xs text-[#888888] tracking-widest uppercase mb-1">
          {product.category}
        </p>
        <h3 className="font-display text-base font-medium text-[#0d0d0d] mb-1 leading-snug">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mb-1.5">
          <StarRating rating={product.rating} />
          <span className="text-xs text-[#888888]">({product.reviews})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[#0d0d0d]">
            €{product.price}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-[#888888] line-through">
              €{product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

function CartDrawer({
  open,
  items,
  onClose,
  onRemove,
  onUpdateQty,
}: {
  open: boolean
  items: CartItem[]
  onClose: () => void
  onRemove: (id: number) => void
  onUpdateQty: (id: number, qty: number) => void
}) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />
      <div
        className={`fixed top-0 right-0 h-full w-96 max-w-full bg-white z-50 shadow-2xl flex flex-col transition-transform duration-400 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="font-display text-xl font-medium">
            {COPY.cart} ({items.reduce((s, i) => s + i.quantity, 0)})
          </h2>
          <button
            onClick={onClose}
            className="text-[#888888] hover:text-[#0d0d0d] transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <svg
                className="w-12 h-12 text-gray-200 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              <p className="text-[#888888] text-sm">{COPY.emptyCart}</p>
            </div>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <div className="w-20 h-24 bg-[#ede9e4] flex-shrink-0 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#888888] tracking-widest uppercase">
                      {item.category}
                    </p>
                    <p className="font-display text-sm font-medium text-[#0d0d0d] mt-0.5 leading-snug">
                      {item.name}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                        className="w-6 h-6 border border-gray-200 text-[#888888] hover:border-[#0d0d0d] hover:text-[#0d0d0d] transition-colors text-sm flex items-center justify-center"
                      >
                        −
                      </button>
                      <span className="text-sm w-5 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                        className="w-6 h-6 border border-gray-200 text-[#888888] hover:border-[#0d0d0d] hover:text-[#0d0d0d] transition-colors text-sm flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-gray-300 hover:text-red-400 transition-colors"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                    <span className="text-sm font-semibold text-[#0d0d0d]">
                      €{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="px-6 py-5 border-t border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-[#888888]">{COPY.subtotal}</span>
              <span className="font-semibold text-[#0d0d0d]">
                €{total.toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-[#888888] mb-4">{COPY.checkoutNote}</p>
            <button className="w-full bg-[#0d0d0d] text-white py-3.5 text-sm font-medium tracking-wider uppercase hover:bg-[#3a3a3a] transition-colors mb-2">
              {COPY.checkout}
            </button>
            <button
              onClick={onClose}
              className="w-full text-center text-sm text-[#888888] hover:text-[#0d0d0d] transition-colors py-2"
            >
              {COPY.continueShopping}
            </button>
          </div>
        )}
      </div>
    </>
  )
}

export default function MaisonStorefront() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState("All")
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const addToCart = useCallback((product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }, [])

  const removeFromCart = useCallback((id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const updateQty = useCallback((id: number, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id))
    } else {
      setCart((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, quantity: qty } : item,
        ),
      )
    }
  }, [])

  const categories = [
    "All",
    ...Array.from(new Set(PRODUCTS.map((p) => p.category))),
  ]
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory
    const matchSearch =
      searchQuery === "" ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCat && matchSearch
  })

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0)

  return (
    <div
      className="min-h-screen bg-[#f7f5f2]"
      style={{ fontFamily: "Inter, system-ui, sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Mobile menu */}
            <button
              className="lg:hidden text-[#0d0d0d] p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d={
                    mobileMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>

            {/* Nav left */}
            <nav className="hidden lg:flex items-center gap-8">
              {[COPY.newArrivals, COPY.collections, COPY.sale].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm font-medium text-[#3a3a3a] hover:text-[#0d0d0d] transition-colors tracking-wide"
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* Logo */}
            <div className="absolute left-1/2 -translate-x-1/2">
              <h1
                className="font-display text-2xl font-semibold tracking-tight text-[#0d0d0d]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Maison<span className="text-[#c8a97e]">.</span>
              </h1>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="hidden sm:flex text-[#3a3a3a] hover:text-[#0d0d0d] transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
              <button className="hidden sm:flex text-[#3a3a3a] hover:text-[#0d0d0d] transition-colors">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </button>
              <button className="hidden sm:flex text-[#3a3a3a] hover:text-[#0d0d0d] transition-colors">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </button>
              <button
                onClick={() => setCartOpen(true)}
                className="relative text-[#3a3a3a] hover:text-[#0d0d0d] transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#c8a97e] text-white text-xs w-4 h-4 rounded-full flex items-center justify-center font-medium leading-none">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            searchOpen ? "max-h-16 border-t border-gray-100" : "max-h-0"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
            <input
              type="text"
              placeholder={COPY.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-sm text-[#0d0d0d] placeholder-[#888888] outline-none"
              autoFocus={searchOpen}
            />
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
            {[
              COPY.newArrivals,
              COPY.collections,
              COPY.sale,
              COPY.account,
              COPY.wishlist,
            ].map((item) => (
              <a
                key={item}
                href="#"
                className="block text-sm font-medium text-[#3a3a3a] hover:text-[#0d0d0d] py-1"
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative bg-[#111111] overflow-hidden">
        <div className="grid lg:grid-cols-2 min-h-[560px]">
          <div className="flex flex-col justify-center px-8 sm:px-12 lg:px-16 py-16 lg:py-20">
            <p className="text-[#c8a97e] text-xs tracking-[0.25em] uppercase font-medium mb-5">
              {COPY.heroEyebrow}
            </p>
            <h2
              className="text-white text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mb-6"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 500,
              }}
            >
              {COPY.heroTitle}
              <br />
              <em>{COPY.heroTitleEmphasis}</em>
            </h2>
            <p className="text-[#888888] text-base leading-relaxed max-w-sm mb-8">
              {COPY.heroDescription}
            </p>
            <div className="flex gap-4">
              <button className="bg-[#c8a97e] text-white px-7 py-3 text-sm font-medium tracking-wider uppercase hover:bg-[#a8895e] transition-colors">
                {COPY.shopNow}
              </button>
              <button className="border border-white/30 text-white px-7 py-3 text-sm font-medium tracking-wider uppercase hover:border-white/60 transition-colors">
                {COPY.viewLookbook}
              </button>
            </div>
          </div>
          <div className="hidden lg:block relative">
            <img
              src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=900&h=560&fit=crop&auto=format"
              alt={COPY.heroImageAlt}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/60 to-transparent" />
          </div>
        </div>
        {/* Stats bar */}
        <div className="border-t border-white/10 px-8 sm:px-12 lg:px-16 py-4">
          <div className="grid grid-cols-3 max-w-md gap-8">
            {[
              ["12k+", COPY.happyCustomers],
              ["350+", COPY.products],
              [COPY.free, COPY.returns],
            ].map(([val, label]) => (
              <div key={label}>
                <p className="text-[#c8a97e] font-semibold text-lg">{val}</p>
                <p className="text-[#888888] text-xs tracking-wide">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[#c8a97e] text-xs tracking-[0.2em] uppercase font-medium mb-2">
              {COPY.curatedForYou}
            </p>
            <h2
              className="text-3xl text-[#0d0d0d]"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 500,
              }}
            >
              {COPY.featuredProducts}
            </h2>
          </div>
          <div className="text-sm text-[#888888]">
            {filtered.length} {COPY.items}
          </div>
        </div>

        {/* Category filter */}
        {categories.length > 1 && (
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2 -mx-1 px-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 px-4 py-1.5 text-xs font-medium tracking-widest uppercase transition-colors border ${
                  activeCategory === cat
                    ? "bg-[#0d0d0d] text-white border-[#0d0d0d]"
                    : "bg-transparent text-[#888888] border-gray-200 hover:border-[#0d0d0d] hover:text-[#0d0d0d]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="text-center py-20 text-[#888888]">
            {COPY.noProducts}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
              />
            ))}
          </div>
        )}
      </section>

      {/* Banner */}
      <section className="mx-4 sm:mx-6 mb-16 max-w-7xl lg:mx-auto">
        <div className="relative bg-[#0d0d0d] overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="px-10 py-14 lg:py-16 flex flex-col justify-center">
              <p className="text-[#c8a97e] text-xs tracking-[0.2em] uppercase font-medium mb-4">
                {COPY.limitedTime}
              </p>
              <h3
                className="text-white text-3xl lg:text-4xl mb-4"
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontWeight: 500,
                }}
              >
                {COPY.upToOff}
                <br />
                <em>{COPY.selectStyles}</em>
              </h3>
              <p className="text-[#888888] text-sm leading-relaxed mb-6 max-w-xs">
                {COPY.saleDescription}
              </p>
              <button
                onClick={() => setActiveCategory("All")}
                className="self-start bg-[#c8a97e] text-white px-6 py-3 text-sm font-medium tracking-wider uppercase hover:bg-[#a8895e] transition-colors"
              >
                {COPY.shopSale}
              </button>
            </div>
            <div className="hidden lg:block relative h-64 lg:h-auto">
              <img
                src="https://images.unsplash.com/photo-1440986300917-64674bd600d8?w=600&h=400&fit=crop&auto=format"
                alt={COPY.saleImageAlt}
                className="absolute inset-0 w-full h-full object-cover opacity-60"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-b border-gray-200 py-8">
          {[
            { icon: "🚚", title: COPY.freeShipping, sub: COPY.freeShippingSub },
            { icon: "↩", title: COPY.freeReturns, sub: COPY.freeReturnsSub },
            {
              icon: "🔒",
              title: COPY.securePayment,
              sub: COPY.securePaymentSub,
            },
            {
              icon: "💬",
              title: COPY.expertSupport,
              sub: COPY.expertSupportSub,
            },
          ].map(({ icon, title, sub }) => (
            <div key={title} className="text-center">
              <div className="text-2xl mb-2">{icon}</div>
              <p className="text-sm font-semibold text-[#0d0d0d] mb-0.5">
                {title}
              </p>
              <p className="text-xs text-[#888888]">{sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-[#ede9e4] py-16">
        <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[#c8a97e] text-xs tracking-[0.2em] uppercase font-medium mb-3">
            {COPY.newsletterEyebrow}
          </p>
          <h3
            className="text-2xl text-[#0d0d0d] mb-3"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 500,
            }}
          >
            {COPY.newsletterTitle}
          </h3>
          <p className="text-sm text-[#888888] mb-6 leading-relaxed">
            {COPY.newsletterDescription}
          </p>
          <div className="flex gap-2 max-w-sm mx-auto">
            <button
              type="button"
              aria-label="Chat öffnen"
              className="fixed bottom-6 left-6 z-50 flex size-14 items-center justify-center rounded-full bg-[#c8a97e] text-[#0d0d0d] shadow-[0_12px_32px_rgba(13,13,13,0.22)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#d6bc98] hover:shadow-[0_16px_38px_rgba(13,13,13,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8a97e]"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
                <path d="M8 9h8M8 13h5" />
              </svg>
            </button>
            <button className="bg-[#0d0d0d] text-white px-5 py-3 text-xs font-medium tracking-wider uppercase hover:bg-[#3a3a3a] transition-colors whitespace-nowrap">
              {COPY.subscribe}
            </button>
          </div>
          <p className="text-xs text-[#888888] mt-3">{COPY.noSpam}</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0d0d0d] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
            <div>
              <h4
                className="font-display text-xl font-semibold mb-4"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Maison<span className="text-[#c8a97e]">.</span>
              </h4>
              <p className="text-[#888888] text-sm leading-relaxed">
                {COPY.footerDescription}
              </p>
            </div>
            {[
              { title: COPY.shop, links: COPY.footerShopLinks },
              { title: COPY.help, links: COPY.footerHelpLinks },
              { title: COPY.company, links: COPY.footerCompanyLinks },
            ].map(({ title, links }) => (
              <div key={title}>
                <p className="text-xs font-semibold tracking-widest uppercase mb-4 text-[#c8a97e]">
                  {title}
                </p>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-[#888888] hover:text-white transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[#888888] text-xs">{COPY.copyright}</p>
            <div className="flex gap-5">
              {["Instagram", "Pinterest", "Facebook"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-xs text-[#888888] hover:text-white transition-colors"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onUpdateQty={updateQty}
      />
    </div>
  )
}
