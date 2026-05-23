'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Phone, MapPin, ChevronRight, Star, Shield, Filter,
  Menu, X, ArrowUp, ChevronDown, Mail, Users, Award, Zap,
  Recycle, Factory, Truck, Clock, CheckCircle2, TrendingUp,
  Navigation, Heart, Share2, Eye, MessageCircle, Globe,
  CalendarDays, Package, Tag, Info, Send, User, Building2,
  ArrowLeft, ExternalLink, Copy, MessageSquare
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

// ============ CONTACT INFO ============
const CONTACT = {
  phone: '+91-9573036012',
  phoneClean: '919573036012',
  email: 'chinnasaisri6@gmail.com',
  address: 'SaiSri Metal Industries, Kukatpally, Hyderabad - 500072, Telangana, India',
  hours: 'Mon-Sat: 9:00 AM - 7:00 PM',
}

// ============ DATA ============

interface Product {
  id: number
  name: string
  image: string
  images: string[]
  price: string
  unit: string
  minOrder: string
  location: string
  area: string
  company: string
  description: string
  fullDescription: string
  rating: number
  reviews: number
  verified: boolean
  trustSeal: boolean
  category: string
  specifications: { label: string; value: string }[]
  availability: string
  deliveryTime: string
  paymentTerms: string
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Molybdenum Training Scrap',
    image: '/products/molybdenum-scrap.png',
    images: ['/products/molybdenum-scrap.png', '/products/heavy-scrap.png', '/products/mixed-scrap.png'],
    price: '₹ 3,500',
    unit: '/ Kg',
    minOrder: '10 Kg',
    location: 'Hyderabad',
    area: 'Kukatpally',
    company: 'Sri Venkateshwara Metals',
    description: 'Molybdenum rod scrap refers to discarded or leftover molybdenum rods that are no longer suitable for their original applications but can be recycled or repurposed.',
    fullDescription: 'Molybdenum rod scrap refers to discarded or leftover molybdenum rods that are no longer suitable for their original applications but can be recycled or repurposed. These scraps retain much of the metal\'s inherent properties, such as high melting point, excellent corrosion resistance, and superior strength at elevated temperatures. Our molybdenum scrap is carefully sorted and graded to ensure the highest quality for recycling operations. We source from reliable industrial suppliers and ensure all material meets industry standards for composition and purity.',
    rating: 4.5,
    reviews: 23,
    verified: true,
    trustSeal: true,
    category: 'Specialty Metals',
    specifications: [
      { label: 'Material', value: 'Molybdenum' },
      { label: 'Size', value: '50 mm' },
      { label: 'Purity', value: '99.5%' },
      { label: 'Form', value: 'Rod Scrap' },
    ],
    availability: 'In Stock',
    deliveryTime: '3-5 Business Days',
    paymentTerms: 'Advance / COD',
  },
  {
    id: 2,
    name: 'Steel Iron Scrap',
    image: '/products/steel-scrap.png',
    images: ['/products/steel-scrap.png', '/products/iron-scrap.png', '/products/hms-scrap.png'],
    price: '₹ 32,000',
    unit: '/ Metric Ton',
    minOrder: '1 Metric Ton',
    location: 'Hyderabad',
    area: 'Secunderabad',
    company: 'Hyderabad Steel Traders',
    description: 'High quality steel and iron scrap available in bulk quantities. Suitable for recycling and re-rolling mills with competitive market pricing.',
    fullDescription: 'High quality steel and iron scrap available in bulk quantities for industrial buyers and recycling facilities. Our steel iron scrap is sourced from demolition sites, manufacturing units, and industrial closures across Telangana and Andhra Pradesh. Suitable for recycling and re-rolling mills with competitive market pricing. We ensure proper sorting, grading, and quality testing before dispatch. Material is free from non-ferrous contaminants and meets IS 2062 standards for re-rolling quality.',
    rating: 4.2,
    reviews: 45,
    verified: true,
    trustSeal: false,
    category: 'Iron & Steel',
    specifications: [
      { label: 'Material', value: 'Steel & Iron' },
      { label: 'Grade', value: 'HMS 1 & 2' },
      { label: 'Thickness', value: '3mm+' },
      { label: 'Form', value: 'Mixed' },
    ],
    availability: 'In Stock',
    deliveryTime: '2-4 Business Days',
    paymentTerms: 'Advance / RTGS',
  },
  {
    id: 3,
    name: 'Loose Metal Scrap, A Grade',
    image: '/products/mixed-scrap.png',
    images: ['/products/mixed-scrap.png', '/products/heavy-scrap.png', '/products/ms-scrap.png'],
    price: '₹ 38,500',
    unit: '/ Tonne',
    minOrder: '5 Tonne',
    location: 'Hyderabad',
    area: 'Balanagar',
    company: 'SaiSri Metal Industries',
    description: 'Premium A-grade loose metal scrap available for immediate delivery. Clean, sorted, and quality-tested material for industrial recycling purposes.',
    fullDescription: 'Premium A-grade loose metal scrap available for immediate delivery from our warehouse in Balanagar, Hyderabad. Our scrap is carefully sorted, cleaned, and quality-tested to ensure the highest standards for industrial recycling purposes. We specialize in providing consistent quality material to foundries, steel plants, and recycling units across South India. All material comes with proper documentation and test certificates.',
    rating: 4.8,
    reviews: 67,
    verified: true,
    trustSeal: true,
    category: 'Mixed Metals',
    specifications: [
      { label: 'Material', value: 'Mixed Metal' },
      { label: 'Grade', value: 'A Grade' },
      { label: 'Form', value: 'Loose' },
      { label: 'Purity', value: '95%+' },
    ],
    availability: 'In Stock',
    deliveryTime: '1-3 Business Days',
    paymentTerms: 'Advance / LC',
  },
  {
    id: 4,
    name: 'Bulk Load HMS Scrap',
    image: '/products/hms-scrap.png',
    images: ['/products/hms-scrap.png', '/products/steel-scrap.png', '/products/heavy-scrap.png'],
    price: '₹ 35,000',
    unit: '/ Metric Ton',
    minOrder: '10 Metric Ton',
    location: 'Hyderabad',
    area: 'Sanathnagar',
    company: 'AP Metal Scrap Corp',
    description: 'Our specialization is in trading HMS scrap, providing the most competitive market prices. We excel in sourcing, processing, and distributing HMS scrap across Telangana.',
    fullDescription: 'Our specialization is in trading HMS scrap, providing the most competitive market prices in the region. We excel in sourcing, processing, and distributing HMS scrap across Telangana and neighboring states. Our HMS 1 & 2 scrap is sourced from ship-breaking yards, industrial demolition, and factory closures. We maintain large stock yards with proper inventory management and can handle bulk orders of up to 500 MT per month.',
    rating: 4.3,
    reviews: 38,
    verified: true,
    trustSeal: true,
    category: 'Iron & Steel',
    specifications: [
      { label: 'Material', value: 'HMS 1 & 2' },
      { label: 'Grade', value: 'IS 2062' },
      { label: 'Thickness', value: '6mm+' },
      { label: 'Max Length', value: '1.5m' },
    ],
    availability: 'In Stock',
    deliveryTime: '5-7 Business Days',
    paymentTerms: 'Advance / RTGS',
  },
  {
    id: 5,
    name: 'MS Scrap, GI Scrap',
    image: '/products/ms-scrap.png',
    images: ['/products/ms-scrap.png', '/products/gi-scrap.png', '/products/iron-scrap.png'],
    price: '₹ 28,500',
    unit: '/ Metric Ton',
    minOrder: '2 Metric Ton',
    location: 'Hyderabad',
    area: 'Miyapur',
    company: 'Rajeshwari Scrap Traders',
    description: 'Premium quality MS scrap and GI scrap available in bulk. We provide timely delivery and competitive pricing for all industrial scrap requirements.',
    fullDescription: 'Premium quality MS scrap and GI scrap available in bulk quantities for industrial buyers and recyclers. We provide timely delivery and competitive pricing for all industrial scrap requirements across Hyderabad and Telangana. Our MS scrap includes turning scrap, boring scrap, plate cutting scrap, and structural scrap. GI scrap includes galvanized pipes, sheets, and fittings. All material is properly sorted and graded.',
    rating: 4.0,
    reviews: 29,
    verified: true,
    trustSeal: false,
    category: 'Iron & Steel',
    specifications: [
      { label: 'Material', value: 'MS / GI' },
      { label: 'Type', value: 'Mixed Scrap' },
      { label: 'Grade', value: 'Commercial' },
      { label: 'Form', value: 'Sheet & Pipe' },
    ],
    availability: 'In Stock',
    deliveryTime: '2-3 Business Days',
    paymentTerms: 'COD / Advance',
  },
  {
    id: 6,
    name: 'TMT Steel Scrap',
    image: '/products/tmt-scrap.png',
    images: ['/products/tmt-scrap.png', '/products/steel-scrap.png', '/products/iron-scrap.png'],
    price: '₹ 33,000',
    unit: '/ Metric Ton',
    minOrder: '1 Metric Ton',
    location: 'Zamistanpur, Hyderabad',
    area: 'Zamistanpur',
    company: 'Price Iron Traders',
    description: 'We collect your TMT Steel Scrap at one call from your office, home and factory. We assure to pay the best price in market so that you receive the best value.',
    fullDescription: 'We collect your TMT Steel Scrap at one call from your office, home and factory. We assure to pay the best price in market so that you receive the best value for your scrap material. Our team provides free pickup service with our own transport fleet covering all areas of Hyderabad. TMT bars scrap from construction sites, demolished buildings, and excess inventory is our specialty. We also provide weight certificates and proper billing.',
    rating: 4.6,
    reviews: 52,
    verified: true,
    trustSeal: true,
    category: 'Iron & Steel',
    specifications: [
      { label: 'Material', value: 'TMT Steel' },
      { label: 'Grade', value: 'Fe-500D' },
      { label: 'Diameter', value: '8mm - 32mm' },
      { label: 'Form', value: 'Bar Scrap' },
    ],
    availability: 'In Stock',
    deliveryTime: 'Same Day Pickup',
    paymentTerms: 'Instant Payment',
  },
  {
    id: 7,
    name: 'Scrap Cars Buyer',
    image: '/products/scrap-cars.png',
    images: ['/products/scrap-cars.png', '/products/heavy-scrap.png', '/products/mixed-scrap.png'],
    price: '₹ 45,000',
    unit: '/ Unit',
    minOrder: '1 Unit',
    location: 'Hyderabad',
    area: 'Ameerpet',
    company: 'SaiSri Auto Scrap',
    description: 'We will take all types of scrap cars. Best prices offered for old, damaged, and end-of-life vehicles with free pickup service across Hyderabad.',
    fullDescription: 'We will take all types of scrap cars at the best prices in Hyderabad. Our service covers old, damaged, accident vehicles, and end-of-life vehicles (ELV). We provide free pickup service across Hyderabad with our own towing vehicles. Proper documentation and RTO deregistration assistance is provided. We ensure eco-friendly disposal as per CPCB guidelines. Cash payment on the spot with no hidden charges.',
    rating: 4.1,
    reviews: 18,
    verified: true,
    trustSeal: false,
    category: 'Vehicle Scrap',
    specifications: [
      { label: 'Type', value: 'End-of-Life Vehicles' },
      { label: 'Service', value: 'Free Pickup' },
      { label: 'Documentation', value: 'RTO Assistance' },
      { label: 'Payment', value: 'Instant Cash' },
    ],
    availability: 'Available 24/7',
    deliveryTime: 'Same Day Pickup',
    paymentTerms: 'Cash on Pickup',
  },
  {
    id: 8,
    name: 'GI Scrap',
    image: '/products/gi-scrap.png',
    images: ['/products/gi-scrap.png', '/products/ms-scrap.png', '/products/steel-scrap.png'],
    price: '₹ 30,000',
    unit: '/ Metric Ton',
    minOrder: '5 Metric Ton',
    location: 'Hyderabad',
    area: 'KPHB Colony',
    company: 'Scrap Vendor',
    description: 'Scrap Vendor is a registered company with Government of Telangana, and has been recognized as one of Hyderabad\'s leading scrap dealers of quality GI scrap materials.',
    fullDescription: 'Scrap Vendor is a registered company with Government of Telangana, and has been recognized as one of Hyderabad\'s leading scrap dealers of quality GI scrap materials. We specialize in galvanized iron pipes, sheets, channels, and angles scrap. Our GI scrap is free from corrosion and non-metallic impurities. We serve re-rolling mills, foundries, and steel plants across Telangana and Andhra Pradesh with consistent quality and timely delivery.',
    rating: 4.4,
    reviews: 41,
    verified: true,
    trustSeal: true,
    category: 'Iron & Steel',
    specifications: [
      { label: 'Material', value: 'Galvanized Iron' },
      { label: 'Type', value: 'Pipe & Sheet' },
      { label: 'Zinc Coating', value: '80-120 GSM' },
      { label: 'Condition', value: 'Clean' },
    ],
    availability: 'In Stock',
    deliveryTime: '3-5 Business Days',
    paymentTerms: 'Advance / COD',
  },
  {
    id: 9,
    name: 'Heavy Metal Scraps',
    image: '/products/heavy-scrap.png',
    images: ['/products/heavy-scrap.png', '/products/hms-scrap.png', '/products/steel-scrap.png'],
    price: '₹ 26,000',
    unit: '/ Metric Ton',
    minOrder: '5 Metric Ton',
    location: 'Hyderabad',
    area: 'Uppal',
    company: 'Lakshmi Metal Works',
    description: 'Heavy industrial metal scrap including machinery parts, equipment, and structural steel. We provide doorstep pickup and best market rates for all types of heavy scrap.',
    fullDescription: 'Heavy industrial metal scrap including machinery parts, equipment, structural steel, and plant & machinery from factory closures. We provide doorstep pickup and best market rates for all types of heavy scrap across Telangana. Our heavy metal scrap includes cast iron blocks, steel plates, beams, columns, and industrial equipment. We have our own fleet of trucks and cranes for safe and efficient pickup.',
    rating: 4.2,
    reviews: 33,
    verified: false,
    trustSeal: false,
    category: 'Heavy Metals',
    specifications: [
      { label: 'Material', value: 'Heavy Metal Mix' },
      { label: 'Weight', value: '500+ Kg pieces' },
      { label: 'Source', value: 'Industrial' },
      { label: 'Form', value: 'Machinery Parts' },
    ],
    availability: 'In Stock',
    deliveryTime: '5-7 Business Days',
    paymentTerms: 'Advance Only',
  },
  {
    id: 10,
    name: 'Iron Scrap',
    image: '/products/iron-scrap.png',
    images: ['/products/iron-scrap.png', '/products/steel-scrap.png', '/products/ms-scrap.png'],
    price: '₹ 2,800',
    unit: '/ Kg',
    minOrder: '50 Kg',
    location: 'Hyderabad',
    area: 'Jeedimetla',
    company: 'SaiSri Iron & Steel',
    description: 'Premium quality iron scrap available in various grades. We supply cast iron scrap, wrought iron scrap, and pig iron scrap for foundries and steel plants.',
    fullDescription: 'Premium quality iron scrap available in various grades for foundries, steel plants, and recycling units. We supply cast iron scrap, wrought iron scrap, and pig iron scrap sourced from reliable industrial sources across South India. Our iron scrap is known for high iron content, minimal impurities, and consistent quality. We maintain large inventory levels to ensure uninterrupted supply to our regular customers.',
    rating: 4.7,
    reviews: 56,
    verified: true,
    trustSeal: true,
    category: 'Iron & Steel',
    specifications: [
      { label: 'Material', value: 'Cast / Wrought Iron' },
      { label: 'Fe Content', value: '92%+' },
      { label: 'Grade', value: 'Foundry Grade' },
      { label: 'Form', value: 'Block & Plate' },
    ],
    availability: 'In Stock',
    deliveryTime: '2-4 Business Days',
    paymentTerms: 'Advance / COD',
  },
  {
    id: 11,
    name: 'Aluminium Scrap',
    image: '/products/aluminium-scrap.png',
    images: ['/products/aluminium-scrap.png', '/products/copper-scrap.png', '/products/mixed-scrap.png'],
    price: '₹ 165',
    unit: '/ Kg',
    minOrder: '100 Kg',
    location: 'Hyderabad',
    area: 'Nacharam',
    company: 'Aluminium Traders Hyderabad',
    description: 'High-grade aluminium scrap including extrusion scrap, casting scrap, and alloy wheels. Clean and sorted material suitable for recycling and re-melting operations.',
    fullDescription: 'High-grade aluminium scrap including extrusion scrap, casting scrap, alloy wheels, and aluminium profiles. Clean and sorted material suitable for recycling and re-melting operations. We supply to aluminium smelters, die-casting units, and extrusion plants across India. Our aluminium scrap is categorized into different alloys (6061, 6063, LM6, LM25) for precise matching with buyer requirements. All material comes with spectro analysis reports.',
    rating: 4.5,
    reviews: 37,
    verified: true,
    trustSeal: true,
    category: 'Non-Ferrous',
    specifications: [
      { label: 'Material', value: 'Aluminium' },
      { label: 'Alloy', value: '6061 / 6063' },
      { label: 'Purity', value: '98%+' },
      { label: 'Form', value: 'Extrusion / Casting' },
    ],
    availability: 'In Stock',
    deliveryTime: '3-5 Business Days',
    paymentTerms: 'Advance / LC',
  },
  {
    id: 12,
    name: 'Copper Scrap',
    image: '/products/copper-scrap.png',
    images: ['/products/copper-scrap.png', '/products/aluminium-scrap.png', '/products/molybdenum-scrap.png'],
    price: '₹ 730',
    unit: '/ Kg',
    minOrder: '50 Kg',
    location: 'Hyderabad',
    area: 'Moula Ali',
    company: 'Copper Metal Solutions',
    description: 'Premium copper scrap including bare bright, birch cliff, and candy grades. We provide the best prices for copper wire, pipes, and industrial copper scrap materials.',
    fullDescription: 'Premium copper scrap including bare bright, birch cliff, and candy grades available at competitive prices. We provide the best prices for copper wire, pipes, and industrial copper scrap materials. Our copper scrap is sourced from electrical contractors, demolition projects, and manufacturing units. We sort and grade all material into industry-standard categories. Bare bright copper wire (99.9% Cu), Birch Cliff (94-96% Cu), and Candy (88-90% Cu) grades available.',
    rating: 4.9,
    reviews: 72,
    verified: true,
    trustSeal: true,
    category: 'Non-Ferrous',
    specifications: [
      { label: 'Material', value: 'Copper' },
      { label: 'Grade', value: 'Bare Bright / Birch' },
      { label: 'Cu Content', value: '94-99.9%' },
      { label: 'Form', value: 'Wire / Pipe' },
    ],
    availability: 'In Stock',
    deliveryTime: '2-3 Business Days',
    paymentTerms: 'Advance Only',
  },
]

// Category mapping to match product categories
const CATEGORIES = [
  { name: 'Iron & Steel', count: 5, icon: '🔩', keywords: ['iron', 'steel', 'ms', 'gi', 'hms', 'tmt'] },
  { name: 'Non-Ferrous', count: 2, icon: '🪙', keywords: ['copper', 'aluminium', 'non-ferrous'] },
  { name: 'Specialty Metals', count: 1, icon: '⚙️', keywords: ['molybdenum', 'specialty'] },
  { name: 'Vehicle Scrap', count: 1, icon: '🚗', keywords: ['vehicle', 'car', 'auto'] },
  { name: 'Heavy Metals', count: 1, icon: '🏭', keywords: ['heavy'] },
  { name: 'Mixed Metals', count: 2, icon: '♻️', keywords: ['mixed', 'loose', 'metal scrap'] },
]

// Navigation categories for header (user-friendly names)
const NAV_CATEGORIES = [
  'All Categories', 'Iron & Steel', 'Non-Ferrous', 'Specialty Metals', 'Vehicle Scrap', 'Heavy Metals', 'Mixed Metals',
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
      {particles.map(p => (
        <div key={p.id} className="particle absolute rounded-full opacity-20"
          style={{ left: `${p.left}%`, width: p.size, height: p.size, backgroundColor: p.color, animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s` }}
        />
      ))}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl glow-effect" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl glow-effect" style={{ animationDelay: '1.5s' }} />
      <div className="relative flex flex-col items-center gap-8">
        <div className="relative" style={{ perspective: '800px' }}>
          <div className="loading-cube loading-pulse relative w-32 h-32 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-2xl">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/20 to-transparent" />
            <img src="/saisri-logo.png" alt="SaiSri Logo" className="w-20 h-20 object-contain drop-shadow-2xl" />
          </div>
          <div className="absolute inset-0 -m-4 border-2 border-orange-500/20 rounded-full" style={{ animation: 'rotate3d 6s linear infinite reverse' }} />
          <div className="absolute inset-0 -m-8 border border-orange-400/10 rounded-full" style={{ animation: 'rotate3d 8s linear infinite' }} />
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="text-center">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-orange-400 via-orange-300 to-amber-400 bg-clip-text text-transparent tracking-tight">SaiSri</h1>
          <p className="text-orange-200/60 text-sm mt-2 tracking-widest uppercase">Metal Scrap Marketplace</p>
        </motion.div>
        <AnimatePresence mode="wait">
          <motion.p key={currentText} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} className="text-orange-200/80 text-sm">
            {loadingTexts[currentText]}
          </motion.p>
        </AnimatePresence>
        <div className="w-64 h-1.5 bg-gray-700 rounded-full overflow-hidden">
          <motion.div className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full relative" style={{ width: `${progress}%` }}>
            <div className="absolute inset-0 shimmer-bg" />
          </motion.div>
        </div>
        <p className="text-gray-500 text-xs">{progress}%</p>
      </div>
    </div>
  )
}

// ============ PRODUCT DETAIL MODAL ============

function ProductDetailModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const [activeImage, setActiveImage] = useState(0)
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const [wishlist, setWishlist] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCall = () => {
    window.open(`tel:${CONTACT.phoneClean}`, '_self')
  }

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(`Hi, I'm interested in "${product.name}" (${product.price}${product.unit}) listed on SaiSri. Please share more details.`)
    window.open(`https://wa.me/${CONTACT.phoneClean}?text=${msg}`, '_blank')
  }

  const handleEmail = () => {
    const subject = encodeURIComponent(`Inquiry for ${product.name}`)
    const body = encodeURIComponent(`Hi SaiSri Metal Industries,\n\nI am interested in your product: ${product.name}\nPrice: ${product.price}${product.unit}\n\nPlease provide more details about:\n- Availability\n- Bulk pricing\n- Delivery timeline\n\nThank you.`)
    window.open(`mailto:${CONTACT.email}?subject=${subject}&body=${body}`, '_self')
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out ${product.name} - ${product.price}${product.unit} on SaiSri Metal Scrap`,
          url: window.location.href,
        })
      } catch {
        // user cancelled
      }
    } else {
      await navigator.clipboard.writeText(`${product.name} - ${product.price}${product.unit} | SaiSri Metal Scrap | Contact: ${CONTACT.phone}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 40 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full my-8 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b bg-gray-50">
          <button onClick={onClose} className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Listings
          </button>
          <div className="flex items-center gap-2">
            <button onClick={() => setWishlist(!wishlist)} className={`p-2 rounded-full transition-colors ${wishlist ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-400 hover:text-red-400'}`}>
              <Heart className={`w-4 h-4 ${wishlist ? 'fill-red-500' : ''}`} />
            </button>
            <button onClick={handleShare} className="p-2 rounded-full bg-gray-100 text-gray-400 hover:text-orange-500 transition-colors relative">
              <Share2 className="w-4 h-4" />
              {copied && <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] bg-gray-800 text-white px-2 py-1 rounded">Copied!</span>}
            </button>
          </div>
        </div>

        <div className="md:flex">
          {/* Image Gallery */}
          <div className="md:w-1/2 p-4 space-y-3">
            <div className="relative aspect-[4/3] bg-gray-50 rounded-xl overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  src={product.images[activeImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              {product.trustSeal && (
                <Badge className="absolute top-3 left-3 bg-green-600 text-white text-[10px] gap-1">
                  <Shield className="w-3 h-3" /> TrustSEAL
                </Badge>
              )}
            </div>
            {/* Thumbnails */}
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    activeImage === i ? 'border-orange-500 shadow-md' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="md:w-1/2 p-6 space-y-4">
            {/* Company */}
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-orange-500" />
              <span className="text-sm text-gray-500">{product.company}</span>
              {product.verified && (
                <Badge className="bg-blue-600 text-white text-[10px] gap-0.5"><CheckCircle2 className="w-2.5 h-2.5" /> Verified</Badge>
              )}
            </div>

            {/* Name */}
            <h2 className="text-xl font-bold text-gray-900">{product.name}</h2>

            {/* Price */}
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-orange-600">{product.price}</span>
              <span className="text-sm text-gray-400">{product.unit}</span>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Package className="w-3.5 h-3.5 text-orange-400" /> Min Order: <strong>{product.minOrder}</strong>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <MapPin className="w-3.5 h-3.5 text-orange-400" /> {product.area}, {product.location}
              </div>
              <div className="flex items-center gap-2 text-xs">
                <Clock className="w-3.5 h-3.5 text-orange-400" /> <span className={product.availability === 'In Stock' || product.availability === 'Available 24/7' ? 'text-green-600 font-medium' : 'text-orange-600'}>{product.availability}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Truck className="w-3.5 h-3.5 text-orange-400" /> {product.deliveryTime}
              </div>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
                ))}
              </div>
              <span className="text-sm text-gray-500">{product.rating} ({product.reviews} reviews)</span>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-600 leading-relaxed">{product.fullDescription}</p>

            {/* Specifications */}
            <div>
              <h4 className="font-semibold text-sm text-gray-900 mb-2 flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-orange-500" /> Specifications
              </h4>
              <div className="bg-gray-50 rounded-lg divide-y">
                {product.specifications.map(spec => (
                  <div key={spec.label} className="flex items-center justify-between px-3 py-2">
                    <span className="text-xs text-gray-500">{spec.label}</span>
                    <span className="text-xs font-medium text-gray-900">{spec.value}</span>
                  </div>
                ))}
                <div className="flex items-center justify-between px-3 py-2">
                  <span className="text-xs text-gray-500">Payment Terms</span>
                  <span className="text-xs font-medium text-gray-900">{product.paymentTerms}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-2">
              <div className="flex gap-2">
                <Button onClick={handleCall} className="flex-1 bg-orange-600 hover:bg-orange-700 text-white h-11">
                  <Phone className="w-4 h-4 mr-2" /> Call Now
                </Button>
                <Button onClick={handleWhatsApp} className="flex-1 bg-green-600 hover:bg-green-700 text-white h-11">
                  <MessageSquare className="w-4 h-4 mr-2" /> WhatsApp
                </Button>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleEmail} variant="outline" className="flex-1 border-orange-200 text-orange-600 hover:bg-orange-50 h-11">
                  <Mail className="w-4 h-4 mr-2" /> Send Email
                </Button>
                <Button onClick={() => setInquiryOpen(!inquiryOpen)} variant="outline" className="flex-1 border-gray-200 text-gray-700 hover:bg-gray-50 h-11">
                  <MessageCircle className="w-4 h-4 mr-2" /> Send Inquiry
                </Button>
              </div>
            </div>

            {/* Inline Inquiry Form */}
            <AnimatePresence>
              {inquiryOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <form onSubmit={e => { e.preventDefault(); handleEmail() }} className="bg-gray-50 rounded-xl p-4 space-y-3">
                    <h4 className="font-semibold text-sm">Quick Inquiry for {product.name}</h4>
                    <Input placeholder="Your Name" className="h-9 text-sm" />
                    <Input placeholder="Your Phone Number" className="h-9 text-sm" type="tel" />
                    <textarea placeholder={`I'm interested in ${product.name}. Please share pricing and availability details.`}
                      className="w-full rounded-md border border-gray-200 p-2 text-sm resize-none h-20 focus:outline-none focus:ring-2 focus:ring-orange-500" />
                    <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white h-9">
                      <Send className="w-3.5 h-3.5 mr-1.5" /> Send Inquiry via Email
                    </Button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Contact Info */}
            <div className="bg-orange-50 rounded-xl p-4 space-y-2">
              <h4 className="font-semibold text-sm text-orange-800">Contact SaiSri</h4>
              <a href={`tel:${CONTACT.phoneClean}`} className="flex items-center gap-2 text-xs text-gray-700 hover:text-orange-600 transition-colors">
                <Phone className="w-3.5 h-3.5 text-orange-500" /> {CONTACT.phone}
              </a>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 text-xs text-gray-700 hover:text-orange-600 transition-colors">
                <Mail className="w-3.5 h-3.5 text-orange-500" /> {CONTACT.email}
              </a>
              <div className="flex items-center gap-2 text-xs text-gray-700">
                <MapPin className="w-3.5 h-3.5 text-orange-500" /> {product.area}, {product.location}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// ============ CONTACT PAGE ============

function ContactPage({ onBack }: { onBack: () => void }) {
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', subject: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailSubject = encodeURIComponent(formData.subject || 'Contact Inquiry - SaiSri Metal Scrap')
    const mailBody = encodeURIComponent(
      `Name: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )
    window.open(`mailto:${CONTACT.email}?subject=${mailSubject}&body=${mailBody}`, '_self')
    setFormSubmitted(true)
    setTimeout(() => setFormSubmitted(false), 4000)
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-white border-b shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
          <button onClick={onBack} className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Listings
          </button>
          <Separator orientation="vertical" className="h-5" />
          <div className="flex items-center gap-2">
            <img src="/saisri-logo.png" alt="SaiSri" className="w-8 h-8 object-contain" />
            <span className="font-bold text-lg">Sai<span className="text-orange-600">Sri</span></span>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-10 w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Contact <span className="text-orange-600">SaiSri</span></h1>
          <p className="text-gray-500 text-sm mb-8">Get in touch with us for the best metal scrap deals in Hyderabad</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-4">
            {/* Phone */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <a href={`tel:${CONTACT.phoneClean}`} className="block">
                <Card className="p-5 border-gray-100 hover:border-orange-200 hover:shadow-lg transition-all cursor-pointer group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center group-hover:bg-orange-600 transition-colors">
                      <Phone className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-gray-900">Call Us</h3>
                      <p className="text-lg font-bold text-orange-600 mt-1">{CONTACT.phone}</p>
                      <p className="text-xs text-gray-400 mt-1">{CONTACT.hours}</p>
                    </div>
                  </div>
                </Card>
              </a>
            </motion.div>

            {/* Email */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <a href={`mailto:${CONTACT.email}`} className="block">
                <Card className="p-5 border-gray-100 hover:border-orange-200 hover:shadow-lg transition-all cursor-pointer group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center group-hover:bg-orange-600 transition-colors">
                      <Mail className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-gray-900">Email Us</h3>
                      <p className="text-lg font-bold text-orange-600 mt-1 break-all">{CONTACT.email}</p>
                      <p className="text-xs text-gray-400 mt-1">We reply within 2 hours</p>
                    </div>
                  </div>
                </Card>
              </a>
            </motion.div>

            {/* WhatsApp */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
              <a href={`https://wa.me/${CONTACT.phoneClean}?text=${encodeURIComponent('Hi SaiSri, I am interested in your metal scrap products. Please share details.')}`}
                target="_blank" rel="noopener noreferrer" className="block">
                <Card className="p-5 border-gray-100 hover:border-green-200 hover:shadow-lg transition-all cursor-pointer group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center group-hover:bg-green-600 transition-colors">
                      <MessageSquare className="w-6 h-6 text-green-600 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm text-gray-900">WhatsApp</h3>
                      <p className="text-lg font-bold text-green-600 mt-1">{CONTACT.phone}</p>
                      <p className="text-xs text-gray-400 mt-1">Chat with us instantly</p>
                    </div>
                  </div>
                </Card>
              </a>
            </motion.div>

            {/* Address */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
              <Card className="p-5 border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-gray-900">Visit Us</h3>
                    <p className="text-sm text-gray-600 mt-1">{CONTACT.address}</p>
                    <p className="text-xs text-gray-400 mt-1">{CONTACT.hours}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card className="p-6 md:p-8 border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-1">Send Us a Message</h2>
                <p className="text-sm text-gray-400 mb-6">Fill out the form below and we&apos;ll get back to you within 2 hours</p>

                {formSubmitted ? (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900">Inquiry Sent!</h3>
                    <p className="text-sm text-gray-500">Your email client should have opened with the inquiry. If not, please email us directly at <a href={`mailto:${CONTACT.email}`} className="text-orange-600 font-medium">{CONTACT.email}</a></p>
                    <Button onClick={() => setFormSubmitted(false)} variant="outline" className="border-orange-200 text-orange-600">Send Another Inquiry</Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-gray-700 flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5" /> Full Name *
                        </label>
                        <Input value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                          placeholder="Enter your name" required className="h-10" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-medium text-gray-700 flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5" /> Phone Number *
                        </label>
                        <Input value={formData.phone} onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                          placeholder="+91-XXXXXXXXXX" required type="tel" className="h-10" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-gray-700 flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5" /> Email Address
                      </label>
                      <Input value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                        placeholder="your@email.com" type="email" className="h-10" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-gray-700 flex items-center gap-1.5">
                        <Info className="w-3.5 h-3.5" /> Subject
                      </label>
                      <Input value={formData.subject} onChange={e => setFormData(p => ({ ...p, subject: e.target.value }))}
                        placeholder="e.g., Inquiry about Iron Scrap" className="h-10" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-medium text-gray-700 flex items-center gap-1.5">
                        <MessageCircle className="w-3.5 h-3.5" /> Message *
                      </label>
                      <textarea value={formData.message} onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                        placeholder="Describe your requirements, quantity needed, delivery location, etc."
                        required className="w-full rounded-md border border-gray-200 p-3 text-sm resize-none h-32 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent" />
                    </div>
                    <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white h-11 magnetic-btn">
                      <Send className="w-4 h-4 mr-2" /> Send Inquiry
                    </Button>
                    <p className="text-[10px] text-gray-400 text-center">
                      By submitting, your email client will open with the inquiry. You can also call us at <a href={`tel:${CONTACT.phoneClean}`} className="text-orange-600">{CONTACT.phone}</a>
                    </p>
                  </form>
                )}
              </Card>
            </motion.div>
          </div>
        </div>

        {/* Map placeholder */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-10">
          <Card className="p-6 border-gray-100">
            <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-orange-500" /> Our Location
            </h3>
            <div className="bg-gray-100 rounded-xl h-64 flex items-center justify-center relative overflow-hidden">
              <div className="text-center space-y-2">
                <MapPin className="w-10 h-10 text-orange-500 mx-auto" />
                <p className="text-sm text-gray-600 font-medium">SaiSri Metal Industries</p>
                <p className="text-xs text-gray-400">{CONTACT.address}</p>
                <a
                  href="https://maps.google.com/?q=Kukatpally+Hyderabad+Telangana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-orange-600 hover:text-orange-700 mt-1"
                >
                  <ExternalLink className="w-3 h-3" /> Open in Google Maps
                </a>
              </div>
            </div>
          </Card>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2">
              <img src="/saisri-logo.png" alt="SaiSri" className="w-6 h-6 object-contain" />
              <span className="text-white font-bold">SaiSri</span>
            </div>
            <p>&copy; 2026 SaiSri Metal Industries. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href={`tel:${CONTACT.phoneClean}`} className="hover:text-orange-400 transition-colors flex items-center gap-1"><Phone className="w-3 h-3" /> {CONTACT.phone}</a>
              <a href={`mailto:${CONTACT.email}`} className="hover:text-orange-400 transition-colors flex items-center gap-1"><Mail className="w-3 h-3" /> {CONTACT.email}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

// ============ 3D PRODUCT CARD ============

function ProductCard3D({ product, index, onOpen, wishlist, onToggleWishlist }: {
  product: Product; index: number; onOpen: () => void; wishlist: boolean; onToggleWishlist: () => void
}) {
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

  const handleCall = (e: React.MouseEvent) => {
    e.stopPropagation()
    window.open(`tel:${CONTACT.phoneClean}`, '_self')
  }

  const handleInquiry = (e: React.MouseEvent) => {
    e.stopPropagation()
    const subject = encodeURIComponent(`Inquiry for ${product.name}`)
    const body = encodeURIComponent(`Hi SaiSri,\n\nI am interested in: ${product.name}\nPrice: ${product.price}${product.unit}\n\nPlease share more details.\n\nThank you.`)
    window.open(`mailto:${CONTACT.email}?subject=${subject}&body=${body}`, '_self')
  }

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation()
    const msg = encodeURIComponent(`Hi, I'm interested in "${product.name}" (${product.price}${product.unit}) on SaiSri.`)
    window.open(`https://wa.me/${CONTACT.phoneClean}?text=${msg}`, '_blank')
  }

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation()
    if (navigator.share) {
      try { await navigator.share({ title: product.name, text: `${product.name} - ${product.price}${product.unit} | SaiSri`, url: window.location.href }) } catch { /* cancelled */ }
    } else {
      await navigator.clipboard.writeText(`${product.name} - ${product.price}${product.unit} | SaiSri Metal Scrap | Contact: ${CONTACT.phone}`)
    }
  }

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
        onClick={onOpen}
      >
        {/* Product Image */}
        <div className="relative product-img-wrapper aspect-[4/3] bg-gray-50">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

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

          <div className="absolute bottom-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <button onClick={(e) => { e.stopPropagation(); onToggleWishlist() }}
              className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-colors ${wishlist ? 'bg-red-500 text-white' : 'bg-white/90 hover:bg-red-500 hover:text-white'}`}>
              <Heart className={`w-4 h-4 ${wishlist ? 'fill-white' : ''}`} />
            </button>
            <button onClick={handleShare}
              className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-lg hover:bg-orange-500 hover:text-white transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
            <button onClick={onOpen}
              className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center shadow-lg hover:bg-orange-500 hover:text-white transition-colors">
              <Eye className="w-4 h-4" />
            </button>
          </div>

          <Badge variant="secondary" className="absolute top-3 right-3 text-[10px] bg-white/90 backdrop-blur-sm shadow-sm">
            {product.category}
          </Badge>
        </div>

        <div className="p-4 space-y-3">
          <div className="flex items-center gap-1.5">
            <Factory className="w-3.5 h-3.5 text-orange-500 flex-shrink-0" />
            <span className="text-xs text-gray-500 truncate">{product.company}</span>
          </div>

          <h3 className="font-semibold text-gray-900 leading-tight line-clamp-2 group-hover:text-orange-600 transition-colors">
            {product.name}
          </h3>

          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-orange-600">{product.price}</span>
            <span className="text-xs text-gray-400">{product.unit}</span>
          </div>

          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{product.description}</p>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
              ))}
            </div>
            <span className="text-xs text-gray-400">{product.rating} ({product.reviews})</span>
          </div>

          <div className="flex items-center gap-1.5 text-gray-400">
            <MapPin className="w-3.5 h-3.5 text-orange-400 flex-shrink-0" />
            <span className="text-xs">{product.area}, {product.location}</span>
          </div>

          <div className="flex gap-2 pt-2">
            <Button onClick={handleCall} className="flex-1 bg-orange-600 hover:bg-orange-700 text-white text-xs h-9 magnetic-btn">
              <Phone className="w-3.5 h-3.5 mr-1.5" /> Call Now
            </Button>
            <Button onClick={handleInquiry} variant="outline" className="text-xs h-9 border-orange-200 text-orange-600 hover:bg-orange-50 magnetic-btn">
              <Mail className="w-3.5 h-3.5 mr-1.5" /> Inquiry
            </Button>
            <Button onClick={handleWhatsApp} className="text-xs h-9 bg-green-600 hover:bg-green-700 text-white magnetic-btn px-3">
              <MessageSquare className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ============ HEADER ============

function Header({ onContactClick, selectedCategory, onSelectCategory }: {
  onContactClick: () => void; selectedCategory: string; onSelectCategory: (cat: string) => void
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white shadow-sm'}`}>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-500 text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a href={`tel:${CONTACT.phoneClean}`} className="flex items-center gap-1 hover:underline">
              <Phone className="w-3 h-3" /> {CONTACT.phone}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="hidden sm:flex items-center gap-1 hover:underline">
              <Mail className="w-3 h-3" /> {CONTACT.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={onContactClick} className="hover:underline">Contact Us</button>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:flex items-center gap-1"><Globe className="w-3 h-3" /> English</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 flex-shrink-0">
            <img src="/saisri-logo.png" alt="SaiSri" className="w-10 h-10 object-contain" />
            <div>
              <h1 className="text-xl font-extrabold text-gray-900 leading-none">Sai<span className="text-orange-600">Sri</span></h1>
              <p className="text-[9px] text-gray-400 tracking-wider uppercase">Metal Scrap Marketplace</p>
            </div>
          </div>

          <div className="flex-1 max-w-2xl mx-auto hidden md:block">
            <div className="relative flex">
              <div className="flex items-center bg-gray-50 border border-r-0 border-gray-200 rounded-l-lg px-3">
                <MapPin className="w-4 h-4 text-orange-500 mr-1" />
                <span className="text-sm text-gray-600">Hyderabad</span>
                <ChevronDown className="w-3 h-3 ml-1 text-gray-400" />
              </div>
              <Input value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search Metal Scrap, Iron Scrap, Steel Scrap..."
                className="rounded-l-none rounded-r-none border-gray-200 focus-visible:ring-orange-500 h-10"
              />
              <Button className="bg-orange-600 hover:bg-orange-700 rounded-l-none rounded-r-lg px-6 h-10">
                <Search className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <Button onClick={onContactClick} size="sm" className="hidden lg:flex gap-1.5 text-xs bg-orange-600 hover:bg-orange-700">
              <Phone className="w-3.5 h-3.5" /> Contact Us
            </Button>
            <a href={`tel:${CONTACT.phoneClean}`}>
              <Button variant="outline" size="sm" className="hidden lg:flex gap-1.5 text-xs border-orange-200 text-orange-600 hover:bg-orange-50">
                <Phone className="w-3.5 h-3.5" /> Call Now
              </Button>
            </a>
            <button className="md:hidden p-2 text-gray-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="md:hidden mt-3 pb-2 space-y-2">
            <div className="flex">
              <Input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search Metal Scrap..." className="rounded-r-none border-gray-200" />
              <Button className="bg-orange-600 hover:bg-orange-700 rounded-l-none px-4"><Search className="w-4 h-4" /></Button>
            </div>
            <a href={`tel:${CONTACT.phoneClean}`} className="block">
              <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white text-xs h-10"><Phone className="w-3.5 h-3.5 mr-2" /> Call {CONTACT.phone}</Button>
            </a>
            <a href={`mailto:${CONTACT.email}`} className="block">
              <Button variant="outline" className="w-full border-orange-200 text-orange-600 text-xs h-10"><Mail className="w-3.5 h-3.5 mr-2" /> {CONTACT.email}</Button>
            </a>
            <Button onClick={onContactClick} className="w-full bg-green-600 hover:bg-green-700 text-white text-xs h-10"><MessageSquare className="w-3.5 h-3.5 mr-2" /> WhatsApp / Contact</Button>
          </motion.div>
        )}
      </div>

      {/* Navigation Bar */}
      <div className="border-t border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex items-center gap-1 overflow-x-auto custom-scrollbar py-2 text-sm">
            {NAV_CATEGORIES.map((item, i) => (
              <button
                key={item}
                onClick={() => onSelectCategory(i === 0 ? '' : item)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  (i === 0 && !selectedCategory) || selectedCategory === item
                    ? 'bg-orange-600 text-white'
                    : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600'
                }`}
              >
                {item}
              </button>
            ))}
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
      {Array.from({ length: 15 }, (_, i) => (
        <div key={i} className="particle absolute rounded-full bg-orange-500/10"
          style={{ left: `${Math.random() * 100}%`, width: Math.random() * 6 + 2, height: Math.random() * 6 + 2, animationDuration: `${Math.random() * 8 + 5}s`, animationDelay: `${Math.random() * 5}s` }}
        />
      ))}
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 relative">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 space-y-5">
            <div className="flex items-center gap-1 text-sm text-orange-200/60">
              <span>SaiSri</span> <ChevronRight className="w-3 h-3" /> <span>Metal Scrap & Waste Materials</span> <ChevronRight className="w-3 h-3" />
              <span className="text-orange-300">Metal Scrap</span> <ChevronRight className="w-3 h-3" /> <span className="text-orange-400">Hyderabad</span>
            </div>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
              Metal Scrap in <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">Hyderabad</span>, Telangana
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl">
              Business listings of Metal Scrap, Scrap Metal manufacturers, suppliers and exporters in Hyderabad, Telangana along with their contact details &amp; address.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3 border border-white/10">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <div>
                <p className="text-xs text-gray-400">Metal Scrap Price in Hyderabad</p>
                <p className="text-lg font-bold text-white">₹ 2,800<span className="text-sm text-gray-400">/Kg</span> <span className="text-xs text-green-400">| May 2026</span></p>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="flex items-center gap-6 pt-2">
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
          <div className="hidden md:block relative" style={{ perspective: '600px' }}>
            <motion.div animate={{ rotateY: [0, 5, 0, -5, 0], rotateX: [0, -3, 0, 3, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} className="relative w-64 h-64">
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
      <Card className="p-4 border-gray-100">
        <h3 className="font-bold text-sm text-gray-900 mb-3 flex items-center gap-2"><Filter className="w-4 h-4 text-orange-500" /> Categories</h3>
        <div className="space-y-1">
          <button onClick={() => onSelect('')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-all ${!selectedCategory ? 'bg-orange-50 text-orange-700 font-semibold' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
            <span className="flex items-center gap-2">All Products</span>
            <span className="text-gray-400 text-[10px]">{PRODUCTS.length}</span>
          </button>
          {CATEGORIES.map(cat => (
            <button key={cat.name} onClick={() => onSelect(cat.name === selectedCategory ? '' : cat.name)}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-all ${selectedCategory === cat.name ? 'bg-orange-50 text-orange-700 font-semibold' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}>
              <span className="flex items-center gap-2"><span>{cat.icon}</span>{cat.name}</span>
              <span className="text-gray-400 text-[10px]">{cat.count}</span>
            </button>
          ))}
        </div>
      </Card>
      <Card className="p-4 border-gray-100">
        <h3 className="font-bold text-sm text-gray-900 mb-3">Quick Contact</h3>
        <div className="space-y-3">
          <a href={`tel:${CONTACT.phoneClean}`} className="flex items-center gap-2 text-xs hover:text-orange-600 transition-colors">
            <Phone className="w-3.5 h-3.5 text-orange-500" /> <span className="font-medium">{CONTACT.phone}</span>
          </a>
          <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 text-xs hover:text-orange-600 transition-colors">
            <Mail className="w-3.5 h-3.5 text-orange-500" /> <span className="font-medium break-all">{CONTACT.email}</span>
          </a>
          <a href={`https://wa.me/${CONTACT.phoneClean}?text=${encodeURIComponent('Hi SaiSri, I need info about metal scrap.')}`}
            target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-green-600 hover:text-green-700 transition-colors">
            <MessageSquare className="w-3.5 h-3.5" /> <span className="font-medium">Chat on WhatsApp</span>
          </a>
        </div>
      </Card>
      <Card className="p-4 border-gray-100 bg-gradient-to-br from-green-50 to-white">
        <h3 className="font-bold text-sm text-gray-900 mb-3 flex items-center gap-2"><Shield className="w-4 h-4 text-green-600" /> Why SaiSri?</h3>
        <div className="space-y-2.5">
          {['Verified Business Listings', 'Direct Contact with Suppliers', 'Best Price Guarantee', 'Secure Transactions', '24/7 Customer Support'].map(item => (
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
    const h = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])
  return (
    <AnimatePresence>
      {visible && (
        <motion.button initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-orange-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-orange-700 transition-colors">
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

// ============ FLOATING CONTACT BAR ============

function FloatingContactBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-lg md:hidden">
      <div className="flex items-center gap-2 px-3 py-2">
        <a href={`tel:${CONTACT.phoneClean}`} className="flex-1">
          <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white text-xs h-10"><Phone className="w-3.5 h-3.5 mr-1.5" /> Call Now</Button>
        </a>
        <a href={`mailto:${CONTACT.email}?subject=Metal%20Scrap%20Inquiry&body=Hi%20SaiSri%2C%20I%20am%20interested%20in%20your%20metal%20scrap%20products.`} className="flex-1">
          <Button variant="outline" className="w-full border-orange-200 text-orange-600 text-xs h-10"><Mail className="w-3.5 h-3.5 mr-1.5" /> Email</Button>
        </a>
        <a href={`https://wa.me/${CONTACT.phoneClean}?text=${encodeURIComponent('Hi SaiSri, I need info about metal scrap.')}`} target="_blank" rel="noopener noreferrer" className="flex-1">
          <Button className="w-full bg-green-600 hover:bg-green-700 text-white text-xs h-10"><MessageSquare className="w-3.5 h-3.5 mr-1.5" /> WhatsApp</Button>
        </a>
      </div>
    </div>
  )
}

// ============ FOOTER ============

function Footer({ onContactClick }: { onContactClick: () => void }) {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src="/saisri-logo.png" alt="SaiSri" className="w-10 h-10 object-contain" />
              <div>
                <h3 className="text-lg font-bold text-white">Sai<span className="text-orange-500">Sri</span></h3>
                <p className="text-[9px] text-gray-500 tracking-wider uppercase">Metal Scrap Marketplace</p>
              </div>
            </div>
            <p className="text-xs leading-relaxed">SaiSri is India&apos;s leading B2B marketplace for metal scrap trading in Hyderabad. Connect with verified suppliers, get competitive prices, and ensure secure transactions.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Quick Links</h4>
            <div className="space-y-2">
              {[
                { label: 'About Us', action: () => {} },
                { label: 'Contact Us', action: onContactClick },
                { label: 'Careers', action: () => {} },
                { label: 'Blog', action: () => {} },
                { label: 'Help Center', action: () => {} },
              ].map(link => (
                <button key={link.label} onClick={link.action} className="block text-xs hover:text-orange-400 transition-colors">{link.label}</button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Popular Categories</h4>
            <div className="space-y-2">
              {CATEGORIES.map(cat => (
                <span key={cat.name} className="block text-xs">{cat.icon} {cat.name}</span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a href={`tel:${CONTACT.phoneClean}`} className="flex items-center gap-2 hover:text-orange-400 transition-colors">
                <Phone className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span className="text-xs font-medium">{CONTACT.phone}</span>
              </a>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-orange-400 transition-colors">
                <Mail className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span className="text-xs break-all">{CONTACT.email}</span>
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                <span className="text-xs">{CONTACT.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-500 flex-shrink-0" />
                <span className="text-xs">{CONTACT.hours}</span>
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
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [showContact, setShowContact] = useState(false)
  const [wishlistIds, setWishlistIds] = useState<Set<number>>(new Set())

  const toggleWishlist = (id: number) => {
    setWishlistIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  // Category filtering logic
  const filteredProducts = PRODUCTS.filter(p => {
    if (!selectedCategory) return true
    // Direct category match
    if (p.category === selectedCategory) return true
    // Check if any keyword from the category matches the product name or category
    const cat = CATEGORIES.find(c => c.name === selectedCategory)
    if (cat) {
      return cat.keywords.some(kw => p.name.toLowerCase().includes(kw) || p.category.toLowerCase().includes(kw))
    }
    return false
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating
    if (sortBy === 'reviews') return b.reviews - a.reviews
    if (sortBy === 'price-low') return parseFloat(a.price.replace(/[^0-9.]/g, '')) - parseFloat(b.price.replace(/[^0-9.]/g, ''))
    if (sortBy === 'price-high') return parseFloat(b.price.replace(/[^0-9.]/g, '')) - parseFloat(a.price.replace(/[^0-9.]/g, ''))
    return 0 // relevance = no sort
  })

  // Show contact page
  if (showContact) {
    return <ContactPage onBack={() => setShowContact(false)} />
  }

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      <div className={`min-h-screen flex flex-col transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Header onContactClick={() => setShowContact(true)} selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
        <HeroBanner />

        <main className="max-w-7xl mx-auto px-4 py-8 w-full">
          {/* Category Pills */}
          <div className="mb-6 overflow-x-auto custom-scrollbar pb-2">
            <div className="flex items-center gap-2">
              <button onClick={() => setSelectedCategory('')}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition-all ${!selectedCategory ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                All Products ({PRODUCTS.length})
              </button>
              {CATEGORIES.map(cat => (
                <button key={cat.name} onClick={() => setSelectedCategory(selectedCategory === cat.name ? '' : cat.name)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-medium transition-all ${selectedCategory === cat.name ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                  {cat.icon} {cat.name} ({cat.count})
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-6">
            <div className="hidden lg:block">
              <CategorySidebar selectedCategory={selectedCategory} onSelect={setSelectedCategory} />
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    {selectedCategory ? `${selectedCategory} in Hyderabad` : 'Metal Scrap Suppliers in Hyderabad'}
                  </h2>
                  <p className="text-xs text-gray-400 mt-0.5">{sortedProducts.length} results found{selectedCategory ? ` in "${selectedCategory}"` : ''}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400 hidden sm:inline">Sort by:</span>
                  <div className="flex bg-gray-100 rounded-lg p-0.5">
                    {[
                      { key: 'relevance', label: 'Relevance' },
                      { key: 'rating', label: 'Rating' },
                      { key: 'reviews', label: 'Reviews' },
                      { key: 'price-low', label: 'Price ↑' },
                      { key: 'price-high', label: 'Price ↓' },
                    ].map(option => (
                      <button key={option.key} onClick={() => setSortBy(option.key)}
                        className={`px-2.5 py-1.5 rounded-md text-[10px] font-medium transition-all capitalize ${
                          sortBy === option.key ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                        }`}>
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {sortedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {sortedProducts.map((product, index) => (
                    <ProductCard3D
                      key={product.id}
                      product={product}
                      index={index}
                      onOpen={() => setSelectedProduct(product)}
                      wishlist={wishlistIds.has(product.id)}
                      onToggleWishlist={() => toggleWishlist(product.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <Recycle className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-400">No products found</h3>
                  <p className="text-sm text-gray-300 mt-1">Try selecting a different category</p>
                  <Button variant="outline" className="mt-4 border-orange-200 text-orange-600" onClick={() => setSelectedCategory('')}>Clear Filters</Button>
                </div>
              )}

              {sortedProducts.length > 0 && (
                <div className="flex justify-center mt-10">
                  <Button variant="outline" className="px-8 border-orange-200 text-orange-600 hover:bg-orange-50 magnetic-btn">
                    Load More Suppliers <ChevronDown className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Popular Searches */}
          <section className="mt-12">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Navigation className="w-5 h-5 text-orange-500" /> Popular Searches
            </h2>
            <div className="flex flex-wrap gap-2">
              {['Iron Scrap', 'Steel Scrap', 'Copper Scrap', 'Aluminium Scrap', 'Brass Scrap', 'Zinc Scrap', 'Lead Scrap', 'Stainless Steel Scrap',
                'Cast Iron Scrap', 'TMT Scrap', 'HMS 1 Scrap', 'HMS 2 Scrap', 'Turnings Scrap', 'Boring Scrap', 'Cable Scrap', 'Motor Scrap',
                'Transformer Scrap', 'Battery Scrap', 'E-Waste', 'Industrial Scrap'].map(tag => (
                <button key={tag} onClick={() => {
                  const match = CATEGORIES.find(c => c.keywords.some(kw => tag.toLowerCase().includes(kw)))
                  if (match) setSelectedCategory(match.name)
                }}
                  className="px-3 py-1.5 bg-gray-50 hover:bg-orange-50 border border-gray-200 hover:border-orange-200 rounded-lg text-xs text-gray-600 hover:text-orange-600 transition-all">
                  {tag}
                </button>
              ))}
            </div>
          </section>

          {/* CTA Banner */}
          <section className="mt-12">
            <Card className="p-6 md:p-8 bg-gradient-to-r from-orange-600 to-orange-500 text-white border-0 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3" />
              <div className="relative flex flex-col md:flex-row items-center gap-6">
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold mb-2">Looking for the Best Metal Scrap Deals?</h3>
                  <p className="text-orange-100 text-sm">Contact SaiSri today for competitive prices and reliable supply across Hyderabad.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href={`tel:${CONTACT.phoneClean}`}>
                    <Button className="bg-white text-orange-600 hover:bg-orange-50 h-11 px-6 w-full sm:w-auto">
                      <Phone className="w-4 h-4 mr-2" /> Call {CONTACT.phone}
                    </Button>
                  </a>
                  <a href={`mailto:${CONTACT.email}?subject=Metal%20Scrap%20Inquiry&body=Hi%20SaiSri%2C%20I%20am%20interested%20in%20your%20metal%20scrap%20products.%20Please%20share%20details.`}>
                    <Button variant="outline" className="border-white/50 text-white hover:bg-white/10 h-11 px-6 w-full sm:w-auto">
                      <Mail className="w-4 h-4 mr-2" /> Send Inquiry
                    </Button>
                  </a>
                </div>
              </div>
            </Card>
          </section>
        </main>

        <Footer onContactClick={() => setShowContact(true)} />
        <ScrollToTop />
        <FloatingContactBar />
      </div>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        )}
      </AnimatePresence>
    </>
  )
}
