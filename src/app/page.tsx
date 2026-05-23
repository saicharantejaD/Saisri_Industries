'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Phone, MapPin, ChevronRight, Star, Shield, Filter,
  Menu, X, ArrowUp, ChevronDown, Mail, Users, Award, Zap,
  Recycle, Factory, Truck, Clock, CheckCircle2, TrendingUp,
  Navigation, Heart, Share2, Eye, MessageCircle, Globe,
  Package, Tag, Send, User, Building2, ArrowLeft, MessageSquare,
  Warehouse, BarChart3, AlertCircle, Minus, Plus
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

// ============ CONTACT ============
const CONTACT = {
  phone: '+91-9573036012',
  phoneClean: '919573036012',
  email: 'chinnasaisri6@gmail.com',
  address: 'SaiSri Metal Industries, Kukatpally, Hyderabad - 500072, Telangana',
  hours: 'Mon-Sat: 9:00 AM - 7:00 PM',
}

const LOCATIONS = [
  'Hyderabad', 'Secunderabad', 'Mumbai', 'Delhi', 'Chennai',
  'Bangalore', 'Kolkata', 'Pune', 'Ahmedabad', 'Visakhapatnam',
]

// ============ PRODUCT DATA ============
interface Product {
  id: number; name: string; image: string; images: string[]
  price: string; priceNum: number; unit: string; minOrder: string
  location: string; area: string; company: string
  description: string; fullDescription: string
  rating: number; reviews: number; verified: boolean; trustSeal: boolean
  category: string; specifications: { label: string; value: string }[]
  availability: string; stockQty: number; stockUnit: string
  deliveryTime: string; paymentTerms: string; gst: string; brand: string
}

const PRODUCTS: Product[] = [
  {
    id: 1, name: 'Molybdenum Training Scrap', image: '/products/molybdenum-scrap.png',
    images: ['/products/molybdenum-scrap.png', '/products/heavy-scrap.png', '/products/mixed-scrap.png'],
    price: '₹ 3,500', priceNum: 3500, unit: '/ Kg', minOrder: '10 Kg',
    location: 'Hyderabad', area: 'Kukatpally', company: 'Sri Venkateshwara Metals',
    description: 'Molybdenum rod scrap, high melting point, excellent corrosion resistance for recycling.',
    fullDescription: 'Molybdenum rod scrap refers to discarded or leftover molybdenum rods no longer suitable for original applications but recyclable. These scraps retain high melting point, excellent corrosion resistance, and superior strength at elevated temperatures. Carefully sorted and graded for highest quality recycling operations.',
    rating: 4.5, reviews: 23, verified: true, trustSeal: true, category: 'Specialty Metals',
    specifications: [{ label: 'Material', value: 'Molybdenum' }, { label: 'Size', value: '50 mm' }, { label: 'Purity', value: '99.5%' }, { label: 'Form', value: 'Rod Scrap' }],
    availability: 'In Stock', stockQty: 450, stockUnit: 'Kg', deliveryTime: '3-5 Days', paymentTerms: 'Advance / COD', gst: '18%', brand: 'SVM',
  },
  {
    id: 2, name: 'Steel Iron Scrap', image: '/products/steel-scrap.png',
    images: ['/products/steel-scrap.png', '/products/iron-scrap.png', '/products/hms-scrap.png'],
    price: '₹ 32,000', priceNum: 32000, unit: '/ Metric Ton', minOrder: '1 MT',
    location: 'Hyderabad', area: 'Secunderabad', company: 'Hyderabad Steel Traders',
    description: 'High quality steel & iron scrap in bulk. Suitable for recycling & re-rolling mills.',
    fullDescription: 'High quality steel and iron scrap in bulk for industrial buyers. Sourced from demolition sites & manufacturing units across Telangana. Proper sorting, grading, and quality testing. Free from non-ferrous contaminants, meets IS 2062 standards.',
    rating: 4.2, reviews: 45, verified: true, trustSeal: false, category: 'Iron & Steel',
    specifications: [{ label: 'Material', value: 'Steel & Iron' }, { label: 'Grade', value: 'HMS 1 & 2' }, { label: 'Thickness', value: '3mm+' }, { label: 'Form', value: 'Mixed' }],
    availability: 'In Stock', stockQty: 120, stockUnit: 'MT', deliveryTime: '2-4 Days', paymentTerms: 'Advance / RTGS', gst: '18%', brand: 'HST',
  },
  {
    id: 3, name: 'Loose Metal Scrap, A Grade', image: '/products/mixed-scrap.png',
    images: ['/products/mixed-scrap.png', '/products/heavy-scrap.png', '/products/ms-scrap.png'],
    price: '₹ 38,500', priceNum: 38500, unit: '/ Tonne', minOrder: '5 Tonne',
    location: 'Hyderabad', area: 'Balanagar', company: 'SaiSri Metal Industries',
    description: 'Premium A-grade loose metal scrap. Clean, sorted, quality-tested for recycling.',
    fullDescription: 'Premium A-grade loose metal scrap for immediate delivery from Balanagar warehouse. Carefully sorted, cleaned, and quality-tested for industrial recycling. Consistent quality for foundries, steel plants, and recycling units across South India.',
    rating: 4.8, reviews: 67, verified: true, trustSeal: true, category: 'Mixed Metals',
    specifications: [{ label: 'Material', value: 'Mixed Metal' }, { label: 'Grade', value: 'A Grade' }, { label: 'Form', value: 'Loose' }, { label: 'Purity', value: '95%+' }],
    availability: 'In Stock', stockQty: 85, stockUnit: 'Tonnes', deliveryTime: '1-3 Days', paymentTerms: 'Advance / LC', gst: '18%', brand: 'SaiSri',
  },
  {
    id: 4, name: 'Bulk Load HMS Scrap', image: '/products/hms-scrap.png',
    images: ['/products/hms-scrap.png', '/products/steel-scrap.png', '/products/heavy-scrap.png'],
    price: '₹ 35,000', priceNum: 35000, unit: '/ Metric Ton', minOrder: '10 MT',
    location: 'Hyderabad', area: 'Sanathnagar', company: 'AP Metal Scrap Corp',
    description: 'HMS scrap at competitive prices. Sourcing, processing & distributing across Telangana.',
    fullDescription: 'Specializing in HMS scrap trading with most competitive prices. Sourced from ship-breaking yards, industrial demolition, and factory closures. Large stock yards with proper inventory management, handling up to 500 MT/month.',
    rating: 4.3, reviews: 38, verified: true, trustSeal: true, category: 'Iron & Steel',
    specifications: [{ label: 'Material', value: 'HMS 1 & 2' }, { label: 'Grade', value: 'IS 2062' }, { label: 'Thickness', value: '6mm+' }, { label: 'Max Length', value: '1.5m' }],
    availability: 'In Stock', stockQty: 200, stockUnit: 'MT', deliveryTime: '5-7 Days', paymentTerms: 'Advance / RTGS', gst: '18%', brand: 'APM',
  },
  {
    id: 5, name: 'MS Scrap, GI Scrap', image: '/products/ms-scrap.png',
    images: ['/products/ms-scrap.png', '/products/gi-scrap.png', '/products/iron-scrap.png'],
    price: '₹ 28,500', priceNum: 28500, unit: '/ Metric Ton', minOrder: '2 MT',
    location: 'Hyderabad', area: 'Miyapur', company: 'Rajeshwari Scrap Traders',
    description: 'Premium MS & GI scrap in bulk. Timely delivery and competitive pricing.',
    fullDescription: 'Premium MS and GI scrap for industrial buyers. Includes turning scrap, boring scrap, plate cutting, and structural scrap. GI scrap includes galvanized pipes, sheets, and fittings. All material properly sorted and graded.',
    rating: 4.0, reviews: 29, verified: true, trustSeal: false, category: 'Iron & Steel',
    specifications: [{ label: 'Material', value: 'MS / GI' }, { label: 'Type', value: 'Mixed Scrap' }, { label: 'Grade', value: 'Commercial' }, { label: 'Form', value: 'Sheet & Pipe' }],
    availability: 'Low Stock', stockQty: 15, stockUnit: 'MT', deliveryTime: '2-3 Days', paymentTerms: 'COD / Advance', gst: '18%', brand: 'RST',
  },
  {
    id: 6, name: 'TMT Steel Scrap', image: '/products/tmt-scrap.png',
    images: ['/products/tmt-scrap.png', '/products/steel-scrap.png', '/products/iron-scrap.png'],
    price: '₹ 33,000', priceNum: 33000, unit: '/ Metric Ton', minOrder: '1 MT',
    location: 'Hyderabad', area: 'Zamistanpur', company: 'Price Iron Traders',
    description: 'TMT Steel Scrap collected at one call. Best market price guaranteed.',
    fullDescription: 'We collect TMT Steel Scrap at one call from your office, home and factory. Free pickup service with own transport fleet. TMT bars scrap from construction sites, demolished buildings. Weight certificates and proper billing provided.',
    rating: 4.6, reviews: 52, verified: true, trustSeal: true, category: 'Iron & Steel',
    specifications: [{ label: 'Material', value: 'TMT Steel' }, { label: 'Grade', value: 'Fe-500D' }, { label: 'Diameter', value: '8-32mm' }, { label: 'Form', value: 'Bar Scrap' }],
    availability: 'In Stock', stockQty: 75, stockUnit: 'MT', deliveryTime: 'Same Day', paymentTerms: 'Instant Payment', gst: '18%', brand: 'PIT',
  },
  {
    id: 7, name: 'Scrap Cars Buyer', image: '/products/scrap-cars.png',
    images: ['/products/scrap-cars.png', '/products/heavy-scrap.png', '/products/mixed-scrap.png'],
    price: '₹ 45,000', priceNum: 45000, unit: '/ Unit', minOrder: '1 Unit',
    location: 'Hyderabad', area: 'Ameerpet', company: 'SaiSri Auto Scrap',
    description: 'All types of scrap cars. Best prices with free pickup across Hyderabad.',
    fullDescription: 'All types of scrap cars at best prices in Hyderabad. Free pickup with own towing vehicles. RTO deregistration assistance. Eco-friendly disposal per CPCB guidelines. Cash payment on spot, no hidden charges.',
    rating: 4.1, reviews: 18, verified: true, trustSeal: false, category: 'Vehicle Scrap',
    specifications: [{ label: 'Type', value: 'ELV Vehicles' }, { label: 'Service', value: 'Free Pickup' }, { label: 'Documentation', value: 'RTO Help' }, { label: 'Payment', value: 'Instant Cash' }],
    availability: 'Available 24/7', stockQty: 30, stockUnit: 'Units', deliveryTime: 'Same Day', paymentTerms: 'Cash on Pickup', gst: '18%', brand: 'SaiSri Auto',
  },
  {
    id: 8, name: 'GI Scrap', image: '/products/gi-scrap.png',
    images: ['/products/gi-scrap.png', '/products/ms-scrap.png', '/products/steel-scrap.png'],
    price: '₹ 30,000', priceNum: 30000, unit: '/ Metric Ton', minOrder: '5 MT',
    location: 'Hyderabad', area: 'KPHB Colony', company: 'Scrap Vendor',
    description: 'Quality GI scrap. Registered with Govt. of Telangana, leading scrap dealer.',
    fullDescription: 'Registered company with Government of Telangana. Leading dealer of quality GI scrap - pipes, sheets, channels, and angles. Free from corrosion and non-metallic impurities. Serving re-rolling mills, foundries across Telangana & AP.',
    rating: 4.4, reviews: 41, verified: true, trustSeal: true, category: 'Iron & Steel',
    specifications: [{ label: 'Material', value: 'Galvanized Iron' }, { label: 'Type', value: 'Pipe & Sheet' }, { label: 'Zinc Coat', value: '80-120 GSM' }, { label: 'Condition', value: 'Clean' }],
    availability: 'In Stock', stockQty: 55, stockUnit: 'MT', deliveryTime: '3-5 Days', paymentTerms: 'Advance / COD', gst: '18%', brand: 'SV',
  },
  {
    id: 9, name: 'Heavy Metal Scraps', image: '/products/heavy-scrap.png',
    images: ['/products/heavy-scrap.png', '/products/hms-scrap.png', '/products/steel-scrap.png'],
    price: '₹ 26,000', priceNum: 26000, unit: '/ Metric Ton', minOrder: '5 MT',
    location: 'Hyderabad', area: 'Uppal', company: 'Lakshmi Metal Works',
    description: 'Heavy industrial metal scrap - machinery parts, equipment, structural steel.',
    fullDescription: 'Heavy industrial metal scrap including machinery parts, equipment, structural steel, and plant & machinery from factory closures. Doorstep pickup with best rates. Own fleet of trucks and cranes for safe pickup.',
    rating: 4.2, reviews: 33, verified: false, trustSeal: false, category: 'Heavy Metals',
    specifications: [{ label: 'Material', value: 'Heavy Metal Mix' }, { label: 'Weight', value: '500+ Kg pcs' }, { label: 'Source', value: 'Industrial' }, { label: 'Form', value: 'Machinery Parts' }],
    availability: 'In Stock', stockQty: 40, stockUnit: 'MT', deliveryTime: '5-7 Days', paymentTerms: 'Advance Only', gst: '18%', brand: 'LMW',
  },
  {
    id: 10, name: 'Iron Scrap', image: '/products/iron-scrap.png',
    images: ['/products/iron-scrap.png', '/products/steel-scrap.png', '/products/ms-scrap.png'],
    price: '₹ 2,800', priceNum: 2800, unit: '/ Kg', minOrder: '50 Kg',
    location: 'Hyderabad', area: 'Jeedimetla', company: 'SaiSri Iron & Steel',
    description: 'Premium iron scrap - cast iron, wrought iron, pig iron for foundries & steel plants.',
    fullDescription: 'Premium iron scrap in various grades for foundries, steel plants, and recycling units. Cast iron, wrought iron, and pig iron scrap from reliable sources. High iron content, minimal impurities, consistent quality. Large inventory for uninterrupted supply.',
    rating: 4.7, reviews: 56, verified: true, trustSeal: true, category: 'Iron & Steel',
    specifications: [{ label: 'Material', value: 'Cast/Wrought Iron' }, { label: 'Fe Content', value: '92%+' }, { label: 'Grade', value: 'Foundry' }, { label: 'Form', value: 'Block & Plate' }],
    availability: 'In Stock', stockQty: 2000, stockUnit: 'Kg', deliveryTime: '2-4 Days', paymentTerms: 'Advance / COD', gst: '18%', brand: 'SaiSri',
  },
  {
    id: 11, name: 'Aluminium Scrap', image: '/products/aluminium-scrap.png',
    images: ['/products/aluminium-scrap.png', '/products/copper-scrap.png', '/products/mixed-scrap.png'],
    price: '₹ 165', priceNum: 165, unit: '/ Kg', minOrder: '100 Kg',
    location: 'Hyderabad', area: 'Nacharam', company: 'Aluminium Traders Hyderabad',
    description: 'High-grade aluminium scrap - extrusion, casting, alloy wheels. Clean & sorted.',
    fullDescription: 'High-grade aluminium scrap including extrusion, casting, alloy wheels, and profiles. Categorized into alloys (6061, 6063, LM6, LM25) for precise matching. Spectro analysis reports available.',
    rating: 4.5, reviews: 37, verified: true, trustSeal: true, category: 'Non-Ferrous',
    specifications: [{ label: 'Material', value: 'Aluminium' }, { label: 'Alloy', value: '6061/6063' }, { label: 'Purity', value: '98%+' }, { label: 'Form', value: 'Extrusion/Casting' }],
    availability: 'In Stock', stockQty: 800, stockUnit: 'Kg', deliveryTime: '3-5 Days', paymentTerms: 'Advance / LC', gst: '18%', brand: 'ATH',
  },
  {
    id: 12, name: 'Copper Scrap', image: '/products/copper-scrap.png',
    images: ['/products/copper-scrap.png', '/products/aluminium-scrap.png', '/products/molybdenum-scrap.png'],
    price: '₹ 730', priceNum: 730, unit: '/ Kg', minOrder: '50 Kg',
    location: 'Hyderabad', area: 'Moula Ali', company: 'Copper Metal Solutions',
    description: 'Premium copper scrap - bare bright, birch cliff, candy grades. Best prices.',
    fullDescription: 'Premium copper scrap including bare bright, birch cliff, and candy grades. Best prices for copper wire, pipes, and industrial scrap. Sourced from electrical contractors, demolition projects. Industry-standard grading: Bare bright (99.9% Cu), Birch Cliff (94-96%), Candy (88-90%).',
    rating: 4.9, reviews: 72, verified: true, trustSeal: true, category: 'Non-Ferrous',
    specifications: [{ label: 'Material', value: 'Copper' }, { label: 'Grade', value: 'Bare Bright/Birch' }, { label: 'Cu Content', value: '94-99.9%' }, { label: 'Form', value: 'Wire/Pipe' }],
    availability: 'In Stock', stockQty: 600, stockUnit: 'Kg', deliveryTime: '2-3 Days', paymentTerms: 'Advance Only', gst: '18%', brand: 'CMS',
  },
]

const CATEGORIES = [
  { name: 'Iron & Steel', count: 5, icon: '🔩', keywords: ['iron', 'steel', 'ms', 'gi', 'hms', 'tmt'] },
  { name: 'Non-Ferrous', count: 2, icon: '🪙', keywords: ['copper', 'aluminium', 'non-ferrous'] },
  { name: 'Specialty Metals', count: 1, icon: '⚙️', keywords: ['molybdenum', 'specialty'] },
  { name: 'Vehicle Scrap', count: 1, icon: '🚗', keywords: ['vehicle', 'car', 'auto'] },
  { name: 'Heavy Metals', count: 1, icon: '🏭', keywords: ['heavy'] },
  { name: 'Mixed Metals', count: 2, icon: '♻️', keywords: ['mixed', 'loose', 'metal scrap'] },
]

const NAV_CATEGORIES = ['All Categories', 'Iron & Steel', 'Non-Ferrous', 'Specialty Metals', 'Vehicle Scrap', 'Heavy Metals', 'Mixed Metals']

// ============ HELPERS ============
function getStockColor(qty: number) {
  if (qty <= 15) return 'text-red-600 bg-red-50'
  if (qty <= 50) return 'text-amber-600 bg-amber-50'
  return 'text-green-600 bg-green-50'
}
function getStockLabel(qty: number) {
  if (qty <= 15) return 'Low Stock'
  if (qty <= 50) return 'Limited Stock'
  return 'In Stock'
}

// ============ LOADING SCREEN ============
function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [currentText, setCurrentText] = useState(0)
  const texts = ['Loading Metal Scrap Listings...', 'Connecting Suppliers...', 'Fetching Latest Prices...', 'Preparing SaiSri Marketplace...']
  useEffect(() => {
    const i = setInterval(() => setProgress(p => { if (p >= 100) { clearInterval(i); setTimeout(onComplete, 500); return 100 } return p + 2 }), 50)
    return () => clearInterval(i)
  }, [onComplete])
  useEffect(() => {
    const t = setInterval(() => setCurrentText(p => (p + 1) % texts.length), 1500)
    return () => clearInterval(t)
  }, [texts.length])
  const particles = Array.from({ length: 30 }, (_, i) => ({ id: i, left: Math.random() * 100, size: Math.random() * 8 + 3, dur: Math.random() * 6 + 4, delay: Math.random() * 5, color: ['#ea580c', '#f97316', '#fb923c', '#fdba74', '#c2410c'][Math.floor(Math.random() * 5)] }))
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-orange-950 overflow-hidden">
      {particles.map(p => <div key={p.id} className="particle absolute rounded-full opacity-20" style={{ left: `${p.left}%`, width: p.size, height: p.size, backgroundColor: p.color, animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s` }} />)}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl glow-effect" />
      <div className="relative flex flex-col items-center gap-8">
        <div className="relative" style={{ perspective: '800px' }}>
          <div className="loading-cube loading-pulse relative w-32 h-32 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-2xl">
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/20 to-transparent" />
            <img src="/saisri-logo.png" alt="SaiSri" className="w-20 h-20 object-contain drop-shadow-2xl" />
          </div>
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="text-center">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-orange-400 via-orange-300 to-amber-400 bg-clip-text text-transparent">SaiSri</h1>
          <p className="text-orange-200/60 text-sm mt-2 tracking-widest uppercase">Metal Scrap Marketplace</p>
        </motion.div>
        <AnimatePresence mode="wait"><motion.p key={currentText} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-orange-200/80 text-sm">{texts[currentText]}</motion.p></AnimatePresence>
        <div className="w-64 h-1.5 bg-gray-700 rounded-full overflow-hidden"><motion.div className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full relative" style={{ width: `${progress}%` }}><div className="absolute inset-0 shimmer-bg" /></motion.div></div>
        <p className="text-gray-500 text-xs">{progress}%</p>
      </div>
    </div>
  )
}

// ============ INQUIRY MODAL ============
function InquiryModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', qty: product.minOrder, msg: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Inquiry: ${product.name}`)
    const body = encodeURIComponent(`Hi SaiSri,\n\nI am interested in: ${product.name}\nPrice: ${product.price}${product.unit}\nQuantity Needed: ${form.qty}\n\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\n\nMessage: ${form.msg || 'Please share pricing and availability details.'}\n\nThank you.`)
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
    setSent(true)
    setTimeout(onClose, 2500)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
      <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }} className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden" onClick={e => e.stopPropagation()}>
        {sent ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center"><CheckCircle2 className="w-8 h-8 text-green-600" /></div>
            <h3 className="text-lg font-bold text-gray-900">Inquiry Sent!</h3>
            <p className="text-sm text-gray-500">Your email client has opened with the inquiry for <strong>{product.name}</strong>.</p>
          </div>
        ) : (
          <>
            <div className="bg-orange-600 p-4 text-white">
              <h3 className="font-bold text-lg">Send Inquiry</h3>
              <p className="text-orange-100 text-xs mt-1">{product.name} — {product.price}{product.unit}</p>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-3">
              <Input required placeholder="Your Name *" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className="h-10" />
              <Input required placeholder="Phone Number *" type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} className="h-10" />
              <Input placeholder="Email (optional)" type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} className="h-10" />
              <Input placeholder={`Quantity (${product.minOrder} min)`} value={form.qty} onChange={e => setForm(p => ({ ...p, qty: e.target.value }))} className="h-10" />
              <textarea placeholder="Additional message (optional)" value={form.msg} onChange={e => setForm(p => ({ ...p, msg: e.target.value }))}
                className="w-full rounded-md border border-gray-200 p-2.5 text-sm resize-none h-20 focus:outline-none focus:ring-2 focus:ring-orange-500" />
              <div className="flex gap-2 pt-1">
                <Button type="submit" className="flex-1 bg-orange-600 hover:bg-orange-700 text-white h-10"><Send className="w-4 h-4 mr-1.5" /> Send via Email</Button>
                <Button type="button" variant="outline" onClick={onClose} className="h-10 px-4">Cancel</Button>
              </div>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  )
}

// ============ PRODUCT DETAIL MODAL ============
function ProductDetailModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const [activeImg, setActiveImg] = useState(0)
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const [wishlist, setWishlist] = useState(false)
  const [qty, setQty] = useState(1)

  const handleCall = () => { window.location.href = `tel:${CONTACT.phoneClean}` }
  const handleWhatsApp = () => {
    const msg = encodeURIComponent(`Hi, I'm interested in "${product.name}" (${product.price}${product.unit}). Qty: ${qty} ${product.stockUnit}. Please share details.`)
    window.open(`https://wa.me/${CONTACT.phoneClean}?text=${msg}`, '_blank')
  }
  const handleEmail = () => {
    const subject = encodeURIComponent(`Inquiry for ${product.name}`)
    const body = encodeURIComponent(`Hi SaiSri,\n\nProduct: ${product.name}\nPrice: ${product.price}${product.unit}\nQuantity: ${qty} ${product.stockUnit}\n\nPlease provide availability and bulk pricing.\n\nThank you.`)
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
  }

  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto" onClick={onClose}>
        <motion.div initial={{ scale: 0.9, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 40 }} className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full my-8 overflow-hidden" onClick={e => e.stopPropagation()}>
          <div className="flex items-center justify-between p-4 border-b bg-gray-50">
            <button onClick={onClose} className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"><ArrowLeft className="w-4 h-4" /> Back</button>
            <div className="flex items-center gap-2">
              <button onClick={() => setWishlist(!wishlist)} className={`p-2 rounded-full transition-colors ${wishlist ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-400 hover:text-red-400'}`}><Heart className={`w-4 h-4 ${wishlist ? 'fill-red-500' : ''}`} /></button>
              <button onClick={async () => { await navigator.clipboard.writeText(`${product.name} - ${product.price}${product.unit} | SaiSri | ${CONTACT.phone}`) }} className="p-2 rounded-full bg-gray-100 text-gray-400 hover:text-orange-500 transition-colors"><Share2 className="w-4 h-4" /></button>
            </div>
          </div>
          <div className="md:flex">
            <div className="md:w-1/2 p-4 space-y-3">
              <div className="relative aspect-[4/3] bg-gray-50 rounded-xl overflow-hidden">
                <AnimatePresence mode="wait"><motion.img key={activeImg} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} src={product.images[activeImg]} alt={product.name} className="w-full h-full object-cover" /></AnimatePresence>
                {product.trustSeal && <Badge className="absolute top-3 left-3 bg-green-600 text-white text-[10px] gap-1"><Shield className="w-3 h-3" /> TrustSEAL</Badge>}
                <Badge className={`absolute bottom-3 left-3 text-[10px] font-semibold ${getStockColor(product.stockQty)}`}>{getStockLabel(product.stockQty)}: {product.stockQty} {product.stockUnit}</Badge>
              </div>
              <div className="flex gap-2">{product.images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)} className={`w-20 h-16 rounded-lg overflow-hidden border-2 transition-all ${activeImg === i ? 'border-orange-500 shadow-md' : 'border-gray-200 hover:border-gray-300'}`}><img src={img} alt="" className="w-full h-full object-cover" /></button>
              ))}</div>
            </div>
            <div className="md:w-1/2 p-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="flex items-center gap-2"><Building2 className="w-4 h-4 text-orange-500" /><span className="text-sm text-gray-500">{product.company}</span>{product.verified && <Badge className="bg-blue-600 text-white text-[10px] gap-0.5"><CheckCircle2 className="w-2.5 h-2.5" /> Verified</Badge>}</div>
              <h2 className="text-xl font-bold text-gray-900">{product.name}</h2>
              <div className="flex items-baseline gap-1"><span className="text-3xl font-extrabold text-orange-600">{product.price}</span><span className="text-sm text-gray-400">{product.unit}</span></div>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-1.5 text-xs text-gray-600"><Package className="w-3.5 h-3.5 text-orange-400" /> Min: <strong>{product.minOrder}</strong></div>
                <div className="flex items-center gap-1.5 text-xs text-gray-600"><MapPin className="w-3.5 h-3.5 text-orange-400" /> {product.area}</div>
                <div className="flex items-center gap-1.5 text-xs"><Warehouse className="w-3.5 h-3.5 text-orange-400" /> <span className={`font-semibold ${getStockColor(product.stockQty)}`}>{product.stockQty} {product.stockUnit} left</span></div>
                <div className="flex items-center gap-1.5 text-xs text-gray-600"><Truck className="w-3.5 h-3.5 text-orange-400" /> {product.deliveryTime}</div>
                <div className="flex items-center gap-1.5 text-xs text-gray-600"><Clock className="w-3.5 h-3.5 text-orange-400" /> {product.paymentTerms}</div>
                <div className="flex items-center gap-1.5 text-xs text-gray-600"><Tag className="w-3.5 h-3.5 text-orange-400" /> GST: {product.gst}</div>
              </div>
              <div className="flex items-center gap-2"><div className="flex gap-0.5">{Array.from({ length: 5 }, (_, i) => <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />)}</div><span className="text-sm text-gray-500">{product.rating} ({product.reviews})</span></div>
              <p className="text-sm text-gray-600 leading-relaxed">{product.fullDescription}</p>
              <div><h4 className="font-semibold text-sm mb-2 flex items-center gap-1.5"><Tag className="w-4 h-4 text-orange-500" /> Specifications</h4>
                <div className="bg-gray-50 rounded-lg divide-y">{product.specifications.map(s => <div key={s.label} className="flex justify-between px-3 py-2"><span className="text-xs text-gray-500">{s.label}</span><span className="text-xs font-medium">{s.value}</span></div>)}<div className="flex justify-between px-3 py-2"><span className="text-xs text-gray-500">Payment</span><span className="text-xs font-medium">{product.paymentTerms}</span></div><div className="flex justify-between px-3 py-2"><span className="text-xs text-gray-500">Brand / Code</span><span className="text-xs font-medium">{product.brand}</span></div></div>
              </div>
              {/* Quantity Selector */}
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-500">Quantity:</span>
                <div className="flex items-center border rounded-lg">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-2.5 py-1.5 hover:bg-gray-100"><Minus className="w-3.5 h-3.5" /></button>
                  <span className="px-3 text-sm font-medium border-x">{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stockQty, q + 1))} className="px-2.5 py-1.5 hover:bg-gray-100"><Plus className="w-3.5 h-3.5" /></button>
                </div>
                <span className="text-xs text-gray-400">{product.stockUnit}</span>
              </div>
              <div className="space-y-2 pt-1">
                <div className="flex gap-2"><Button onClick={handleCall} className="flex-1 bg-orange-600 hover:bg-orange-700 text-white h-11"><Phone className="w-4 h-4 mr-2" /> Call Now</Button><Button onClick={handleWhatsApp} className="flex-1 bg-green-600 hover:bg-green-700 text-white h-11"><MessageSquare className="w-4 h-4 mr-2" /> WhatsApp</Button></div>
                <div className="flex gap-2"><Button onClick={handleEmail} variant="outline" className="flex-1 border-orange-200 text-orange-600 hover:bg-orange-50 h-11"><Mail className="w-4 h-4 mr-2" /> Email</Button><Button onClick={() => setInquiryOpen(true)} variant="outline" className="flex-1 border-gray-200 text-gray-700 hover:bg-gray-50 h-11"><MessageCircle className="w-4 h-4 mr-2" /> Inquiry</Button></div>
              </div>
              <div className="bg-orange-50 rounded-xl p-4 space-y-1.5">
                <h4 className="font-semibold text-sm text-orange-800">Contact SaiSri</h4>
                <a href={`tel:${CONTACT.phoneClean}`} className="flex items-center gap-2 text-xs hover:text-orange-600"><Phone className="w-3.5 h-3.5 text-orange-500" /> {CONTACT.phone}</a>
                <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 text-xs hover:text-orange-600"><Mail className="w-3.5 h-3.5 text-orange-500" /> {CONTACT.email}</a>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
      <AnimatePresence>{inquiryOpen && <InquiryModal product={product} onClose={() => setInquiryOpen(false)} />}</AnimatePresence>
    </>
  )
}

// ============ 3D PRODUCT CARD ============
function ProductCard3D({ product, index, onOpen, wishlist, onToggleWishlist }: {
  product: Product; index: number; onOpen: () => void; wishlist: boolean; onToggleWishlist: () => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [rot, setRot] = useState({ x: 0, y: 0 })
  const [hover, setHover] = useState(false)
  const [inquiryModal, setInquiryModal] = useState(false)
  const [messageModal, setMessageModal] = useState(false)
  const [messageText, setMessageText] = useState('')
  const [messageSent, setMessageSent] = useState(false)
  const [shareToast, setShareToast] = useState(false)

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const r = cardRef.current.getBoundingClientRect()
    setRot({ x: ((e.clientY - r.top - r.height / 2) / (r.height / 2)) * -6, y: ((e.clientX - r.left - r.width / 2) / (r.width / 2)) * 6 })
  }, [])

  const stop = (e: React.MouseEvent) => { e.stopPropagation(); e.preventDefault() }

  const handleCall = (e: React.MouseEvent) => {
    stop(e)
    window.location.href = `tel:${CONTACT.phoneClean}`
  }
  const handleInquiry = (e: React.MouseEvent) => { stop(e); setInquiryModal(true) }
  const handleMessage = (e: React.MouseEvent) => { stop(e); setMessageModal(true); setMessageSent(false); setMessageText('') }
  const handleWhatsApp = (e: React.MouseEvent) => {
    stop(e)
    const msg = encodeURIComponent(`Hi, I'm interested in "${product.name}" (${product.price}${product.unit}) on SaiSri.`)
    window.open(`https://wa.me/${CONTACT.phoneClean}?text=${msg}`, '_blank')
  }
  const handleShare = async (e: React.MouseEvent) => {
    stop(e)
    if (navigator.share) {
      try { await navigator.share({ title: product.name, text: `${product.name} - ${product.price}${product.unit} | SaiSri`, url: window.location.href }) } catch { /* user cancelled */ }
    } else {
      await navigator.clipboard.writeText(`${product.name} - ${product.price}${product.unit} | SaiSri | ${CONTACT.phone}`)
      setShareToast(true)
      setTimeout(() => setShareToast(false), 2000)
    }
  }
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Message: ${product.name}`)
    const body = encodeURIComponent(`Hi SaiSri,\n\nProduct: ${product.name}\nPrice: ${product.price}${product.unit}\n\nMessage: ${messageText || 'I would like to know more about this product.'}\n\nPlease contact me at your earliest convenience.\n\nThank you.`)
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
    setMessageSent(true)
    setTimeout(() => setMessageModal(false), 2000)
  }

  const stockColor = getStockColor(product.stockQty)

  return (
    <>
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.07, ease: [0.23, 1, 0.32, 1] }} className="card-3d" ref={cardRef} onMouseMove={onMove} onMouseEnter={() => setHover(true)} onMouseLeave={() => { setRot({ x: 0, y: 0 }); setHover(false) }}>
        <div className="card-3d-inner card-shine bg-white rounded-xl border border-gray-100 overflow-hidden cursor-pointer group"
          style={{ transform: hover ? `perspective(1000px) rotateX(${rot.x}deg) rotateY(${rot.y}deg) scale3d(1.02,1.02,1.02)` : 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)' }}
          onClick={onOpen}>
          {/* Image */}
          <div className="relative product-img-wrapper aspect-[4/3] bg-gray-50">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute top-2.5 left-2.5 flex gap-1.5 flex-wrap">
              {product.trustSeal && <Badge className="bg-green-600 text-white text-[9px] px-1.5 py-0.5 gap-0.5 shadow"><Shield className="w-2.5 h-2.5" /> TrustSEAL</Badge>}
              {product.verified && <Badge className="bg-blue-600 text-white text-[9px] px-1.5 py-0.5 gap-0.5 shadow"><CheckCircle2 className="w-2.5 h-2.5" /> Verified</Badge>}
            </div>
            {/* Stock Badge */}
            <Badge className={`absolute top-2.5 right-2.5 text-[9px] font-semibold ${stockColor}`}>{getStockLabel(product.stockQty)}</Badge>
            {/* Hover Actions */}
            <div className="absolute bottom-2.5 right-2.5 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
              <button onClick={(e) => { stop(e); onToggleWishlist() }} className={`w-7 h-7 rounded-full flex items-center justify-center shadow transition-colors ${wishlist ? 'bg-red-500 text-white' : 'bg-white/90 hover:bg-red-500 hover:text-white'}`}><Heart className={`w-3.5 h-3.5 ${wishlist ? 'fill-white' : ''}`} /></button>
              <button onClick={handleShare} className="w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow hover:bg-orange-500 hover:text-white transition-colors"><Share2 className="w-3.5 h-3.5" /></button>
              <button onClick={(e) => { stop(e); onOpen() }} className="w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shadow hover:bg-orange-500 hover:text-white transition-colors"><Eye className="w-3.5 h-3.5" /></button>
            </div>
            <Badge variant="secondary" className="absolute bottom-2.5 left-2.5 text-[9px] bg-white/90 backdrop-blur-sm shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">{product.category}</Badge>
          </div>
          {/* Info */}
          <div className="p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1"><Factory className="w-3 h-3 text-orange-500 flex-shrink-0" /><span className="text-[10px] text-gray-500 truncate">{product.company}</span></div>
              {product.verified && <CheckCircle2 className="w-3 h-3 text-blue-500" />}
            </div>
            <h3 className="font-semibold text-gray-900 text-sm leading-tight line-clamp-2 group-hover:text-orange-600 transition-colors">{product.name}</h3>
            <div className="flex items-baseline gap-0.5"><span className="text-lg font-bold text-orange-600">{product.price}</span><span className="text-[10px] text-gray-400">{product.unit}</span></div>
            {/* Stock Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px]"><span className="text-gray-400">Stock: {product.stockQty} {product.stockUnit}</span><span className={`font-semibold ${stockColor.split(' ')[0]}`}>{getStockLabel(product.stockQty)}</span></div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden"><div className={`h-full rounded-full transition-all ${product.stockQty <= 15 ? 'bg-red-500' : product.stockQty <= 50 ? 'bg-amber-500' : 'bg-green-500'}`} style={{ width: `${Math.min(100, (product.stockQty / 2000) * 100)}%` }} /></div>
            </div>
            <div className="flex items-center gap-2 text-[10px] text-gray-400">
              <span className="flex items-center gap-0.5"><Package className="w-3 h-3" /> Min: {product.minOrder}</span>
              <span className="flex items-center gap-0.5"><Truck className="w-3 h-3" /> {product.deliveryTime}</span>
            </div>
            <p className="text-[10px] text-gray-500 line-clamp-2 leading-relaxed">{product.description}</p>
            <div className="flex items-center gap-1.5">
              <div className="flex gap-px">{Array.from({ length: 5 }, (_, i) => <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />)}</div>
              <span className="text-[10px] text-gray-400">{product.rating} ({product.reviews})</span>
            </div>
            <div className="flex items-center gap-1 text-gray-400"><MapPin className="w-3 h-3 text-orange-400" /><span className="text-[10px]">{product.area}, {product.location}</span></div>
            {/* Working Buttons */}
            <div className="flex gap-1.5 pt-1">
              <Button onClick={handleCall} className="flex-1 bg-orange-600 hover:bg-orange-700 text-white text-[10px] h-8 px-2 rounded-lg shadow-sm hover:shadow-md transition-all"><Phone className="w-3 h-3 mr-1" /> Call Now</Button>
              <Button onClick={handleInquiry} variant="outline" className="flex-1 border-orange-200 text-orange-600 hover:bg-orange-50 text-[10px] h-8 px-2 rounded-lg shadow-sm hover:shadow-md transition-all"><Mail className="w-3 h-3 mr-1" /> Inquiry</Button>
            </div>
            <div className="flex gap-1.5">
              <Button onClick={handleMessage} variant="outline" className="flex-1 border-blue-200 text-blue-600 hover:bg-blue-50 text-[10px] h-8 px-2 rounded-lg shadow-sm hover:shadow-md transition-all"><MessageCircle className="w-3 h-3 mr-1" /> Message</Button>
              <Button onClick={handleWhatsApp} className="flex-1 bg-green-600 hover:bg-green-700 text-white text-[10px] h-8 px-2 rounded-lg shadow-sm hover:shadow-md transition-all"><MessageSquare className="w-3 h-3 mr-1" /> WhatsApp</Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Share Toast */}
      <AnimatePresence>{shareToast && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white text-sm px-4 py-2.5 rounded-lg shadow-xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-green-400" /> Link copied to clipboard!
        </motion.div>
      )}</AnimatePresence>

      {/* Inquiry Modal */}
      <AnimatePresence>{inquiryModal && <InquiryModal product={product} onClose={() => setInquiryModal(false)} />}</AnimatePresence>

      {/* Message Modal */}
      <AnimatePresence>{messageModal && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setMessageModal(false)}>
          <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }} className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden" onClick={e => e.stopPropagation()}>
            {messageSent ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center"><CheckCircle2 className="w-8 h-8 text-green-600" /></div>
                <h3 className="text-lg font-bold text-gray-900">Message Sent!</h3>
                <p className="text-sm text-gray-500">Your message about <strong>{product.name}</strong> has been sent to SaiSri.</p>
              </div>
            ) : (
              <>
                <div className="bg-blue-600 p-4 text-white">
                  <h3 className="font-bold text-lg flex items-center gap-2"><MessageCircle className="w-5 h-5" /> Send Message</h3>
                  <p className="text-blue-100 text-xs mt-1">{product.name} — {product.price}{product.unit}</p>
                </div>
                <form onSubmit={handleSendMessage} className="p-5 space-y-3">
                  <div className="bg-gray-50 rounded-lg p-3 space-y-1">
                    <p className="text-xs text-gray-500">To: <strong className="text-gray-700">SaiSri Metal Industries</strong></p>
                    <p className="text-xs text-gray-500">Phone: <strong className="text-gray-700">{CONTACT.phone}</strong></p>
                  </div>
                  <textarea placeholder={`Write your message about ${product.name}...`} value={messageText} onChange={e => setMessageText(e.target.value)} autoFocus
                    className="w-full rounded-md border border-gray-200 p-3 text-sm resize-none h-28 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  <div className="flex gap-2 pt-1">
                    <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white h-10 rounded-lg"><Send className="w-4 h-4 mr-1.5" /> Send Message</Button>
                    <Button type="button" variant="outline" onClick={() => setMessageModal(false)} className="h-10 px-4 rounded-lg">Cancel</Button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}</AnimatePresence>
    </>
  )
}

// ============ HEADER ============
function Header({ onContactClick, selectedCategory, onSelectCategory, searchQuery, onSearchChange, selectedLocation, onLocationChange }: {
  onContactClick: () => void; selectedCategory: string; onSelectCategory: (c: string) => void
  searchQuery: string; onSearchChange: (q: string) => void; selectedLocation: string; onLocationChange: (l: string) => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [locOpen, setLocOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const locRef = useRef<HTMLDivElement>(null)

  useEffect(() => { const h = () => setScrolled(window.scrollY > 20); window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h) }, [])
  useEffect(() => {
    const h = (e: MouseEvent) => { if (locRef.current && !locRef.current.contains(e.target as Node)) setLocOpen(false) }
    document.addEventListener('mousedown', h); return () => document.removeEventListener('mousedown', h)
  }, [])

  return (
    <header className={`sticky top-0 z-40 transition-all ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white shadow-sm'}`}>
      <div className="bg-gradient-to-r from-orange-600 to-orange-500 text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a href={`tel:${CONTACT.phoneClean}`} className="flex items-center gap-1 hover:underline"><Phone className="w-3 h-3" /> {CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`} className="hidden sm:flex items-center gap-1 hover:underline"><Mail className="w-3 h-3" /> {CONTACT.email}</a>
          </div>
          <div className="flex items-center gap-3"><button onClick={onContactClick} className="hover:underline">Contact Us</button><span className="hidden sm:inline">|</span><Globe className="w-3 h-3 hidden sm:inline" /></div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 flex-shrink-0">
            <img src="/saisri-logo.png" alt="SaiSri" className="w-9 h-9 object-contain" />
            <div><h1 className="text-lg font-extrabold text-gray-900 leading-none">Sai<span className="text-orange-600">Sri</span></h1><p className="text-[8px] text-gray-400 tracking-wider uppercase">Metal Scrap Marketplace</p></div>
          </div>
          {/* Search */}
          <div className="flex-1 max-w-2xl mx-auto hidden md:flex">
            <div className="relative flex flex-1">
              {/* Location Selector */}
              <div ref={locRef} className="relative">
                <button onClick={() => setLocOpen(!locOpen)} className="flex items-center bg-gray-50 border border-r-0 border-gray-200 rounded-l-lg px-3 h-10 gap-1.5 hover:bg-gray-100 transition-colors">
                  <MapPin className="w-3.5 h-3.5 text-orange-500" />
                  <span className="text-xs text-gray-700 max-w-[80px] truncate">{selectedLocation}</span>
                  <ChevronDown className={`w-3 h-3 text-gray-400 transition-transform ${locOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>{locOpen && (
                  <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-xl border z-50 max-h-64 overflow-y-auto custom-scrollbar">
                    {LOCATIONS.map(loc => (
                      <button key={loc} onClick={() => { onLocationChange(loc); setLocOpen(false) }}
                        className={`w-full text-left px-3 py-2 text-xs hover:bg-orange-50 hover:text-orange-600 transition-colors ${selectedLocation === loc ? 'bg-orange-50 text-orange-600 font-semibold' : 'text-gray-600'}`}>
                        <MapPin className="w-3 h-3 inline mr-1.5" />{loc}
                      </button>
                    ))}
                  </motion.div>
                )}</AnimatePresence>
              </div>
              <Input value={searchQuery} onChange={e => onSearchChange(e.target.value)} placeholder="Search Metal Scrap, Iron Scrap, Copper..."
                className="rounded-l-none rounded-r-none border-gray-200 focus-visible:ring-orange-500 h-10 text-sm" />
              <Button className="bg-orange-600 hover:bg-orange-700 rounded-l-none rounded-r-lg px-5 h-10"><Search className="w-4 h-4" /></Button>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button onClick={onContactClick} size="sm" className="hidden lg:flex gap-1 text-xs bg-orange-600 hover:bg-orange-700 h-8"><Phone className="w-3 h-3" /> Contact</Button>
            <button className="md:hidden p-2 text-gray-600" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}</button>
          </div>
        </div>
        {/* Mobile */}
        {menuOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="md:hidden mt-3 pb-2 space-y-2">
            <div className="flex"><Input value={searchQuery} onChange={e => onSearchChange(e.target.value)} placeholder="Search..." className="rounded-r-none border-gray-200 text-sm" /><Button className="bg-orange-600 rounded-l-none px-4"><Search className="w-4 h-4" /></Button></div>
            <div className="flex gap-1.5 flex-wrap">{LOCATIONS.map(l => <button key={l} onClick={() => onLocationChange(l)} className={`px-2.5 py-1 rounded text-[10px] ${selectedLocation === l ? 'bg-orange-600 text-white' : 'bg-gray-100 text-gray-600'}`}>{l}</button>)}</div>
            <a href={`tel:${CONTACT.phoneClean}`} className="block"><Button className="w-full bg-orange-600 text-white text-xs h-9"><Phone className="w-3 h-3 mr-1.5" /> {CONTACT.phone}</Button></a>
            <Button onClick={onContactClick} className="w-full bg-green-600 text-white text-xs h-9"><MessageSquare className="w-3 h-3 mr-1.5" /> Contact / WhatsApp</Button>
          </motion.div>
        )}
      </div>
      <div className="border-t border-gray-100 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex items-center gap-1 overflow-x-auto custom-scrollbar py-2">
            {NAV_CATEGORIES.map((c, i) => (
              <button key={c} onClick={() => onSelectCategory(i === 0 ? '' : c)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${(i === 0 && !selectedCategory) || selectedCategory === c ? 'bg-orange-600 text-white' : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600'}`}>{c}</button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}

// ============ HERO ============
function HeroBanner({ selectedLocation }: { selectedLocation: string }) {
  return (
    <section className="relative overflow-hidden">
      {/* Hero Image */}
      <div className="absolute inset-0">
        <img src="/hero-iron-tools.png" alt="Iron Tools & Metal Scrap" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-gray-900/40" />
      </div>
      {Array.from({ length: 10 }, (_, i) => <div key={i} className="particle absolute rounded-full bg-orange-500/10" style={{ left: `${Math.random() * 100}%`, width: Math.random() * 6 + 2, height: Math.random() * 6 + 2, animationDuration: `${Math.random() * 8 + 5}s`, animationDelay: `${Math.random() * 5}s` }} />)}
      <div className="max-w-7xl mx-auto px-4 py-10 md:py-14 relative">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 space-y-4">
            <div className="flex items-center gap-1 text-sm text-orange-200/60"><span>SaiSri</span><ChevronRight className="w-3 h-3" /><span>Metal Scrap</span><ChevronRight className="w-3 h-3" /><span className="text-orange-300">{selectedLocation}</span></div>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-4xl font-extrabold text-white leading-tight">
              Metal Scrap in <span className="bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent">{selectedLocation}</span>
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl">
              Business listings of Metal Scrap manufacturers, suppliers &amp; exporters in {selectedLocation}. Get latest prices, verified suppliers, and instant contact details.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl px-5 py-3 border border-white/10">
              <TrendingUp className="w-5 h-5 text-green-400" />
              <div><p className="text-xs text-gray-400">Metal Scrap Price in {selectedLocation}</p><p className="text-lg font-bold text-white">₹ 2,800<span className="text-sm text-gray-400">/Kg</span> <span className="text-xs text-green-400">| May 2026</span></p></div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-wrap items-center gap-4 pt-1">
              {[{ icon: Users, l: 'Suppliers', v: '1,737+' }, { icon: Award, l: 'Verified', v: '850+' }, { icon: Zap, l: 'Response', v: '92%' }].map(s => (
                <div key={s.l} className="flex items-center gap-2"><div className="w-7 h-7 rounded-lg bg-orange-500/20 flex items-center justify-center"><s.icon className="w-3.5 h-3.5 text-orange-400" /></div><div><p className="text-white font-bold text-sm">{s.v}</p><p className="text-gray-400 text-[9px]">{s.l}</p></div></div>
              ))}
            </motion.div>
          </div>
          <div className="hidden md:block" style={{ perspective: '600px' }}>
            <motion.div animate={{ rotateY: [0, 5, 0, -5, 0], rotateX: [0, -3, 0, 3, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} className="relative w-56 h-56">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-orange-700 rounded-2xl shadow-2xl flex items-center justify-center"><Recycle className="w-20 h-20 text-white/80" /></div>
              <div className="absolute -top-3 -right-3 w-14 h-14 bg-amber-500 rounded-xl shadow-xl flex items-center justify-center float-animation"><Factory className="w-7 h-7 text-white" /></div>
              <div className="absolute -bottom-2 -left-2 w-12 h-12 bg-orange-400 rounded-xl shadow-xl flex items-center justify-center float-animation" style={{ animationDelay: '1s' }}><Truck className="w-6 h-6 text-white" /></div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============ SIDEBAR ============
function CategorySidebar({ selectedCategory, onSelect }: { selectedCategory: string; onSelect: (c: string) => void }) {
  return (
    <aside className="w-full lg:w-60 flex-shrink-0 space-y-4">
      <Card className="p-4 border-gray-100"><h3 className="font-bold text-sm text-gray-900 mb-2 flex items-center gap-2"><Filter className="w-4 h-4 text-orange-500" /> Categories</h3>
        <div className="space-y-0.5">
          <button onClick={() => onSelect('')} className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-all ${!selectedCategory ? 'bg-orange-50 text-orange-700 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}><span>All Products</span><span className="text-gray-400 text-[10px]">{PRODUCTS.length}</span></button>
          {CATEGORIES.map(c => <button key={c.name} onClick={() => onSelect(c.name === selectedCategory ? '' : c.name)} className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-all ${selectedCategory === c.name ? 'bg-orange-50 text-orange-700 font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}><span>{c.icon} {c.name}</span><span className="text-gray-400 text-[10px]">{c.count}</span></button>)}
        </div>
      </Card>
      <Card className="p-4 border-gray-100"><h3 className="font-bold text-sm text-gray-900 mb-2 flex items-center gap-2"><BarChart3 className="w-4 h-4 text-orange-500" /> Market Stats</h3>
        <div className="space-y-2">{[{ l: 'Avg. Price', v: '₹ 2,800/Kg', c: 'text-orange-600' }, { l: 'Weekly Change', v: '+2.3%', c: 'text-green-600' }, { l: 'Total Suppliers', v: '1,737+', c: 'text-blue-600' }, { l: 'Response Time', v: '< 2 hrs', c: 'text-purple-600' }].map(s => <div key={s.l} className="flex justify-between"><span className="text-[10px] text-gray-500">{s.l}</span><span className={`text-[10px] font-bold ${s.c}`}>{s.v}</span></div>)}</div>
      </Card>
      <Card className="p-3 border-gray-100 bg-gradient-to-br from-orange-50 to-white">
        <h3 className="font-bold text-xs text-gray-900 mb-2">Quick Contact</h3>
        <a href={`tel:${CONTACT.phoneClean}`} className="flex items-center gap-1.5 text-[10px] text-gray-600 hover:text-orange-600 mb-1"><Phone className="w-3 h-3 text-orange-500" />{CONTACT.phone}</a>
        <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-1.5 text-[10px] text-gray-600 hover:text-orange-600 mb-1"><Mail className="w-3 h-3 text-orange-500" />{CONTACT.email}</a>
        <a href={`https://wa.me/${CONTACT.phoneClean}?text=${encodeURIComponent('Hi SaiSri, info about metal scrap?')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[10px] text-green-600 hover:text-green-700"><MessageSquare className="w-3 h-3" />WhatsApp Chat</a>
      </Card>
    </aside>
  )
}

// ============ CONTACT PAGE ============
function ContactPage({ onBack }: { onBack: () => void }) {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' })
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const s = encodeURIComponent(form.subject || 'Contact Inquiry - SaiSri')
    const b = encodeURIComponent(`Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\n\n${form.message}`)
    window.open(`mailto:${CONTACT.email}?subject=${s}&body=${b}`, '_self')
    setSent(true); setTimeout(() => setSent(false), 4000)
  }
  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-white border-b shadow-sm sticky top-0 z-30"><div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4"><button onClick={onBack} className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"><ArrowLeft className="w-4 h-4" /> Back</button><Separator orientation="vertical" className="h-5" /><div className="flex items-center gap-2"><img src="/saisri-logo.png" alt="SaiSri" className="w-8 h-8 object-contain" /><span className="font-bold text-lg">Sai<span className="text-orange-600">Sri</span></span></div></div></div>
      <main className="flex-1 max-w-7xl mx-auto px-4 py-10 w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}><h1 className="text-3xl font-extrabold text-gray-900 mb-2">Contact <span className="text-orange-600">SaiSri</span></h1><p className="text-gray-500 text-sm mb-8">Get in touch for the best metal scrap deals</p></motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <a href={`tel:${CONTACT.phoneClean}`}><Card className="p-5 border-gray-100 hover:border-orange-200 hover:shadow-lg transition-all cursor-pointer group"><div className="flex items-start gap-4"><div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center group-hover:bg-orange-600 transition-colors"><Phone className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" /></div><div><h3 className="font-semibold text-sm">Call Us</h3><p className="text-lg font-bold text-orange-600 mt-1">{CONTACT.phone}</p><p className="text-xs text-gray-400 mt-1">{CONTACT.hours}</p></div></div></Card></a>
            <a href={`mailto:${CONTACT.email}`}><Card className="p-5 border-gray-100 hover:border-orange-200 hover:shadow-lg transition-all cursor-pointer group"><div className="flex items-start gap-4"><div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center group-hover:bg-orange-600 transition-colors"><Mail className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" /></div><div><h3 className="font-semibold text-sm">Email Us</h3><p className="text-sm font-bold text-orange-600 mt-1 break-all">{CONTACT.email}</p></div></div></Card></a>
            <a href={`https://wa.me/${CONTACT.phoneClean}?text=${encodeURIComponent('Hi SaiSri!')}`} target="_blank" rel="noopener noreferrer"><Card className="p-5 border-gray-100 hover:border-green-200 hover:shadow-lg transition-all cursor-pointer group"><div className="flex items-start gap-4"><div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center group-hover:bg-green-600 transition-colors"><MessageSquare className="w-6 h-6 text-green-600 group-hover:text-white transition-colors" /></div><div><h3 className="font-semibold text-sm">WhatsApp</h3><p className="text-lg font-bold text-green-600 mt-1">{CONTACT.phone}</p></div></div></Card></a>
            <Card className="p-5 border-gray-100"><div className="flex items-start gap-4"><div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center"><MapPin className="w-6 h-6 text-orange-600" /></div><div><h3 className="font-semibold text-sm">Visit Us</h3><p className="text-sm text-gray-600 mt-1">{CONTACT.address}</p></div></div></Card>
          </div>
          <div className="md:col-span-2">
            <Card className="p-6 border-gray-100">
              <h2 className="text-xl font-bold mb-1">Send a Message</h2><p className="text-sm text-gray-400 mb-6">We reply within 2 hours</p>
              {sent ? <div className="text-center py-10 space-y-3"><div className="w-14 h-14 mx-auto rounded-full bg-green-100 flex items-center justify-center"><CheckCircle2 className="w-7 h-7 text-green-600" /></div><h3 className="font-bold">Inquiry Sent!</h3><p className="text-sm text-gray-500">Check your email client.</p><Button onClick={() => setSent(false)} variant="outline" className="border-orange-200 text-orange-600 mt-2">Send Another</Button></div> : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="grid md:grid-cols-2 gap-3"><div><label className="text-xs font-medium text-gray-700 flex items-center gap-1 mb-1"><User className="w-3 h-3" /> Name *</label><Input required value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} className="h-9 text-sm" /></div><div><label className="text-xs font-medium text-gray-700 flex items-center gap-1 mb-1"><Phone className="w-3 h-3" /> Phone *</label><Input required type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} className="h-9 text-sm" /></div></div>
                  <div><label className="text-xs font-medium text-gray-700 flex items-center gap-1 mb-1"><Mail className="w-3 h-3" /> Email</label><Input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} className="h-9 text-sm" /></div>
                  <div><label className="text-xs font-medium text-gray-700 flex items-center gap-1 mb-1"><Tag className="w-3 h-3" /> Subject</label><Input value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} placeholder="e.g., Iron Scrap Inquiry" className="h-9 text-sm" /></div>
                  <div><label className="text-xs font-medium text-gray-700 flex items-center gap-1 mb-1"><MessageCircle className="w-3 h-3" /> Message *</label><textarea required value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} className="w-full rounded-md border border-gray-200 p-2.5 text-sm resize-none h-28 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Describe your requirements..." /></div>
                  <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white h-10"><Send className="w-4 h-4 mr-2" /> Send Inquiry</Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </main>
      <footer className="bg-gray-900 text-gray-400 mt-auto"><div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between text-xs"><div className="flex items-center gap-2"><img src="/saisri-logo.png" alt="SaiSri" className="w-5 h-5" /><span className="text-white font-bold">SaiSri</span></div><p>&copy; 2026 SaiSri Metal Industries</p></div></footer>
    </div>
  )
}

// ============ FOOTER ============
function Footer({ onContactClick }: { onContactClick: () => void }) {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto pb-16 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3"><div className="flex items-center gap-2"><img src="/saisri-logo.png" alt="SaiSri" className="w-9 h-9" /><div><h3 className="text-lg font-bold text-white">Sai<span className="text-orange-500">Sri</span></h3><p className="text-[8px] text-gray-500 tracking-wider uppercase">Metal Scrap Marketplace</p></div></div><p className="text-xs">India&apos;s leading B2B marketplace for metal scrap trading.</p></div>
          <div><h4 className="text-white font-semibold text-sm mb-3">Quick Links</h4><div className="space-y-1.5">{['About Us', 'Contact Us', 'Careers', 'Help Center'].map(l => <button key={l} onClick={l === 'Contact Us' ? onContactClick : undefined} className="block text-xs hover:text-orange-400 transition-colors">{l}</button>)}</div></div>
          <div><h4 className="text-white font-semibold text-sm mb-3">Categories</h4><div className="space-y-1.5">{CATEGORIES.map(c => <span key={c.name} className="block text-xs">{c.icon} {c.name}</span>)}</div></div>
          <div><h4 className="text-white font-semibold text-sm mb-3">Contact Us</h4><div className="space-y-2"><a href={`tel:${CONTACT.phoneClean}`} className="flex items-center gap-2 hover:text-orange-400 text-xs"><Phone className="w-3.5 h-3.5 text-orange-500" />{CONTACT.phone}</a><a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-orange-400 text-xs"><Mail className="w-3.5 h-3.5 text-orange-500" />{CONTACT.email}</a><div className="flex items-start gap-2 text-xs"><MapPin className="w-3.5 h-3.5 text-orange-500 mt-0.5" />{CONTACT.address}</div><div className="flex items-center gap-2 text-xs"><Clock className="w-3.5 h-3.5 text-orange-500" />{CONTACT.hours}</div></div></div>
        </div>
        <Separator className="my-6 bg-gray-800" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs"><p>&copy; 2026 SaiSri Metal Industries. All rights reserved.</p><div className="flex gap-3"><button className="hover:text-orange-400">Privacy</button><button className="hover:text-orange-400">Terms</button></div></div>
      </div>
    </footer>
  )
}

// ============ MAIN ============
export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [sortBy, setSortBy] = useState('relevance')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [showContact, setShowContact] = useState(false)
  const [wishlistIds, setWishlistIds] = useState<Set<number>>(new Set())
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('Hyderabad')

  const toggleWishlist = (id: number) => setWishlistIds(p => { const n = new Set(p); if (n.has(id)) { n.delete(id) } else { n.add(id) }; return n })

  const filteredProducts = PRODUCTS.filter(p => {
    if (selectedCategory) {
      const cat = CATEGORIES.find(c => c.name === selectedCategory)
      if (cat && !cat.keywords.some(kw => p.name.toLowerCase().includes(kw) || p.category.toLowerCase().includes(kw)) && p.category !== selectedCategory) return false
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      if (!p.name.toLowerCase().includes(q) && !p.description.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q) && !p.company.toLowerCase().includes(q) && !p.area.toLowerCase().includes(q)) return false
    }
    return true
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating
    if (sortBy === 'reviews') return b.reviews - a.reviews
    if (sortBy === 'price-low') return a.priceNum - b.priceNum
    if (sortBy === 'price-high') return b.priceNum - a.priceNum
    if (sortBy === 'stock') return b.stockQty - a.stockQty
    return 0
  })

  if (showContact) return <ContactPage onBack={() => setShowContact(false)} />

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <div className={`min-h-screen flex flex-col transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
        <Header onContactClick={() => setShowContact(true)} selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery} onSearchChange={setSearchQuery} selectedLocation={selectedLocation} onLocationChange={setSelectedLocation} />
        <HeroBanner selectedLocation={selectedLocation} />
        <main className="max-w-7xl mx-auto px-4 py-8 w-full">
          {/* Category Pills */}
          <div className="mb-6 overflow-x-auto custom-scrollbar pb-2">
            <div className="flex items-center gap-2">
              <button onClick={() => setSelectedCategory('')} className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${!selectedCategory ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>All ({PRODUCTS.length})</button>
              {CATEGORIES.map(c => <button key={c.name} onClick={() => setSelectedCategory(selectedCategory === c.name ? '' : c.name)} className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${selectedCategory === c.name ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{c.icon} {c.name} ({c.count})</button>)}
            </div>
          </div>
          <div className="flex gap-6">
            <div className="hidden lg:block"><CategorySidebar selectedCategory={selectedCategory} onSelect={setSelectedCategory} /></div>
            <div className="flex-1">
              {/* Search Results Banner */}
              {searchQuery && (
                <div className="mb-4 bg-orange-50 border border-orange-100 rounded-lg p-3 flex items-center justify-between">
                  <p className="text-xs text-gray-600">Showing results for <strong className="text-orange-600">&quot;{searchQuery}&quot;</strong> — {sortedProducts.length} found</p>
                  <button onClick={() => setSearchQuery('')} className="text-xs text-orange-600 hover:underline">Clear Search</button>
                </div>
              )}
              <div className="flex items-center justify-between mb-4">
                <div><h2 className="text-lg font-bold text-gray-900">{selectedCategory ? `${selectedCategory} in ${selectedLocation}` : `Metal Scrap in ${selectedLocation}`}</h2><p className="text-xs text-gray-400">{sortedProducts.length} results</p></div>
                <div className="flex items-center gap-2"><span className="text-[10px] text-gray-400 hidden sm:inline">Sort:</span>
                  <div className="flex bg-gray-100 rounded-lg p-0.5">{[
                    { k: 'relevance', l: 'Relevance' }, { k: 'rating', l: 'Rating' }, { k: 'stock', l: 'Stock' }, { k: 'price-low', l: 'Price ↑' }, { k: 'price-high', l: 'Price ↓' },
                  ].map(o => <button key={o.k} onClick={() => setSortBy(o.k)} className={`px-2 py-1 rounded-md text-[10px] font-medium transition-all ${sortBy === o.k ? 'bg-white text-orange-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>{o.l}</button>)}</div>
                </div>
              </div>
              {sortedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {sortedProducts.map((p, i) => <ProductCard3D key={p.id} product={p} index={i} onOpen={() => setSelectedProduct(p)} wishlist={wishlistIds.has(p.id)} onToggleWishlist={() => toggleWishlist(p.id)} />)}
                </div>
              ) : (
                <div className="text-center py-16"><Recycle className="w-16 h-16 text-gray-200 mx-auto mb-4" /><h3 className="text-lg font-semibold text-gray-400">No products found</h3><p className="text-sm text-gray-300 mt-1">Try a different search or category</p><Button variant="outline" className="mt-4 border-orange-200 text-orange-600" onClick={() => { setSelectedCategory(''); setSearchQuery('') }}>Clear All Filters</Button></div>
              )}
            </div>
          </div>
          {/* Popular Searches */}
          <section className="mt-10"><h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2"><Navigation className="w-5 h-5 text-orange-500" /> Popular Searches</h2>
            <div className="flex flex-wrap gap-2">{['Iron Scrap', 'Steel Scrap', 'Copper Scrap', 'Aluminium Scrap', 'HMS Scrap', 'TMT Scrap', 'GI Scrap', 'Cast Iron', 'Brass Scrap', 'E-Waste', 'Transformer Scrap', 'Battery Scrap', 'Motor Scrap', 'Industrial Scrap'].map(t => (
              <button key={t} onClick={() => setSearchQuery(t)} className="px-3 py-1.5 bg-gray-50 hover:bg-orange-50 border border-gray-200 hover:border-orange-200 rounded-lg text-xs text-gray-600 hover:text-orange-600 transition-all">{t}</button>
            ))}</div>
          </section>
          {/* CTA */}
          <section className="mt-10">
            <Card className="p-6 md:p-8 bg-gradient-to-r from-orange-600 to-orange-500 text-white border-0 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
              <div className="relative flex flex-col md:flex-row items-center gap-6">
                <div className="flex-1"><h3 className="text-xl font-bold mb-2">Looking for Best Metal Scrap Deals?</h3><p className="text-orange-100 text-sm">Contact SaiSri today for competitive prices and reliable supply.</p></div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a href={`tel:${CONTACT.phoneClean}`}><Button className="bg-white text-orange-600 hover:bg-orange-50 h-11 px-6"><Phone className="w-4 h-4 mr-2" /> {CONTACT.phone}</Button></a>
                  <a href={`mailto:${CONTACT.email}?subject=Metal%20Scrap%20Inquiry`}><Button variant="outline" className="border-white/50 text-white hover:bg-white/10 h-11 px-6"><Mail className="w-4 h-4 mr-2" /> Email</Button></a>
                </div>
              </div>
            </Card>
          </section>
        </main>
        <Footer onContactClick={() => setShowContact(true)} />
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t shadow-lg md:hidden">
          <div className="flex gap-1.5 px-3 py-2">
            <a href={`tel:${CONTACT.phoneClean}`} className="flex-1"><Button className="w-full bg-orange-600 text-white text-xs h-9"><Phone className="w-3 h-3 mr-1" /> Call</Button></a>
            <a href={`mailto:${CONTACT.email}?subject=Inquiry`} className="flex-1"><Button variant="outline" className="w-full border-orange-200 text-orange-600 text-xs h-9"><Mail className="w-3 h-3 mr-1" /> Email</Button></a>
            <a href={`https://wa.me/${CONTACT.phoneClean}?text=${encodeURIComponent('Hi SaiSri!')}`} target="_blank" rel="noopener noreferrer" className="flex-1"><Button className="w-full bg-green-600 text-white text-xs h-9"><MessageSquare className="w-3 h-3 mr-1" /> WhatsApp</Button></a>
          </div>
        </div>
        <ScrollToTopBtn />
      </div>
      <AnimatePresence>{selectedProduct && <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}</AnimatePresence>
    </>
  )
}

// Fix scroll-to-top
function ScrollToTopBtn() {
  const [vis, setVis] = useState(false)
  useEffect(() => { const h = () => setVis(window.scrollY > 500); window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h) }, [])
  return <AnimatePresence>{vis && <motion.button initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="fixed bottom-20 md:bottom-6 right-6 z-40 w-11 h-11 bg-orange-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-orange-700"><ArrowUp className="w-5 h-5" /></motion.button>}</AnimatePresence>
}
