"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShoppingBag, 
  Heart, 
  Sparkles, 
  Gift, 
  Truck, 
  Camera, 
  MessageCircle, 
  Phone, 
  MapPin, 
  Clock, 
  Info,
  Star,
  Menu,
  X
} from "lucide-react";

// WhatsApp configuration
const WHATSAPP_NUMBER = "94768245453"; // Updated Sri Lanka format (0768245453)
const WHATSAPP_QR_LINK = "https://wa.me/qr/PLV2NDH265YFC1";

// Helper to generate WhatsApp link
const getWhatsAppUrl = (productName?: string) => {
  if (productName) {
    const text = `Hi Bake & Bloom! I'd like to order: *${productName}*. Please send me the price, availability, and delivery details.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }
  return WHATSAPP_QR_LINK;
};

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [feedbackName, setFeedbackName] = useState("");
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const bestSellers = [
    {
      id: "classic",
      name: "Classic Chocolate Brownie",
      description: "Rich, dark chocolate fudgy brownie with a signature shiny crinkly crust.",
      price: "Rs. 150 each",
      priceLabel: "Price",
      image: "/images/classic_brownie.png",
      tag: "Signature Classic"
    },
    {
      id: "giftbox",
      name: "Small Brownie Box (10 pieces)",
      description: "A customized assortment of our premium fudgy brownies, perfect for sharing.",
      price: "Rs. 400",
      priceLabel: "Price (Customizable)",
      image: "/images/hero_brownie.png",
      tag: "Best Value"
    },
    {
      id: "nuts",
      name: "Roasted Nuts Brownie",
      description: "Classic fudgy brownie topped with a generous layer of mixed roasted nuts.",
      price: "Rs. 180 each",
      priceLabel: "Price",
      image: "/images/walnut_brownie.png",
      tag: "Crunchy Delight"
    },
    {
      id: "doublechoc",
      name: "Double Choc-Chip Brownie",
      description: "Fudgy base loaded with extra milk and dark chocolate chips for double the indulgence.",
      price: "Rs. 170 each",
      priceLabel: "Price",
      image: "/images/triple_chocolate.png",
      tag: "Rich & Indulgent"
    }
  ];

  const occasions = [
    { title: "Birthday Boxes", desc: "Celebrate their special day with custom boxes, candles, and a handwritten card.", icon: Star },
    { title: "Corporate Gifts", desc: "Impress clients or delight your team with sophisticated and delicious brand boxes.", icon: Gift },
    { title: "Anniversary Treats", desc: "Share rich, indulgent moments of love baked from premium quality cocoa.", icon: Heart },
    { title: "Holiday & Eid Boxes", desc: "Beautifully decorated packaging made to share with family during festive seasons.", icon: Sparkles },
    { title: "Coffee Pairings", desc: "Treat yourself to the ultimate fudgy companion for your specialty home brews.", icon: ShoppingBag }
  ];

  const trustBadges = [
    { title: "Freshly Baked Daily", desc: "Oven-fresh orders baked specifically for you, never pre-frozen.", icon: Sparkles },
    { title: "Premium Ingredients", desc: "Crafted using premium chocolate, real butter, and zero preservatives.", icon: Info },
    { title: "Perfect for Gifts", desc: "Elegant, clean packaging tied with a satin ribbon and personalized notes.", icon: Gift },
    { title: "Homemade with Love", desc: "Authentic, perfected home kitchen recipe bringing joy to every bite.", icon: Heart },
    { title: "Reliable Delivery", desc: "Hand-delivered fresh across Galle & suburbs with direct contact.", icon: Truck }
  ];

  const reviews = [
    { name: "A.S.", location: "Galle Fort", text: "The best brownies I've ever had! Incredibly fudgy, moist, and not overly sweet. The Roasted Nuts one is out of this world." },
    { name: "M.F.", location: "Karapitiya", text: "Ordered the Small Brownie Box for my sister's anniversary. The packaging looked incredibly premium, and the brownies were warm and fresh!" }
  ];

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackName.trim() || !feedbackText.trim()) return;
    
    const stars = "★".repeat(feedbackRating) + "☆".repeat(5 - feedbackRating);
    const text = `Hi Bake & Bloom! I'd like to share my feedback:\n\n*Name*: ${feedbackName}\n*Rating*: ${stars} (${feedbackRating}/5)\n*Feedback*: ${feedbackText}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    
    window.open(whatsappUrl, "_blank");
    setFeedbackSubmitted(true);
    
    setTimeout(() => {
      setFeedbackName("");
      setFeedbackRating(5);
      setFeedbackText("");
      setFeedbackSubmitted(false);
    }, 3000);
  };

  const galleryImages = [
    { src: "/images/hero_brownie.png", alt: "Fudgy brownie texture shot" },
    { src: "/images/classic_brownie.png", alt: "Freshly cut classic squares" },
    { src: "/images/logo.jpg", alt: "Bake & Bloom logo details" },
    { src: "/images/nutella_brownie.png", alt: "Rich chocolate brownie closeup" },
    { src: "/images/triple_chocolate.png", alt: "Double choc-chip brownie texture" },
    { src: "/images/walnut_brownie.png", alt: "Roasted nuts on crinkled top" }
  ];

  return (
    <div className="min-h-screen bg-cream text-chocolate-dark font-sans selection:bg-caramel selection:text-chocolate-dark flex flex-col relative pb-16 md:pb-0">
      
      {/* Sticky Mobile Header CTA (Float/Sticky Panel at bottom) */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-chocolate-dark/95 backdrop-blur-md px-4 py-3 md:hidden flex items-center justify-between border-t border-chocolate-milk/20 shadow-2xl">
        <div className="flex flex-col">
          <span className="text-cream/70 text-xs font-medium">Bake & Bloom</span>
          <span className="text-cream text-sm font-semibold">Pre-order Fresh Brownies</span>
        </div>
        <a 
          href={getWhatsAppUrl()}
          className="bg-caramel hover:bg-caramel-hover text-chocolate-dark text-sm font-bold py-2.5 px-4 rounded-full flex items-center gap-2 transition-all active:scale-95 shadow-md"
        >
          <MessageCircle className="w-4 h-4 fill-chocolate-dark stroke-none" />
          <span>Order on WhatsApp</span>
        </a>
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-cream/80 backdrop-blur-md border-b border-chocolate-milk/10 py-3 px-4 md:px-8 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-chocolate-milk/20 shadow-md">
              <Image 
                src="/images/logo.jpg" 
                alt="Bake & Bloom Logo" 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-chocolate-dark">Bake & Bloom</span>
              <span className="text-[10px] text-chocolate-milk font-medium tracking-widest uppercase">Homemade Fudgy Brownies</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#menu" className="hover:text-chocolate-milk transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-caramel hover:after:w-full after:transition-all">Menu</a>
            <a href="#about" className="hover:text-chocolate-milk transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-caramel hover:after:w-full after:transition-all">Our Story</a>
            <a href="#occasions" className="hover:text-chocolate-milk transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-caramel hover:after:w-full after:transition-all">Occasions</a>
            <a href="#why-us" className="hover:text-chocolate-milk transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-caramel hover:after:w-full after:transition-all">Why Us</a>
            <a href="#reviews" className="hover:text-chocolate-milk transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-caramel hover:after:w-full after:transition-all">Reviews</a>
          </nav>

          {/* Contact Button Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href={getWhatsAppUrl()}
              className="bg-chocolate-dark hover:bg-chocolate-milk text-cream font-semibold text-sm py-2 px-5 rounded-full border border-chocolate-milk/20 transition-all shadow-sm hover:shadow flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-cream stroke-none" />
              <span>Order Now</span>
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-lg border border-chocolate-milk/20 hover:bg-chocolate-milk/5 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[65px] bg-cream border-b border-chocolate-milk/15 shadow-xl z-30 md:hidden flex flex-col p-6 gap-4 font-semibold text-chocolate-dark"
          >
            <a href="#menu" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-chocolate-milk/5 hover:text-chocolate-milk">Menu</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-chocolate-milk/5 hover:text-chocolate-milk">Our Story</a>
            <a href="#occasions" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-chocolate-milk/5 hover:text-chocolate-milk">Occasions</a>
            <a href="#why-us" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-chocolate-milk/5 hover:text-chocolate-milk">Why Us</a>
            <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="py-2 border-b border-chocolate-milk/5 hover:text-chocolate-milk">Reviews</a>
            <a 
              href={getWhatsAppUrl()} 
              className="mt-2 bg-chocolate-dark text-cream text-center py-3 rounded-full flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-cream stroke-none" />
              <span>Chat to Order</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative py-12 md:py-24 px-4 md:px-8 max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center gap-12 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-10 left-1/2 -z-10 w-96 h-96 bg-caramel/10 rounded-full blur-3xl pointer-events-none" />
        
        {/* Left column Content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 flex flex-col items-center md:items-start text-center md:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-chocolate-milk/5 border border-chocolate-milk/10 text-chocolate-milk text-xs font-semibold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5 fill-chocolate-milk/20 text-chocolate-milk" />
            <span>Homemade with Premium Cocoa</span>
          </div>
          
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-chocolate-dark leading-[1.1] mb-6">
            Rich, Fudgy Brownies <br/>
            <span className="text-gradient">Baked Fresh at Home</span>
          </h1>
          
          <p className="text-chocolate-milk text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-xl mb-8">
            Freshly baked homemade brownies crafted from premium ingredients and delivered straight to your doorstep. Perfect for self-cravings and elegant gifts.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <a 
              href="#menu"
              className="w-full sm:w-auto text-center bg-chocolate-dark hover:bg-chocolate-milk text-cream font-bold py-3.5 px-8 rounded-full shadow-lg hover:shadow-xl transition-all active:scale-98"
            >
              Order Now
            </a>
            <a 
              href="#menu"
              className="w-full sm:w-auto text-center bg-transparent border-2 border-chocolate-milk hover:bg-chocolate-milk/5 text-chocolate-dark font-bold py-3.5 px-8 rounded-full transition-all"
            >
              View Menu
            </a>
          </div>

          <div className="mt-8 flex items-center gap-6 text-xs text-chocolate-milk/80 font-medium">
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-caramel" />
              <span>24hr Order Notice</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-caramel" />
              <span>Galle & Suburbs Delivery</span>
            </div>
          </div>
        </motion.div>

        {/* Right column Visuals */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1 relative w-full max-w-md md:max-w-none flex justify-center"
        >
          {/* Framed Image Showcase */}
          <div className="relative w-full aspect-square max-w-[450px] rounded-2xl overflow-hidden shadow-2xl border-4 border-cream-light/40 animate-float">
            <Image 
              src="/images/hero_brownie.png" 
              alt="Bake & Bloom Fudgy Brownie Closeup" 
              fill
              priority
              className="object-cover"
            />
            {/* Visual Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-chocolate-dark/30 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 bg-cream-light/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-chocolate-milk/10 flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold text-chocolate-milk uppercase tracking-wider">Today&apos;s Special</p>
                <h4 className="font-serif text-base font-bold text-chocolate-dark">Classic Fudge Square</h4>
              </div>
              <span className="bg-caramel text-chocolate-dark font-bold text-xs px-2.5 py-1.5 rounded-full">Rs. 150</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Best Sellers Menu Section */}
      <section id="menu" className="bg-cream-light py-16 md:py-24 px-4 md:px-8 border-y border-chocolate-milk/10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-caramel font-bold text-xs uppercase tracking-widest">Our Specialties</span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-chocolate-dark mt-2 mb-4">
              Explore Our Best Sellers
            </h2>
            <p className="text-chocolate-milk/80 text-sm sm:text-base leading-relaxed">
              Handcrafted in small batches with fine Belgian cocoa and pure butter. Select your favorites below to pre-order directly on WhatsApp.
            </p>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {bestSellers.map((product, idx) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-cream rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-chocolate-milk/5 flex flex-col group transition-all duration-300"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/3] w-full bg-chocolate-dark/5 overflow-hidden">
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.tag && (
                    <span className="absolute top-4 left-4 bg-chocolate-dark/90 backdrop-blur-md text-cream text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border border-cream/10">
                      {product.tag}
                    </span>
                  )}
                </div>

                {/* Product Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="mb-2">
                    <span className="text-chocolate-milk/75 text-[10px] uppercase font-semibold tracking-wider block">{product.priceLabel}</span>
                    <span className="font-serif text-xl font-bold text-chocolate-dark block">{product.price}</span>
                  </div>
                  
                  <h3 className="font-serif text-lg font-bold text-chocolate-dark mb-2 group-hover:text-chocolate-milk transition-colors">
                    {product.name}
                  </h3>
                  
                  <p className="text-chocolate-milk/85 text-xs sm:text-sm font-normal leading-relaxed mb-6 flex-1">
                    {product.description}
                  </p>

                  <a 
                    href={getWhatsAppUrl(product.name)}
                    className="w-full bg-caramel hover:bg-caramel-hover text-chocolate-dark font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2 transition-colors duration-200 active:scale-[0.98] shadow-sm hover:shadow"
                  >
                    <MessageCircle className="w-4 h-4 fill-chocolate-dark stroke-none" />
                    <span>Order on WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Mom / Founder Story Section */}
      <section id="about" className="py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto w-full">
        <div className="bg-chocolate-dark rounded-3xl text-cream overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center border border-chocolate-milk/20">
          
          {/* Text/Story Column */}
          <div className="flex-1 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cream/10 border border-cream/20 text-caramel text-xs font-semibold uppercase tracking-wider mb-6 self-start">
              <Heart className="w-3 h-3 fill-caramel stroke-none" />
              <span>Made with Love</span>
            </div>

            <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-cream-light mb-6">
              Mom&apos;s Kitchen Secret
            </h2>

            <p className="text-cream/90 text-sm sm:text-base leading-relaxed mb-6 italic border-l-2 border-caramel pl-4 font-light">
              &ldquo;Bake & Bloom started from a simple love for baking. What began as homemade treats shared with family and friends has grown into a passion for creating rich, fudgy brownies that bring joy to every occasion.&rdquo;
            </p>

            <p className="text-cream/80 text-xs sm:text-sm leading-relaxed mb-8">
              Every box of brownies we craft is baked under direct care, using a recipe perfected over years of home-baking. We select only the highest grade of chocolate chips, premium butter, and high-end local ingredients to guarantee a moist, dense crumb and classic shiny crinkle on top.
            </p>

            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-cream/20 bg-cream/10">
                <Image 
                  src="/images/logo.jpg" 
                  alt="Mom Baker Signature" 
                  fill 
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="font-serif text-sm font-bold text-cream-light">Bake & Bloom Founder</h4>
                <p className="text-[10px] text-caramel uppercase tracking-wider">The Recipe Designer</p>
              </div>
            </div>
          </div>

          {/* Visual Column */}
          <div className="w-full lg:w-[45%] aspect-square lg:aspect-auto lg:self-stretch relative min-h-[300px] lg:min-h-0 bg-chocolate-milk/10">
            <Image 
              src="/images/logo.jpg" 
              alt="Mom's warm kitchen baking process" 
              fill 
              className="object-cover opacity-90 grayscale-[20%] contrast-110"
            />
            {/* Soft Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-chocolate-dark via-transparent to-transparent pointer-events-none" />
          </div>

        </div>
      </section>

      {/* Occasion / Perfect For Gifting Boxes */}
      <section id="occasions" className="bg-cream-light py-16 md:py-24 px-4 md:px-8 border-y border-chocolate-milk/10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-caramel font-bold text-xs uppercase tracking-widest">Occasions</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-chocolate-dark mt-2 mb-4">
              Elevate Your Celebrations
            </h2>
            <p className="text-chocolate-milk/80 text-sm sm:text-base leading-relaxed">
              Our brownies make the perfect gift. Customize your box layouts and messaging for higher value gifting that feels personal.
            </p>
          </div>

          {/* Occasions List/Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {occasions.map((occ, idx) => {
              const IconComp = occ.icon;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="bg-cream p-6 rounded-2xl border border-chocolate-milk/5 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-chocolate-milk/5 flex items-center justify-center text-caramel mb-4">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-base font-bold text-chocolate-dark mb-2">
                    {occ.title}
                  </h3>
                  <p className="text-chocolate-milk/80 text-xs leading-relaxed flex-1">
                    {occ.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Bake & Bloom Trust Badges */}
      <section id="why-us" className="py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-caramel font-bold text-xs uppercase tracking-widest">Why Choose Us</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-chocolate-dark mt-2 mb-4">
            Quality You Can Taste
          </h2>
          <p className="text-chocolate-milk/80 text-sm sm:text-base leading-relaxed">
            We value trust, premium ingredients, and reliable homemade baking over mass-production.
          </p>
        </div>

        {/* Badges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {trustBadges.map((badge, idx) => {
            const IconComp = badge.icon;
            return (
              <div 
                key={idx}
                className="flex flex-col items-center text-center p-4 border-r-0 md:border-r border-chocolate-milk/10 last:border-0"
              >
                <div className="w-14 h-14 rounded-full bg-caramel/15 text-chocolate-milk flex items-center justify-center mb-4 shadow-inner">
                  <IconComp className="w-6 h-6 text-chocolate-milk" />
                </div>
                <h3 className="font-serif text-base font-bold text-chocolate-dark mb-2">
                  {badge.title}
                </h3>
                <p className="text-chocolate-milk/80 text-xs sm:text-sm leading-relaxed max-w-[200px] md:max-w-none">
                  {badge.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reviews & Feedback Section */}
      <section id="reviews" className="bg-chocolate-dark text-cream py-16 md:py-24 px-4 md:px-8 border-t border-chocolate-milk/20">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-caramel font-bold text-xs uppercase tracking-widest">Feedback & Reviews</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-cream-light mt-2 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-cream/70 text-sm leading-relaxed">
              Read review highlights from brownie lovers in Galle or submit your own feedback directly to us!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Curated Testimonials */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <h3 className="font-serif text-xl font-bold text-cream-light mb-2">Customer Highlights</h3>
              {reviews.map((rev, idx) => (
                <div 
                  key={idx}
                  className="bg-chocolate-milk/20 border border-chocolate-milk/10 p-6 rounded-2xl shadow-md flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-1 text-caramel mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-caramel stroke-none" />
                      ))}
                    </div>
                    <p className="text-cream/90 text-sm sm:text-base leading-relaxed italic font-light mb-4">
                      &ldquo;{rev.text}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center gap-3 border-t border-cream/5 pt-3">
                    <div className="w-8 h-8 rounded-full bg-cream/10 flex items-center justify-center text-xs font-bold text-caramel uppercase tracking-wider">
                      {rev.name}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-cream-light">{rev.name}</h4>
                      <p className="text-[10px] text-cream/50">{rev.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Feedback Form */}
            <div className="lg:col-span-5 bg-chocolate-milk/10 border border-chocolate-milk/20 p-8 rounded-2xl shadow-xl">
              <h3 className="font-serif text-xl font-bold text-cream-light mb-2">Share Your Experience</h3>
              <p className="text-cream/70 text-xs mb-6">
                Your feedback helps us bake better. Fill in the details below to send us your review via WhatsApp.
              </p>
              
              {feedbackSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-caramel/10 border border-caramel/30 rounded-xl p-6 text-center flex flex-col items-center justify-center min-h-[250px]"
                >
                  <div className="w-12 h-12 rounded-full bg-caramel/20 flex items-center justify-center text-caramel mb-4">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-cream-light mb-2">Feedback Drafted!</h4>
                  <p className="text-cream/80 text-xs max-w-[250px] leading-relaxed">
                    WhatsApp has been opened to submit your review. Thank you for your support!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleFeedbackSubmit} className="flex flex-col gap-4">
                  {/* Name Input */}
                  <div>
                    <label htmlFor="feedback-name" className="block text-xs font-medium text-cream/80 mb-1.5">
                      Your Name
                    </label>
                    <input 
                      type="text" 
                      id="feedback-name"
                      required
                      value={feedbackName}
                      onChange={(e) => setFeedbackName(e.target.value)}
                      placeholder="e.g. Sarah"
                      className="w-full bg-chocolate-dark/50 border border-chocolate-milk/30 rounded-xl px-4 py-2.5 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-caramel transition-colors"
                    />
                  </div>

                  {/* Star Rating Select */}
                  <div>
                    <span className="block text-xs font-medium text-cream/80 mb-1.5">
                      Rating
                    </span>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFeedbackRating(star)}
                          className="p-1 -ml-1 transition-transform hover:scale-110 focus:outline-none"
                        >
                          <Star 
                            className={`w-7 h-7 transition-colors ${
                              star <= feedbackRating 
                                ? "fill-caramel text-caramel" 
                                : "text-cream/20"
                            }`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Review Textarea */}
                  <div>
                    <label htmlFor="feedback-text" className="block text-xs font-medium text-cream/80 mb-1.5">
                      Your Review
                    </label>
                    <textarea 
                      id="feedback-text"
                      required
                      rows={4}
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                      placeholder="What did you love about our brownies?"
                      className="w-full bg-chocolate-dark/50 border border-chocolate-milk/30 rounded-xl px-4 py-2.5 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-caramel transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-caramel hover:bg-caramel-hover text-chocolate-dark font-bold text-sm py-3 rounded-xl flex items-center justify-center gap-2 mt-2 transition-colors active:scale-[0.98] shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 fill-chocolate-dark stroke-none" />
                    <span>Submit via WhatsApp</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Style Grid Gallery */}
      <section className="py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto w-full">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-caramel font-bold text-xs uppercase tracking-widest">Gallery</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-chocolate-dark mt-2 mb-4">
            Follow Our Baking Journey
          </h2>
          <p className="text-chocolate-milk/80 text-sm leading-relaxed">
            A sneak peek inside our oven, fresh gift wraps, and delicious fudgy textures.
          </p>
        </div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {galleryImages.map((img, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-square rounded-xl overflow-hidden shadow-sm border border-chocolate-milk/10 group cursor-pointer"
            >
              <Image 
                src={img.src} 
                alt={img.alt} 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-chocolate-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Camera className="w-6 h-6 text-cream" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Ordering Instructions & Contact Footer */}
      <section className="bg-cream-light py-16 md:py-24 px-4 md:px-8 border-t border-chocolate-milk/10">
        <div className="max-w-4xl mx-auto bg-cream rounded-3xl p-8 sm:p-12 md:p-16 border border-chocolate-milk/10 shadow-lg flex flex-col items-center">
          
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-caramel shadow-md mb-6">
            <Image 
              src="/images/logo.jpg" 
              alt="Bake & Bloom Logo Signature" 
              fill 
              className="object-cover"
            />
          </div>

          <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-chocolate-dark text-center mb-4">
            Pre-order Your Brownies Today
          </h2>
          
          <p className="text-chocolate-milk/85 text-sm sm:text-base leading-relaxed text-center max-w-xl mb-12">
            Simply pick your flavors, tap order to start a WhatsApp chat, and mom will confirm your price, availability, and delivery details.
          </p>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-12 border-b border-chocolate-milk/10 pb-12">
            <div className="flex flex-col items-center text-center">
              <span className="w-8 h-8 rounded-full bg-chocolate-dark text-cream font-bold text-xs flex items-center justify-center mb-3">1</span>
              <h4 className="font-serif text-base font-bold text-chocolate-dark mb-1">Select Brownies</h4>
              <p className="text-chocolate-milk/75 text-xs">Choose classic, roasted nuts, double choc-chip, or a custom brownie box.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="w-8 h-8 rounded-full bg-chocolate-dark text-cream font-bold text-xs flex items-center justify-center mb-3">2</span>
              <h4 className="font-serif text-base font-bold text-chocolate-dark mb-1">Tap WhatsApp</h4>
              <p className="text-chocolate-milk/75 text-xs">Starts a chat with a prefilled message describing your order.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <span className="w-8 h-8 rounded-full bg-chocolate-dark text-cream font-bold text-xs flex items-center justify-center mb-3">3</span>
              <h4 className="font-serif text-base font-bold text-chocolate-dark mb-1">Confirm Details</h4>
              <p className="text-chocolate-milk/75 text-xs">Mom will coordinate delivery times and payment details.</p>
            </div>
          </div>

          {/* Delivery Details Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full text-xs text-chocolate-milk/90 font-medium mb-12 bg-cream-light p-6 rounded-2xl border border-chocolate-milk/5">
            <div className="flex items-start gap-2.5">
              <Info className="w-4 h-4 text-caramel shrink-0 mt-0.5" />
              <div>
                <h5 className="font-bold text-chocolate-dark mb-0.5">Notice Period</h5>
                <p className="font-normal text-[11px]">All brownie boxes are freshly baked on pre-order and require 24 hours notice.</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-caramel shrink-0 mt-0.5" />
              <div>
                <h5 className="font-bold text-chocolate-dark mb-0.5">Delivery Areas</h5>
                <p className="font-normal text-[11px]">Pickup and delivery available in Galle & Suburbs.</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShoppingBag className="w-4 h-4 text-caramel shrink-0 mt-0.5" />
              <div>
                <h5 className="font-bold text-chocolate-dark mb-0.5">Minimum Order</h5>
                <p className="font-normal text-[11px]">Minimum order is 1 box (available in portions of 6 or 12 squares).</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-caramel shrink-0 mt-0.5" />
              <div>
                <h5 className="font-bold text-chocolate-dark mb-0.5">Contact Options</h5>
                <p className="font-normal text-[11px]">For custom wedding, birthday, or corporate inquiries, WhatsApp us directly.</p>
              </div>
            </div>
          </div>

          {/* Large Action Buttons */}
          <div className="flex items-center justify-center w-full">
            <a 
              href={getWhatsAppUrl()}
              className="bg-chocolate-dark hover:bg-chocolate-milk text-cream text-sm font-bold py-4 px-10 rounded-full flex items-center justify-center gap-2.5 transition-all w-full sm:w-auto shadow-md hover:shadow-lg active:scale-98"
            >
              <MessageCircle className="w-5 h-5 fill-cream stroke-none" />
              <span>Order on WhatsApp</span>
            </a>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-chocolate-dark text-cream/70 py-8 px-4 md:px-8 border-t border-chocolate-milk/30 text-xs md:text-sm text-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Bake & Bloom. All Rights Reserved. Freshly baked in Sri Lanka.</p>
          <div className="flex flex-col md:items-end gap-1">
            <p className="font-light">
              Designed for <span className="text-cream font-semibold font-serif">Bake & Bloom</span> • Premium Homemade Brownies
            </p>
            <p className="text-[10px] text-cream/40 font-mono">
              Created by Ahamed Mubarak - 0717895848
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
