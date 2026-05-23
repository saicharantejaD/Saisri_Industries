'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Phone, MapPin, ChevronRight, Star, Shield, Filter,
  Menu, X, ArrowUp, ChevronDown, Mail, Users, Award, Zap,
  Recycle, Factory, Truck, Clock, CheckCircle2, TrendingUp,
  Navigation, Heart, Share2, Eye, MessageCircle, Globe
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

// ============ DATA ============

interface Product {
  id: number
  name: string
  image: string
  price: string
  unit: string
  location: string
  area: string
  company: string
  description: string
  rating: number
  reviews: number
  verified: boolean
  trustSeal: boolean
  category: string
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Molybdenum Training Scrap',
    image: '/products/molybdenum-scrap.png',
    price: '₹ 3,500',
    unit: '/ Kg',
    location: 'Hyderabad',
    area: 'Kukatpally',
    company: 'Sri Venkateshwara Metals',
    description: 'Molybdenum rod scrap refers to discarded or leftover molybdenum rods that are no longer suitable for their original applications but can be recycled or repurposed.',
    rating: 4.5,
    reviews: 23,
    verified: true,
    trustSeal: true,
    category: 'Specialty Metals',
  },
  {
    id: 2,
    name: 'Steel Iron Scrap',
    image: '/products/steel-scrap.png',
    price: '₹ 32,000',
    unit: '/ Metric Ton',
    location: 'Hyderabad',
    area: 'Secunderabad',
    company: 'Hyderabad Steel Traders',
    description: 'High quality steel and iron scrap available in bulk quantities. Suitable for recycling and re-rolling mills with competitive market pricing.',
    rating: 4.2,
    reviews: 45,
    verified: true,
    trustSeal: false,
    category: 'Iron & Steel',
  },
  {
    id: 3,
    name: 'Loose Metal Scrap, A Grade',
    image: '/products/mixed-scrap.png',
    price: '₹ 38,500',
    unit: '/ Tonne',
    location: 'Hyderabad',
    area: 'Balanagar',
    company: 'SaiSri Metal Industries',
    description: 'Premium A-grade loose metal scrap available for immediate delivery. Clean, sorted, and quality-tested material for industrial recycling purposes.',
    rating: 4.8,
    reviews: 67,
    verified: true,
    trustSeal: true,
    category: 'Mixed Metals',
  },
  {
    id: 4,
    name: 'Bulk Load HMS Scrap',
    image: '/products/hms-scrap.png',
    price: '₹ 35,000',
    unit: '/ Metric Ton',
    location: 'Hyderabad',
    area: 'Sanathnagar',
    company: 'AP Metal Scrap Corp',
    description: 'Our specialization is in trading HMS scrap, providing the most competitive market prices. We excel in sourcing, processing, and distributing HMS scrap across Telangana.',
    rating: 4.3,
    reviews: 38,
    verified: true,
    trustSeal: true,
    category: 'Iron & Steel',
  },
  {
    id: 5,
    name: 'MS Scrap, GI Scrap',
    image: '/products/ms-scrap.png',
    price: '₹ 28,500',
    unit: '/ Metric Ton',
    location: 'Hyderabad',
    area: 'Miyapur',
    company: 'Rajeshwari Scrap Traders',
    description: 'Premium quality MS scrap and GI scrap available in bulk. We provide timely delivery and competitive pricing for all industrial scrap requirements.',
    rating: 4.0,
    reviews: 29,
    verified: true,
    trustSeal: false,
    category: 'Iron & Steel',
  },
  {
    id: 6,
    name: 'TMT Steel Scrap',
    image: '/products/tmt-scrap.png',
    price: '₹ 33,000',
    unit: '/ Metric Ton',
    location: 'Zamistanpur, Hyderabad',
    area: 'Zamistanpur',
    company: 'Price Iron Traders',
    description: 'We collect your TMT Steel Scrap at one call from your office, home and factory. We assure to pay the best price in market so that you receive the best value.',
    rating: 4.6,
    reviews: 52,
    verified: true,
    trustSeal: true,
    category: 'Iron & Steel',
  },
  {
    id: 7,
    name: 'Scrap Cars Buyer',
    image: '/products/scrap-cars.png',
    price: '₹ 45,000',
    unit: '/ Unit',
    location: 'Hyderabad',
    area: 'Ameerpet',
    company: 'SaiSri Auto Scrap',
    description: 'We will take all types of scrap cars. Best prices offered for old, damaged, and end-of-life vehicles with free pickup service across Hyderabad.',
    rating: 4.1,
    reviews: 18,
    verified: true,
    trustSeal: false,
    category: 'Vehicle Scrap',
  },
  {
    id: 8,
    name: 'GI Scrap',
    image: '/products/gi-scrap.png',
    price: '₹ 30,000',
    unit: '/ Metric Ton',
    location: 'Hyderabad',
    area: 'KPHB Colony',
    company: 'Scrap Vendor',
    description: 'Scrap Vendor is a registered company with Government of Telangana, and has been recognized as one of Hyderabad\'s leading scrap dealers of quality GI scrap materials.',
    rating: 4.4,
    reviews: 41,
    verified: true,
    trustSeal: true,
    category: 'Iron & Steel',
  },
  {
    id: 9,
    name: 'Heavy Metal Scraps',
    image: '/products/heavy-scrap.png',
    price: '₹ 26,000',
    unit: '/ Metric Ton',
    location: 'Hyderabad',
    area: 'Uppal',
    company: 'Lakshmi Metal Works',
    description: 'Heavy industrial metal scrap including machinery parts, equipment, and structural steel. We provide doorstep pickup and best market rates for all types of heavy scrap.',
    rating: 4.2,
    reviews: 33,
    verified: false,
    trustSeal: false,
    category: 'Heavy Metals',
  },
  {
    id: 10,
    name: 'Iron Scrap',
    image: '/products/iron-scrap.png',
    price: '₹ 2,800',
    unit: '/ Kg',
    location: 'Hyderabad',
    area: 'Jeedimetla',
    company: 'SaiSri Iron & Steel',
    description: 'Premium quality iron scrap available in various grades. We supply cast iron scrap, wrought iron scrap, and pig iron scrap for foundries and steel plants.',
    rating: 4.7,
    reviews: 56,
    verified: true,
    trustSeal: true,
    category: 'Iron & Steel',
  },
  {
    id: 11,
    name: 'Aluminium Scrap',
    image: '/products/aluminium-scrap.png',
    price: '₹ 165',
    unit: '/ Kg',
    location: 'Hyderabad',
    area: 'Nacharam',
    company: 'Aluminium Traders Hyderabad',
    description: 'High-grade aluminium scrap including extrusion scrap, casting scrap, and alloy wheels. Clean and sorted material suitable for recycling and re-melting operations.',
    rating: 4.5,
    reviews: 37,
    verified: true,
    trustSeal: true,
    category: 'Non-Ferrous',
  },
  {
    id: 12,
    name: 'Copper Scrap',
    image: '/products/copper-scrap.png',
    price: '₹ 730',
    unit: '/ Kg',
    location: 'Hyderabad',
    area: 'Moula Ali',
    company: 'Copper Metal Solutions',
    description: 'Premium copper scrap including bare bright, birch cliff, and candy grades. We provide the best prices for copper wire, pipes, and industrial copper scrap materials.',
    rating: 4.9,
    reviews: 72,
    verified: true,
    trustSeal: true,
    category: 'Non-Ferrous',
  },
]

const CATEGORIES = [
  { name: 'Iron Scrap', count: 456, icon: '🔩' },
  { name: 'Steel Scrap', count: 342, icon: '⚙️' },
  { name: 'Aluminium Scrap', count: 198, icon: '🪙' },
  { name: 'Copper Scrap', count: 167, icon: '🔶' },
  { name: 'HMS Scrap', count: 234, icon: '🏗️' },
  { name: 'GI Scrap', count: 145, icon: '🔧' },
  { name: 'TMT Scrap', count: 189, icon: '📐' },
  { name: 'Vehicle Scrap', count: 87, icon: '🚗' },
  { name: 'Heavy Metal Scrap', count: 123, icon: '🏭' },
  { name: 'Mixed Metal Scrap', count: 210, icon: '♻️' },
]

// ============ 3D LOADING SCREEN ============

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [currentText, setCurrentText] = useState(0)

  const loadingTexts = [
    'Loading Metal Scrap Listings...',
    'Connecting Suppliers in Hyderabad...',
    'Fetching Latest Prices...',
    'Preparing SaiSri Marketplace...',
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 500)
          return 100
        }
        return prev + 2
      })
    }, 50)
    return () => clearInterval(interval)
  }, [onComplete])

  useEffect(() => {
    const textInterval = setInterval(() => {
      setCurrentText(prev => (prev + 1) % loadingTexts.length)
    }, 1500)
    return () => clearInterval(textInterval)
  }, [loadingTexts.length])

  // Generate particles
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: Math.random() * 8 + 3,
    duration: Math.random() * 6 + 4,
    delay: Math.random() * 5,
    color: ['#ea580c', '#f97316', '#fb923c', '#fdba74', '#c2410c'][Math.floor(Math.random() * 5)],
  }))

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-orange-950 overflow-hidden">
      {/* Floating Particles */}
      {particles.map(p => (
        <div
          key={p.id}
          className="particle absolute rounded-full opacity-20"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}

      {/* Background Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl glow-effect" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl glow-effect" style={{ animationDelay: '1.5s' }} />

      <div className="relative flex flex-col items-center gap-8">
        {/* 3D Rotating Logo */}
        <div className="relative" style={{ perspective: '800px' }}>
          <div className="loading-cube loading-pulse relative w-32 h-32 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-2xl">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/20 to-transparent" />
            <img
              src="/saisri-logo.png"
              alt="SaiSri Logo"
              className="w-20 h-20 object-contain drop-shadow-2xl"
            />
          </div>
          {/* Orbit ring */}
          <div className="absolute inset-0 -m-4 border-2 border-orange-500/20 rounded-full" style={{ animation: 'rotate3d 6s linear infinite reverse' }} />
          <div className="absolute inset-0 -m-8 border border-orange-400/10 rounded-full" style={{ animation: 'rotate3d 8s linear infinite' }} />
        </div>

        {/* Company Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-center"
        >
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-orange-400 via-orange-300 to-amber-400 bg-clip-text text-transparent tracking-tight">
            SaiSri
          </h1>
          <p className="text-orange-200/60 text-sm mt-2 tracking-widest uppercase">
            Metal Scrap Marketplace
          </p>
        </motion.div>

        {/* Loading Text */}
        <AnimatePresence mode="wait">
          <motion.p
            key={currentText}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-orange-200/80 text-sm"
          >
            {loadingTexts[currentText]}
          </motion.p>
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="w-64 h-1.5 bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 shimmer-bg" />
          </motion.div>
        </div>

        <p className="text-gray-500 text-xs">{progress}%</p>
      </div>
    </div>
  )
}

// ============ 3D PRODUCT CARD ============

function ProductCard3D({ product, index }: { product: Product; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const rotateX = ((e.clientY - centerY) / (rect.height / 2)) * -8
    const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 8
    setRotation({ x: rotateX, y: rotateY })
  }, [])

  const handleMouseLeave = useCallback(() => {
    setRotation({ x: 0, y: 0 })
    setIsHovered(false)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] }}
      className="card-3d"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="card-3d-inner card-shine bg-white rounded-xl border border-gray-100 overflow-hidden cursor-pointer group"
        style={{
          transform: isHovered
            ? `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale3d(1.02, 1.02, 1.02)`
            : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        }}
      >
        {/* Product Image */}
        <div className="relative product-img-wrapper aspect-[4/3] bg-gray-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {product.trustSeal && (
              <Badge className="bg-green-600 hover:bg-green-600 text-white text-[10px] px-2 py-0.5 gap-1 shadow-md">
                <Shield className="w-3 h-3" /> TrustSEAL
              </Badge>
            )}
            {product.verified && (
              <Badge className="bg-blue-600 hover:bg-blue-600 text-white text-[10px] px-2 py-0.5 gap-1 shadow-md">
                <CheckCircle2 className="w-3 h-3" /> Verified
              </Badge>
            )}
          </div>

          {/* Quick Action Buttons (visible on hover) */}
          <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <button className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-lg hover:bg-orange-500 hover:text-white transition-colors">
              <Heart className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-lg hover:bg-orange-500 hover:text-white transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-lg hover:bg-orange-500 hover:text-white transition-colors">
              <Eye className="w-4 h-4" />
            </button>
          </div>

          {/* Category Badge */}
          <Badge
            variant="secondary"
            className="absolute top-3 right-3 text-[10px] bg-white/90 backdrop-blur-sm shadow-sm"
          >
            {product.category}
          </Badge>
        </div>

        {/* Product Info */}
        <div className="p-4 space-y-3">
          {/* Company Name */}
          <div className="flex items-center gap-1.5">
            <Factory className="w-3.5 h-3.5 text-orange-500 flex-shrink-0" />
            <span className="text-xs text-gray-500 truncate">{product.company}</span>
          </div>

          {/* Product Name */}
          <h3 className="font-semibold text-gray-900 leading-tight line-clamp-2 group-hover:text-orange-600 transition-colors">
            {product.name}
          </h3>

          {/* Price */}
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-orange-600">{product.price}</span>
            <span className="text-xs text-gray-400">{product.unit}</span>
          </div>

          {/* Description */}
          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-400">
              {product.rating} ({product.reviews})
            </span>
          </div>

          {/* Location */}
          <div className="flex items-center gap-1.5 text-gray-400">
            <MapPin className="w-3.5 h-3.5 text-orange-400 flex-shrink-0" />
            <span className="text-xs">{product.area}, {product.location}</span>
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <Button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white text-xs h-9 magnetic-btn">
              <Phone className="w-3.5 h-3.5 mr-1.5" />
              Contact Supplier
            </Button>
            <Button
              variant="outline"
              className="text-xs h-9 border-orange-200 text-orange-600 hover:bg-orange-50 magnetic-btn"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
              Send Inquiry
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ============ HEADER ============

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-white shadow-sm'
      }`}
    >
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-500 text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Phone className="w-3 h-3" /> +91-9876543210
            </span>
            <span className="hidden sm:flex items-center gap-1">
              <Mail className="w-3 h-3" /> info@saisrimetals.com
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">Be a Seller</span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3" /> English
            </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <img src="/saisri-logo.png" alt="SaiSri" className="w-10 h-10 object-contain" />
            <div>
              <h1 className="text-xl font-extrabold text-gray-900 leading-none">
                Sai<span className="text-orange-600">Sri</span>
              </h1>
              <p className="text-[9px] text-gray-400 tracking-wider uppercase">Metal Scrap Marketplace</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-auto hidden md:block">
            <div className="relative flex">
              <div className="flex items-center bg-gray-50 border border-r-0 border-gray-200 rounded-l-lg px-3">
                <MapPin className="w-4 h-4 text-orange-500 mr-1" />
                <span className="text-sm text-gray-600">Hyderabad</span>
                <ChevronDown className="w-3 h-3 ml-1 text-gray-400" />
              </div>
              <Input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search Metal Scrap, Iron Scrap, Steel Scrap..."
                className="rounded-l-none rounded-r-none border-gray-200 focus-visible:ring-orange-500 h-10"
              />
              <Button className="bg-orange-600 hover:bg-orange-700 rounded-l-none rounded-r-lg px-6 h-10">
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <Button variant="outline" size="sm" className="hidden lg:flex gap-1.5 text-xs border-orange-200 text-orange-600 hover:bg-orange-50">
              <Users className="w-3.5 h-3.5" /> Sign In
            </Button>
            <Button size="sm" className="hidden lg:flex gap-1.5 text-xs bg-orange-600 hover:bg-orange-700">
              Get Best Price
            </Button>
            <button
              className="md:hidden p-2 text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-3 pb-2"
          >
            <div className="flex">
              <Input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search Metal Scrap..."
                className="rounded-r-none border-gray-200"
              />
              <Button className="bg-orange-600 hover:bg-orange-700 rounded-l-none px-4">
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Navigation Bar */}
      <div className="border-t border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex items-center gap-1 overflow-x-auto custom-scrollbar py-2 text-sm">
            {['All Categories', 'Iron Scrap', 'Steel Scrap', 'Aluminium Scrap', 'Copper Scrap', 'HMS Scrap', 'Vehicle Scrap', 'Heavy Metal', 'GI Scrap'].map(
              (item, i) => (
                <button
                  key={item}
                  className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    i === 0
                      ? 'bg-orange-600 text-white'
                      : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600'
                  }`}
                >
                  {item}
                </button>
              )
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}

// ============ HERO / BANNER ============

function HeroBanner() {
  return (
    <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-orange-950 overflow-hidden">
      {/* Animated background particles */}
      {Array.from({ length: 15 }, (_, i) => (
        <div
          key={i}
          className="particle absolute rounded-full bg-orange-500/10"
          style={{
            left: `${Math.random() * 100}%`,
            width: Math.random() * 6 + 2,
            height: Math.random() * 6 + 2,
            animationDuration: `${Math.random() * 8 + 5}s`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}

      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 relative">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 space-y-5">
            {/* Breadcrumb */}
            <div className="flex items-center gap-1 text-sm text-orange-200/60">
              <span>SaiSri</span>
              <ChevronRight className="w-3 h-3" />
              <span>Metal Scrap & Waste Materials</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-orange-300">Metal Scrap</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-orange-400">Hyderabad</span>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-extrabold text-white leading-tight"
            >
              Metal Scrap in{' '}
              <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">
                Hyderabad
              </span>
              , Telangana
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl"
            >
              Business listings of Metal Scrap, Scrap Metal manufacturers, suppliers and exporters in
              Hyderabad, Telangana along with their contact details &amp; address. Find here Metal Scrap,
              Scrap Metal suppliers, manufacturers, wholesalers, traders with Metal Scrap prices for buying.
            </motion.p>

            {/* Price indicator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3 border border-white/10"
            >
              <TrendingUp className="w-5 h-5 text-green-400" />
              <div>
                <p className="text-xs text-gray-400">Metal Scrap Price in Hyderabad</p>
                <p className="text-lg font-bold text-white">
                  ₹ 2,800<span className="text-sm text-gray-400">/Kg</span>{' '}
                  <span className="text-xs text-green-400">| May 2026</span>
                </p>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-center gap-6 pt-2"
            >
              {[
                { icon: Users, label: 'Suppliers', value: '1,737+' },
                { icon: Award, label: 'Verified', value: '850+' },
                { icon: Zap, label: 'Response Rate', value: '92%' },
              ].map(stat => (
                <div key={stat.label} className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
                    <stat.icon className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{stat.value}</p>
                    <p className="text-gray-400 text-[10px]">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right side decorative 3D element */}
          <div className="hidden md:block relative" style={{ perspective: '600px' }}>
            <motion.div
              animate={{ rotateY: [0, 5, 0, -5, 0], rotateX: [0, -3, 0, 3, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-64 h-64"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-700 rounded-2xl shadow-2xl flex items-center justify-center">
                <Recycle className="w-24 h-24 text-white/80" />
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-amber-500 rounded-xl shadow-xl flex items-center justify-center float-animation">
                <Factory className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -bottom-3 -left-3 w-14 h-14 bg-orange-400 rounded-xl shadow-xl flex items-center justify-center float-animation" style={{ animationDelay: '1s' }}>
                <Truck className="w-7 h-7 text-white" />
              </div>
              <div className="absolute top-1/2 -right-6 w-12 h-12 bg-orange-300 rounded-xl shadow-xl flex items-center justify-center float-animation" style={{ animationDelay: '2s' }}>
                <Clock className="w-6 h-6 text-orange-800" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============ CATEGORY SIDEBAR ============

function CategorySidebar({ selectedCategory, onSelect }: { selectedCategory: string; onSelect: (cat: string) => void }) {
  return (
    <aside className="w-full lg:w-64 flex-shrink-0 space-y-4">
      {/* Categories */}
      <Card className="p-4 border-gray-100">
        <h3 className="font-bold text-sm text-gray-900 mb-3 flex items-center gap-2">
          <Filter className="w-4 h-4 text-orange-500" />
          Related Categories
        </h3>
        <div className="space-y-1">
          {CATEGORIES.map(cat => (
            <button
              key={cat.name}
              onClick={() => onSelect(cat.name === selectedCategory ? '' : cat.name)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-all ${
                selectedCategory === cat.name
                  ? 'bg-orange-50 text-orange-700 font-semibold'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span className="flex items-center gap-2">
                <span>{cat.icon}</span>
                {cat.name}
              </span>
              <span className="text-gray-400 text-[10px]">{cat.count}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Quick Stats */}
      <Card className="p-4 border-gray-100">
        <h3 className="font-bold text-sm text-gray-900 mb-3">Quick Stats</h3>
        <div className="space-y-3">
          {[
            { label: 'Total Listings', value: '1,737', color: 'text-orange-600' },
            { label: 'Verified Suppliers', value: '850+', color: 'text-green-600' },
            { label: 'TrustSEAL Members', value: '420+', color: 'text-blue-600' },
            { label: 'Avg. Response Time', value: '< 2 hrs', color: 'text-purple-600' },
          ].map(stat => (
            <div key={stat.label} className="flex items-center justify-between">
              <span className="text-xs text-gray-500">{stat.label}</span>
              <span className={`text-xs font-bold ${stat.color}`}>{stat.value}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Trust Badges */}
      <Card className="p-4 border-gray-100 bg-gradient-to-br from-green-50 to-white">
        <h3 className="font-bold text-sm text-gray-900 mb-3 flex items-center gap-2">
          <Shield className="w-4 h-4 text-green-600" />
          Why SaiSri?
        </h3>
        <div className="space-y-2.5">
          {[
            'Verified Business Listings',
            'Direct Contact with Suppliers',
            'Best Price Guarantee',
            'Secure Transactions',
            '24/7 Customer Support',
          ].map(item => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
              <span className="text-xs text-gray-600">{item}</span>
            </div>
          ))}
        </div>
      </Card>
    </aside>
  )
}

// ============ FLOATING SCROLL-TO-TOP ============

function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-orange-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-orange-700 transition-colors"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

// ============ FOOTER ============

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src="/saisri-logo.png" alt="SaiSri" className="w-10 h-10 object-contain" />
              <div>
                <h3 className="text-lg font-bold text-white">
                  Sai<span className="text-orange-500">Sri</span>
                </h3>
                <p className="text-[9px] text-gray-500 tracking-wider uppercase">Metal Scrap Marketplace</p>
              </div>
            </div>
            <p className="text-xs leading-relaxed">
              SaiSri is India&apos;s leading B2B marketplace for metal scrap trading. Connect with verified suppliers,
              get competitive prices, and ensure secure transactions.
            </p>
            <div className="flex gap-3">
              {['Facebook', 'Twitter', 'LinkedIn', 'YouTube'].map(social => (
                <button
                  key={social}
                  className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-orange-600 transition-colors text-xs text-gray-400 hover:text-white"
                  title={social}
                >
                  {social[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <div className="space-y-2">
              {['About Us', 'Contact Us', 'Careers', 'Blog', 'Help Center'].map(link => (
                <button key={link} className="block text-xs hover:text-orange-400 transition-colors">
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Popular Categories</h4>
            <div className="space-y-2">
              {['Iron Scrap', 'Steel Scrap', 'Copper Scrap', 'Aluminium Scrap', 'HMS Scrap'].map(cat => (
                <button key={cat} className="block text-xs hover:text-orange-400 transition-colors">
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span className="text-xs">SaiSri Metal Industries, Kukatpally, Hyderabad - 500072, Telangana</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span className="text-xs">+91-9876543210</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span className="text-xs">info@saisrimetals.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span className="text-xs">Mon-Sat: 9:00 AM - 7:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>&copy; 2026 SaiSri Metal Industries. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button className="hover:text-orange-400 transition-colors">Privacy Policy</button>
            <button className="hover:text-orange-400 transition-colors">Terms of Service</button>
            <button className="hover:text-orange-400 transition-colors">Sitemap</button>
          </div>
        </div>
      </div>
    </footer>
  )
}

// ============ MAIN PAGE ============

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [sortBy, setSortBy] = useState('relevance')

  const filteredProducts = PRODUCTS.filter(p => {
    if (!selectedCategory) return true
    return p.category === selectedCategory || p.name.toLowerCase().includes(selectedCategory.toLowerCase())
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating
    if (sortBy === 'reviews') return b.reviews - a.reviews
    return 0
  })

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      <div className={`min-h-screen flex flex-col transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Header />
        <HeroBanner />

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-8 w-full">
          {/* Category Pills */}
          <div className="mb-6 overflow-x-auto custom-scrollbar pb-2">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSelectedCategory('')}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition-all ${
                  !selectedCategory ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                All Products
              </button>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(selectedCategory === cat.name ? '' : cat.name)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    selectedCategory === cat.name
                      ? 'bg-orange-600 text-white shadow-lg shadow-orange-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat.icon} {cat.name} ({cat.count})
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-6">
            {/* Sidebar - Desktop */}
            <div className="hidden lg:block">
              <CategorySidebar selectedCategory={selectedCategory} onSelect={setSelectedCategory} />
            </div>

            {/* Products Grid */}
            <div className="flex-1">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Metal Scrap Suppliers in Hyderabad
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {sortedProducts.length} results found
                    {selectedCategory && ` in "${selectedCategory}"`}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 hidden sm:inline">Sort by:</span>
                  <div className="flex bg-gray-100 rounded-lg p-0.5">
                    {['relevance', 'rating', 'reviews'].map(option => (
                      <button
                        key={option}
                        onClick={() => setSortBy(option)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all capitalize ${
                          sortBy === option
                            ? 'bg-white text-orange-600 shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Product Grid */}
              {sortedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {sortedProducts.map((product, index) => (
                    <ProductCard3D key={product.id} product={product} index={index} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <Recycle className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-400">No products found</h3>
                  <p className="text-sm text-gray-300 mt-1">Try selecting a different category</p>
                  <Button
                    variant="outline"
                    className="mt-4 border-orange-200 text-orange-600"
                    onClick={() => setSelectedCategory('')}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}

              {/* Load More */}
              {sortedProducts.length > 0 && (
                <div className="flex justify-center mt-10">
                  <Button
                    variant="outline"
                    className="px-8 border-orange-200 text-orange-600 hover:bg-orange-50 magnetic-btn"
                  >
                    Load More Suppliers
                    <ChevronDown className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Metallic Waste Section */}
          <section className="mt-12">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Navigation className="w-5 h-5 text-orange-500" />
              Metallic Waste In Hyderabad - Popular Searches
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                'Iron Scrap', 'Steel Scrap', 'Copper Scrap', 'Aluminium Scrap',
                'Brass Scrap', 'Zinc Scrap', 'Lead Scrap', 'Stainless Steel Scrap',
                'Cast Iron Scrap', 'TMT Scrap', 'HMS 1 Scrap', 'HMS 2 Scrap',
                'Turnings Scrap', 'Boring Scrap', 'Cable Scrap', 'Motor Scrap',
                'Transformer Scrap', 'Battery Scrap', 'E-Waste', 'Industrial Scrap',
              ].map(tag => (
                <button
                  key={tag}
                  className="px-3 py-1.5 bg-gray-50 hover:bg-orange-50 border border-gray-200 hover:border-orange-200 rounded-lg text-xs text-gray-600 hover:text-orange-600 transition-all"
                >
                  {tag}
                </button>
              ))}
            </div>
          </section>
        </main>

        <Footer />
        <ScrollToTop />
      </div>
    </>
  )
}
