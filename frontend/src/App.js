import { useState, useEffect, useRef } from "react";
import "@/App.css";
import axios from "axios";
import { 
  Phone, Mail, MapPin, Clock, Star, ChevronDown, 
  Menu as MenuIcon, X, Send, MessageCircle, 
  Facebook, Instagram, ArrowRight, Users, Calendar, Award, ThumbsUp
} from "lucide-react";
import { Toaster, toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Business Info
const BUSINESS = {
  name: "Lyallpur Sweets",
  tagline: "Authentic Sweets & Dining Since 1980",
  phone: "01762 507 103",
  whatsapp: "911762507103",
  email: "info@lyallpursweets.co.in",
  address: "National Highway 64, near Bano mayai Mandir, Banur, Punjab 140601",
  hours: "Open 6am - 10pm",
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3436.5!2d76.78!3d30.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sLyallpur%20Sweets!5e0!3m2!1sen!2sin!4v1234567890",
  social: {
    facebook: "https://facebook.com/lyallpursweets",
    instagram: "https://instagram.com/lyallpursweets"
  }
};

// Navigation links
const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Menu", href: "#menu" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" }
];

// Gallery images from original website
const GALLERY_IMAGES = [
  "https://lyallpursweets.co.in/images/project01-650x700.jpg",
  "https://lyallpursweets.co.in/images/project02-650x700.jpg",
  "https://lyallpursweets.co.in/images/project03-650x700.jpg",
  "https://lyallpursweets.co.in/images/project04-650x700.jpg",
  "https://lyallpursweets.co.in/images/project05-650x700.jpg",
  "https://lyallpursweets.co.in/images/project06-650x700.jpg",
  "https://lyallpursweets.co.in/images/project07-650x700.jpg",
  "https://lyallpursweets.co.in/images/project08-650x700.jpg"
];

// Navbar Component
const Navbar = ({ scrolled, mobileMenuOpen, setMobileMenuOpen }) => {
  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#FFFDD0]/98 shadow-lg' : 'bg-transparent'
      }`}
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3" data-testid="logo">
            <img 
              src="https://lyallpursweets.co.in/images/logo-new.png" 
              alt="Lyallpur Sweets" 
              className="h-14 w-auto"
            />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-serif text-sm tracking-wide transition-colors ${
                  scrolled ? 'text-[#2C2C2C] hover:text-[#800020]' : 'text-white hover:text-[#D4AF37]'
                }`}
                data-testid={`nav-${link.name.toLowerCase()}`}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#bulk-order"
              className="btn-primary text-sm"
              data-testid="nav-bulk-order"
            >
              Bulk Order
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 ${scrolled ? 'text-[#800020]' : 'text-white'}`}
            data-testid="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFFDD0] border-t border-[#D4AF37]/20" data-testid="mobile-menu">
          <div className="px-4 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-[#2C2C2C] hover:text-[#800020] font-serif"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#bulk-order"
              onClick={() => setMobileMenuOpen(false)}
              className="block btn-primary text-center mt-4"
            >
              Bulk Order
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

// Hero Section
const HeroSection = () => {
  return (
    <section 
      id="home" 
      className="hero-section relative flex items-center"
      data-testid="hero-section"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1719512039766-ca2f92cad537?q=80&w=2000')` 
        }}
      />
      
      {/* Overlay */}
      <div className="hero-overlay absolute inset-0" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-3xl">
          <p className="font-script text-[#D4AF37] text-2xl md:text-3xl mb-4 animate-fadeInUp">
            Est. 1980
          </p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fadeInUp delay-100">
            Lyallpur Sweets
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-4 animate-fadeInUp delay-200 font-light">
            Sweets | Restaurant | Bakery
          </p>
          <p className="text-base md:text-lg text-white/80 mb-8 animate-fadeInUp delay-300 max-w-xl leading-relaxed">
            Crafted with pure desi ghee and finest ingredients. Serving the authentic taste of Punjab since four decades.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fadeInUp delay-400">
            <a href="#menu" className="btn-primary text-center" data-testid="hero-view-menu">
              View Our Menu
            </a>
            <a href="#bulk-order" className="btn-secondary text-white border-white hover:bg-white hover:text-[#800020] text-center" data-testid="hero-bulk-order">
              Bulk Order for Events
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-white/70" size={32} />
      </div>
    </section>
  );
};

// About Section
const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-white" data-testid="about-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative animate-slideInLeft">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.pexels.com/photos/8887011/pexels-photo-8887011.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Traditional Sweets" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 bg-[#800020] text-white p-6 rounded-2xl shadow-xl">
              <p className="font-script text-3xl text-[#D4AF37]">45+</p>
              <p className="text-sm">Years of Trust</p>
            </div>
          </div>

          {/* Content */}
          <div className="animate-slideInRight">
            <p className="text-[#D4AF37] font-serif text-sm tracking-widest uppercase mb-3">Our Story</p>
            <h2 className="text-3xl md:text-5xl font-bold text-[#800020] mb-6">
              A Legacy of Taste & Tradition
            </h2>
            <div className="section-divider !mx-0 !ml-0 mb-8" />
            
            <div className="space-y-4 text-[#5F5F5F] leading-relaxed">
              <p>
                Lyallpur Sweets was established in <strong className="text-[#800020]">1980</strong> by 
                S. Mehar Singh Ji, who came from Lahore District in Pakistan. The name "Lyallpur" 
                honors the city now known as Faisalabad, carrying the sweetness of Lahore to Banur, Punjab.
              </p>
              <p>
                Today, the shop is run by his sons Devinder Singh and Sarbjeet Singh, continuing the 
                family tradition of serving <strong className="text-[#800020]">100% Pure Desi Ghee Sweets</strong> and 
                eggless bakery products.
              </p>
              <p>
                Our sweets and namkeens are famous throughout Northern India for their delicious taste, 
                quality, freshness, and refinement. Every ingredient is carefully selected to ensure our 
                customers get nothing but the best.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#800020]/10 rounded-full flex items-center justify-center">
                  <Award className="text-[#800020]" size={24} />
                </div>
                <div>
                  <p className="font-bold text-[#2C2C2C]">100% Pure</p>
                  <p className="text-sm text-[#5F5F5F]">Desi Ghee</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#800020]/10 rounded-full flex items-center justify-center">
                  <ThumbsUp className="text-[#800020]" size={24} />
                </div>
                <div>
                  <p className="font-bold text-[#2C2C2C]">Eggless</p>
                  <p className="text-sm text-[#5F5F5F]">Bakery Items</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Stats Section
const StatsSection = () => {
  const stats = [
    { icon: Users, number: "50,000+", label: "Happy Customers" },
    { icon: Calendar, number: "45+", label: "Years Experience" },
    { icon: Award, number: "200+", label: "Food Items" },
    { icon: ThumbsUp, number: "100%", label: "Satisfaction" }
  ];

  return (
    <section className="py-16 bg-[#800020]" data-testid="stats-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <stat.icon className="mx-auto text-[#D4AF37] mb-3" size={36} />
              <p className="text-3xl md:text-4xl font-bold text-white font-serif">{stat.number}</p>
              <p className="text-white/70 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Menu Section
const MenuSection = ({ menuData }) => {
  const [activeTab, setActiveTab] = useState('sweets');

  const categories = menuData ? Object.keys(menuData) : [];
  const activeMenu = menuData && menuData[activeTab] ? menuData[activeTab] : null;

  return (
    <section id="menu" className="section-padding bg-[#FAFAF9]" data-testid="menu-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#D4AF37] font-serif text-sm tracking-widest uppercase mb-3">Every Flavor Tells a Story</p>
          <h2 className="text-3xl md:text-5xl font-bold text-[#800020] mb-4">Our Menu</h2>
          <div className="section-divider" />
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto hide-scrollbar gap-3 mb-10 pb-2 justify-start md:justify-center">
          {categories.map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`menu-tab ${activeTab === key ? 'menu-tab-active' : 'menu-tab-inactive'}`}
              data-testid={`menu-tab-${key}`}
            >
              {menuData[key].name}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        {activeMenu && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeMenu.items.map((item, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 relative group"
                data-testid={`menu-item-${index}`}
              >
                {item.bestseller && (
                  <span className="bestseller-badge">Best Seller</span>
                )}
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <h3 className="font-serif text-lg text-[#2C2C2C] group-hover:text-[#800020] transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-sm text-[#5F5F5F] mt-1">{item.description}</p>
                  </div>
                  <p className="price-tag text-lg whitespace-nowrap">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Note */}
        <p className="text-center text-[#5F5F5F] text-sm mt-8">
          * Prices may vary. For bulk orders, please contact us for special rates.
        </p>
      </div>
    </section>
  );
};

// Gallery Section
const GallerySection = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const openLightbox = (index) => {
    setActiveImage(index);
    setLightboxOpen(true);
  };

  return (
    <section id="gallery" className="section-padding bg-white" data-testid="gallery-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#D4AF37] font-serif text-sm tracking-widest uppercase mb-3">Where Every Flavor Tells a Story</p>
          <h2 className="text-3xl md:text-5xl font-bold text-[#800020] mb-4">Photo Gallery</h2>
          <div className="section-divider" />
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {GALLERY_IMAGES.map((image, index) => (
            <div 
              key={index} 
              className="gallery-item"
              onClick={() => openLightbox(index)}
              data-testid={`gallery-item-${index}`}
            >
              <img src={image} alt={`Gallery ${index + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-50 lightbox-overlay flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
          data-testid="lightbox"
        >
          <button 
            className="absolute top-4 right-4 text-white hover:text-[#D4AF37] transition-colors"
            onClick={() => setLightboxOpen(false)}
          >
            <X size={32} />
          </button>
          <img 
            src={GALLERY_IMAGES[activeImage]} 
            alt="Gallery" 
            className="max-w-full max-h-[90vh] rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
          {/* Navigation arrows */}
          <button 
            className="absolute left-4 text-white hover:text-[#D4AF37] p-2"
            onClick={(e) => {
              e.stopPropagation();
              setActiveImage((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
            }}
          >
            <ArrowRight className="rotate-180" size={32} />
          </button>
          <button 
            className="absolute right-4 text-white hover:text-[#D4AF37] p-2"
            onClick={(e) => {
              e.stopPropagation();
              setActiveImage((prev) => (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1));
            }}
          >
            <ArrowRight size={32} />
          </button>
        </div>
      )}
    </section>
  );
};

// Testimonials Section
const TestimonialsSection = ({ testimonials }) => {
  return (
    <section id="reviews" className="section-padding bg-[#FAFAF9]" data-testid="testimonials-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#D4AF37] font-serif text-sm tracking-widest uppercase mb-3">What Our Customers Say</p>
          <h2 className="text-3xl md:text-5xl font-bold text-[#800020] mb-4">Reviews</h2>
          <div className="section-divider" />
        </div>

        {/* Google Reviews Link */}
        <div className="text-center mb-10">
          <a 
            href="https://www.google.com/maps/search/Lyallpur's+Banur+Punjab"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#800020] hover:text-[#D4AF37] transition-colors"
            data-testid="google-reviews-link"
          >
            <Star className="fill-[#D4AF37] text-[#D4AF37]" size={20} />
            <span className="font-serif">See all reviews on Google</span>
            <ArrowRight size={16} />
          </a>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className="testimonial-card card-hover"
              data-testid={`testimonial-${index}`}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="fill-[#D4AF37] text-[#D4AF37]" size={18} />
                ))}
              </div>
              <p className="text-[#5F5F5F] italic leading-relaxed mb-6">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#800020] rounded-full flex items-center justify-center text-white font-serif">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-bold text-[#2C2C2C]">{testimonial.name}</p>
                  <p className="text-sm text-[#5F5F5F]">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Bulk Order Form Section
const BulkOrderSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    event_type: '',
    event_date: '',
    quantity: '',
    special_requirements: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await axios.post(`${API}/bulk-order`, formData);
      if (response.data.success) {
        toast.success(response.data.message);
        setFormData({
          name: '',
          phone: '',
          email: '',
          event_type: '',
          event_date: '',
          quantity: '',
          special_requirements: ''
        });
      }
    } catch (error) {
      toast.error('Failed to submit. Please try again or call us directly.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="bulk-order" className="section-padding bg-white" data-testid="bulk-order-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <p className="text-[#D4AF37] font-serif text-sm tracking-widest uppercase mb-3">Celebrations Made Sweet</p>
            <h2 className="text-3xl md:text-5xl font-bold text-[#800020] mb-6">
              Bulk Orders for Your Special Occasions
            </h2>
            <div className="section-divider !mx-0 !ml-0 mb-8" />
            
            <p className="text-[#5F5F5F] leading-relaxed mb-6">
              Planning a wedding, festival, corporate event, or family gathering? Let us make your 
              celebrations sweeter with our premium quality sweets and snacks at special bulk rates.
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#D4AF37]/20 rounded-full flex items-center justify-center">
                  <Award className="text-[#800020]" size={20} />
                </div>
                <p className="text-[#2C2C2C]">Special discounts on bulk orders</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#D4AF37]/20 rounded-full flex items-center justify-center">
                  <Calendar className="text-[#800020]" size={20} />
                </div>
                <p className="text-[#2C2C2C]">Weddings, Festivals, Corporate Events</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#D4AF37]/20 rounded-full flex items-center justify-center">
                  <ThumbsUp className="text-[#800020]" size={20} />
                </div>
                <p className="text-[#2C2C2C]">Custom packaging available</p>
              </div>
            </div>

            <div className="bg-[#FAFAF9] p-6 rounded-xl border border-[#E5E5E5]">
              <p className="text-sm text-[#5F5F5F] mb-2">For immediate assistance:</p>
              <a 
                href={`tel:${BUSINESS.phone}`} 
                className="flex items-center gap-2 text-[#800020] font-bold text-xl"
              >
                <Phone size={20} />
                {BUSINESS.phone}
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="bg-[#FAFAF9] p-8 rounded-2xl shadow-lg">
            <h3 className="font-serif text-2xl text-[#800020] mb-6">Get a Quote</h3>
            <form onSubmit={handleSubmit} className="contact-form space-y-5" data-testid="bulk-order-form">
              <div className="grid sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name *"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  data-testid="bulk-order-name"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number *"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  data-testid="bulk-order-phone"
                />
              </div>
              <input
                type="email"
                name="email"
                placeholder="Email (Optional)"
                value={formData.email}
                onChange={handleChange}
                data-testid="bulk-order-email"
              />
              <div className="grid sm:grid-cols-2 gap-5">
                <select
                  name="event_type"
                  value={formData.event_type}
                  onChange={handleChange}
                  required
                  data-testid="bulk-order-event-type"
                >
                  <option value="">Event Type *</option>
                  <option value="wedding">Wedding</option>
                  <option value="engagement">Engagement</option>
                  <option value="festival">Festival (Diwali, Holi, etc.)</option>
                  <option value="corporate">Corporate Event</option>
                  <option value="birthday">Birthday Party</option>
                  <option value="religious">Religious Function</option>
                  <option value="other">Other</option>
                </select>
                <input
                  type="date"
                  name="event_date"
                  placeholder="Event Date"
                  value={formData.event_date}
                  onChange={handleChange}
                  required
                  data-testid="bulk-order-date"
                />
              </div>
              <input
                type="text"
                name="quantity"
                placeholder="Estimated Quantity (e.g., 50kg sweets, 200 samosas)"
                value={formData.quantity}
                onChange={handleChange}
                required
                data-testid="bulk-order-quantity"
              />
              <textarea
                name="special_requirements"
                placeholder="Special Requirements or Items List (Optional)"
                value={formData.special_requirements}
                onChange={handleChange}
                rows={3}
                data-testid="bulk-order-requirements"
              />
              <button 
                type="submit" 
                className="btn-primary w-full flex items-center justify-center gap-2"
                disabled={loading}
                data-testid="bulk-order-submit"
              >
                {loading ? (
                  <span className="spinner !w-5 !h-5 !border-2" />
                ) : (
                  <>
                    <Send size={18} />
                    Submit Request
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  return (
    <section id="contact" className="section-padding bg-[#800020]" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#D4AF37] font-serif text-sm tracking-widest uppercase mb-3">Visit Us</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Contact & Location</h2>
          <div className="section-divider !bg-gradient-to-r !from-[#D4AF37] !to-white" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="text-[#D4AF37]" size={28} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-white mb-2">Address</h3>
                <p className="text-white/80">{BUSINESS.address}</p>
                <a 
                  href="https://www.google.com/maps/search/Lyallpur's+Banur+Punjab"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#D4AF37] mt-2 hover:underline"
                  data-testid="get-directions"
                >
                  Get Directions <ArrowRight size={14} />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="text-[#D4AF37]" size={28} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-white mb-2">Phone</h3>
                <a href={`tel:${BUSINESS.phone}`} className="text-white/80 hover:text-[#D4AF37] transition-colors">
                  {BUSINESS.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail className="text-[#D4AF37]" size={28} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-white mb-2">Email</h3>
                <a href={`mailto:${BUSINESS.email}`} className="text-white/80 hover:text-[#D4AF37] transition-colors">
                  {BUSINESS.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="text-[#D4AF37]" size={28} />
              </div>
              <div>
                <h3 className="font-serif text-xl text-white mb-2">Hours</h3>
                <p className="text-white/80">{BUSINESS.hours}</p>
                <p className="text-white/60 text-sm mt-1">Open all 7 days</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-6 border-t border-white/20">
              <p className="text-white/60 text-sm mb-4">Follow us on social media</p>
              <div className="flex gap-4">
                <a 
                  href={BUSINESS.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-colors group"
                  data-testid="social-facebook"
                >
                  <Facebook className="text-white group-hover:text-[#800020]" size={22} />
                </a>
                <a 
                  href={BUSINESS.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#D4AF37] transition-colors group"
                  data-testid="social-instagram"
                >
                  <Instagram className="text-white group-hover:text-[#800020]" size={22} />
                </a>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="map-container h-[400px] lg:h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3436.0!2d76.78!3d30.57!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fb6a0a2f5f2c1%3A0x2c7e1c6f3f8a1b2c!2sLyallpur%20Sweets!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lyallpur Sweets Location"
              data-testid="google-map"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  return (
    <footer className="footer py-12" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo */}
          <div className="text-center md:text-left">
            <img 
              src="https://lyallpursweets.co.in/images/logo-new.png" 
              alt="Lyallpur Sweets" 
              className="h-16 mx-auto md:mx-0 brightness-0 invert"
            />
            <p className="text-white/60 text-sm mt-3">Authentic Sweets & Dining Since 1980</p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              {NAV_LINKS.map((link) => (
                <a 
                  key={link.name}
                  href={link.href}
                  className="text-white/70 hover:text-[#D4AF37] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="text-center md:text-right">
            <p className="text-white/70 text-sm">{BUSINESS.address}</p>
            <p className="text-[#D4AF37] mt-2">{BUSINESS.phone}</p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center">
          <p className="text-white/50 text-sm">
            &copy; {new Date().getFullYear()} Lyallpur Sweets. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

// WhatsApp Button
const WhatsAppButton = () => {
  return (
    <a
      href={`https://wa.me/${BUSINESS.whatsapp}?text=Hi! I would like to inquire about your sweets and services.`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-button whatsapp-pulse"
      data-testid="whatsapp-button"
      title="Chat on WhatsApp"
    >
      <MessageCircle className="text-white" size={28} fill="white" />
    </a>
  );
};

// Main App Component
function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [menuData, setMenuData] = useState(null);
  const [testimonials, setTestimonials] = useState([]);

  // Scroll handler
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [menuRes, testimonialsRes] = await Promise.all([
          axios.get(`${API}/menu`),
          axios.get(`${API}/testimonials`)
        ]);
        setMenuData(menuRes.data);
        setTestimonials(testimonialsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="App" data-testid="app">
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: {
            background: '#FFFDD0',
            color: '#2C2C2C',
            border: '1px solid #D4AF37'
          }
        }}
      />
      
      <Navbar 
        scrolled={scrolled} 
        mobileMenuOpen={mobileMenuOpen} 
        setMobileMenuOpen={setMobileMenuOpen} 
      />
      
      <main>
        <HeroSection />
        <AboutSection />
        <StatsSection />
        {menuData && <MenuSection menuData={menuData} />}
        <GallerySection />
        {testimonials.length > 0 && <TestimonialsSection testimonials={testimonials} />}
        <BulkOrderSection />
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
