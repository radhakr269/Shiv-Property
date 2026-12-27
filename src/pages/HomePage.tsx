import React, { useState } from 'react';
import {
  MapPin,
  Home as HomeIcon,
  Search,
  CheckCircle2,
  ShieldCheck,
  Headphones,
  TrendingUp,
  ArrowRight,
  Heart,
  Bed,
  Bath,
  Maximize2,
  Building,
  Building2,
  TreePine,
  Briefcase,
  Sparkles,
  Phone,
  Calendar,
  Check,
  Instagram,
  Play,
  Calculator,
  FileText,
  Clock,
  Mail,
} from 'lucide-react';
import { Property } from '../data/propertiesData';
import { IMAGES } from '../data/imageConfig';
import { CONTACT_CONFIG } from '../data/contactConfig';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { ScheduleVisitModal } from '../components/ScheduleVisitModal';
import { PremiumCarousel } from '../components/PremiumCarousel';
import { HeroVideo } from '../motion/HeroVideo';

interface HomePageProps {
  properties: Property[];
  onNavigate: (page: string, propertySlug?: string) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onSearch: (filters: { location: string; type: string; budget: string }) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  properties,
  onNavigate,
  favorites,
  onToggleFavorite,
  onSearch,
}) => {
  const [selectedLocation, setSelectedLocation] = useState('Rudrapur');
  const [selectedType, setSelectedType] = useState('Any');
  const [selectedBudget, setSelectedBudget] = useState('Any');
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);

  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactType, setContactType] = useState('Plot');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactWaLink, setContactWaLink] = useState('');

  const [contactError, setContactError] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      location: selectedLocation,
      type: selectedType,
      budget: selectedBudget,
    });
    onNavigate('properties');
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactError('');

    if (contactName.trim().length < 2) {
      setContactError('Please enter your full name (at least 2 characters).');
      return;
    }

    const digits = contactPhone.replace(/\D/g, '');
    if (digits.length < 10) {
      setContactError('Please enter a valid 10-digit mobile number.');
      return;
    }

    const formatted = `Hello ${CONTACT_CONFIG.businessName},\n\nI would like to enquire about ${contactType} properties in Rudrapur, Uttarakhand.\n• Name: ${contactName.trim()}\n• Contact Phone: ${contactPhone.trim()}\n• Property Type: ${contactType}${contactMessage.trim() ? `\n• Notes: ${contactMessage.trim()}` : ''}\n\nPlease share suitable options and availability.`;
    const url = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(formatted)}`;
    setContactWaLink(url);
    setContactSubmitted(true);
  };

  const featuredProperties = properties.filter((p) => p.isFeatured).slice(0, 3);

  // 5 Property Categories with counts, starting prices, and photos
  const propertyCategories = [
    {
      id: 'villas',
      title: 'Luxury Villas',
      filter: 'Villa',
      count: `${properties.filter((p) => p.type === 'Villa').length} Properties`,
      priceHint: 'From ₹ 95 Lakhs',
      image: IMAGES.properties.villa1,
      icon: Building2,
      description: 'Private garden spaces, premium elevations, and open serene surroundings.',
    },
    {
      id: 'plots',
      title: 'Residential Plots',
      filter: 'Plot',
      count: `${properties.filter((p) => p.type === 'Plot').length} Properties`,
      priceHint: 'From ₹ 25 Lakhs',
      image: IMAGES.properties.plot1,
      icon: TreePine,
      description: 'Demarcated plots with 30ft wide roads, ready registry and fast connectivity.',
    },
    {
      id: 'houses',
      title: 'Independent Houses',
      filter: 'House',
      count: `${properties.filter((p) => p.type === 'House').length} Properties`,
      priceHint: 'From ₹ 55 Lakhs',
      image: IMAGES.properties.house1,
      icon: HomeIcon,
      description: 'Multi-floor residences with private terraces, parking and zero shared walls.',
    },
    {
      id: 'apartments',
      title: 'Apartments & Floors',
      filter: 'Apartment',
      count: `${properties.filter((p) => p.type === 'Apartment').length} Properties`,
      priceHint: 'From ₹ 35 Lakhs',
      image: IMAGES.properties.apartment1,
      icon: Building,
      description: 'Comfortable living with good security, parking and convenient road access.',
    },
    {
      id: 'commercial',
      title: 'Commercial Properties',
      filter: 'Commercial',
      count: `${properties.filter((p) => p.type === 'Commercial').length} Properties`,
      priceHint: 'From ₹ 1.85 Cr',
      image: IMAGES.properties.commercial1,
      icon: Briefcase,
      description: 'High-visibility highway corridor plots and prime commercial opportunities.',
    },
  ];

  // Video Tours & Reels Data
  const propertyTours = [
    {
      id: 'tour-1',
      title: 'Residential Plot Layout & 30ft Road',
      location: 'Dineshpur Road, Rudrapur',
      duration: '1:45 min',
      image: IMAGES.properties.plot1,
      tag: 'Site Reel',
      propertySlug: 'residential-plot-dineshpur-road',
    },
    {
      id: 'tour-2',
      title: 'Independent House Walkthrough',
      location: 'Pentagon Colony, Rudrapur',
      duration: '1:20 min',
      image: IMAGES.properties.house1,
      tag: 'Home Tour',
      propertySlug: 'independent-house-pentagon-colony',
    },
    {
      id: 'tour-3',
      title: 'Architectural Elevation & Garden',
      location: 'Highway Corridor, Rudrapur',
      duration: '2:10 min',
      image: IMAGES.gallery.evening,
      tag: 'Architectural Reel',
      propertySlug: 'luxury-villa-rudrapur',
    },
    {
      id: 'tour-4',
      title: 'Duplex Residence Living Area',
      location: 'Central Rudrapur, Uttarakhand',
      duration: '1:30 min',
      image: IMAGES.detailVillaMain,
      tag: 'Interior Reel',
      propertySlug: 'duplex-house-rudrapur-central',
    },
  ];

  return (
    <div className="w-full">
      {/* ================= 1. HERO SECTION (PHASE 1 PRESERVED) ================= */}
      <section
        className="relative isolate flex min-h-[600px] items-end overflow-hidden bg-[#071426] sm:min-h-[640px] lg:h-[calc(100svh-80px)] lg:min-h-[640px] lg:max-h-[860px]"
        data-purpose="hero-banner"
        data-hero
        id="home"
      >
        <HeroVideo
          name="property-hero"
          className="max-md:!bottom-[34%]"
          alt="Modern villa with a pool at dusk"
          position="60% 50%"
          mobilePosition="50% 30%"
        />
        {/* Navy shade only where the words stand, so the villa stays bright */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071426] from-36% via-[#071426]/70 via-52% to-transparent to-80% md:hidden" />
        <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#071426]/90 via-[#071426]/50 via-42% to-transparent to-75% md:block" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-1/2 bg-gradient-to-t from-[#071426]/80 to-transparent md:block" />

        {/* Content Area */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-8 pt-60 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16">
          <div className="max-w-4xl">
            <p className="hf mb-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e8c283] sm:text-xs">
              <span className="h-px w-8 bg-[#d4a359]" />
              Homes and plots in Uttarakhand
            </p>

            <h1 className="mb-4 text-[42px] font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">
              <span className="hl"><span>Find Your</span></span>
              <span className="hl"><span style={{ '--i': 1 } as React.CSSProperties}>Next Address</span></span>
              <span className="hl">
                <span
                  style={{ '--i': 2 } as React.CSSProperties}
                  className="font-script text-[34px] font-bold leading-[1.1] tracking-normal text-[#e8c283] sm:text-5xl"
                >
                  with Himvara Property
                </span>
              </span>
            </h1>

            <p className="hf mb-6 max-w-xl text-[15px] leading-relaxed text-slate-200 sm:text-lg" style={{ '--i': 2 } as React.CSSProperties}>
              Explore residential plots, independent houses and property opportunities in{' '}
              <strong className="font-semibold text-white">Rudrapur</strong> and nearby areas, with dedicated local guidance.
            </p>

            {/* Floating Filter Search Box - Moved downward into available lower space */}
            <div
              className="hf bg-white p-2 sm:p-3 rounded-2xl sm:rounded-full shadow-2xl max-w-4xl"
              style={{ '--i': 3 } as React.CSSProperties}
              data-purpose="hero-search-card"
            >
              <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-2">
                {/* 3 Selectors (Horizontal on Desktop, 3-column compact grid on Mobile) */}
                <div className="grid grid-cols-3 sm:flex sm:flex-1 items-center gap-1.5 sm:gap-2 w-full">
                  {/* Location Filter */}
                  <div className="flex items-center gap-1.5 sm:gap-3 w-full sm:w-1/3 px-2 sm:px-4 py-1.5 sm:py-2 hover:bg-slate-50/80 rounded-xl sm:rounded-full transition-colors cursor-pointer group bg-slate-50/70 sm:bg-transparent">
                    <div className="hidden sm:flex w-9 h-9 rounded-full bg-slate-100 items-center justify-center text-slate-700 group-hover:text-[#c58e3d] shrink-0">
                      <MapPin className="w-3.5 h-3.5 sm:w-5 sm:h-5 stroke-[1.8]" />
                    </div>
                    <div className="text-left flex-1 min-w-0">
                      <label className="block text-[10px] sm:text-[11px] font-semibold text-slate-500 uppercase tracking-wider leading-none mb-0.5 sm:mb-1">
                        Location
                      </label>
                      <select
                        value={selectedLocation}
                        onChange={(e) => setSelectedLocation(e.target.value)}
                        className="w-full bg-transparent text-[13px] sm:text-[15px] font-bold text-slate-900 border-none p-0 focus:ring-0 cursor-pointer truncate"
                      >
                        <option value="Rudrapur">Rudrapur</option>
                        <option value="Dineshpur Road">Dineshpur Road</option>
                        <option value="Pentagon Colony">Pentagon Colony</option>
                        <option value="Kichha Road">Kichha Road</option>
                        <option value="Udham Singh Nagar">Udham Singh Nagar</option>
                      </select>
                    </div>
                  </div>

                  {/* Divider for desktop */}
                  <div className="hidden sm:block h-8 w-[1px] bg-slate-200"></div>

                  {/* Property Type Filter */}
                  <div className="flex items-center gap-1.5 sm:gap-3 w-full sm:w-1/3 px-2 sm:px-4 py-1.5 sm:py-2 hover:bg-slate-50/80 rounded-xl sm:rounded-full transition-colors cursor-pointer group bg-slate-50/70 sm:bg-transparent">
                    <div className="hidden sm:flex w-9 h-9 rounded-full bg-slate-100 items-center justify-center text-slate-700 group-hover:text-[#c58e3d] shrink-0">
                      <HomeIcon className="w-3.5 h-3.5 sm:w-5 sm:h-5 stroke-[1.8]" />
                    </div>
                    <div className="text-left flex-1 min-w-0">
                      <label className="block text-[10px] sm:text-[11px] font-semibold text-slate-500 uppercase tracking-wider leading-none mb-0.5 sm:mb-1">
                        Type
                      </label>
                      <select
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                        className="w-full bg-transparent text-[13px] sm:text-[15px] font-semibold text-slate-800 border-none p-0 focus:ring-0 cursor-pointer truncate"
                      >
                        <option value="Any">Any Type</option>
                        <option value="Villa">Villa</option>
                        <option value="Plot">Plot</option>
                        <option value="House">House</option>
                        <option value="Apartment">Apartment</option>
                        <option value="Commercial">Commercial</option>
                      </select>
                    </div>
                  </div>

                  {/* Divider for desktop */}
                  <div className="hidden sm:block h-8 w-[1px] bg-slate-200"></div>

                  {/* Budget Filter */}
                  <div className="flex items-center gap-1.5 sm:gap-3 w-full sm:w-1/3 px-2 sm:px-4 py-1.5 sm:py-2 hover:bg-slate-50/80 rounded-xl sm:rounded-full transition-colors cursor-pointer group bg-slate-50/70 sm:bg-transparent">
                    <div className="hidden sm:flex w-9 h-9 rounded-full bg-slate-100 items-center justify-center text-slate-700 font-bold group-hover:text-[#c58e3d] shrink-0 text-xs sm:text-sm">
                      ₹
                    </div>
                    <div className="text-left flex-1 min-w-0">
                      <label className="block text-[10px] sm:text-[11px] font-semibold text-slate-500 uppercase tracking-wider leading-none mb-0.5 sm:mb-1">
                        Budget
                      </label>
                      <select
                        value={selectedBudget}
                        onChange={(e) => setSelectedBudget(e.target.value)}
                        className="w-full bg-transparent text-[13px] sm:text-[15px] font-semibold text-slate-800 border-none p-0 focus:ring-0 cursor-pointer truncate"
                      >
                        <option value="Any">Any Budget</option>
                        <option value="Under 1.5 Cr">&lt; ₹ 1.5 Cr</option>
                        <option value="1.5 Cr - 2.5 Cr">₹ 1.5-2.5 Cr</option>
                        <option value="Above 2.5 Cr">&gt; ₹ 2.5 Cr</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Search Action Button */}
                <button
                  type="submit"
                  className="w-full sm:w-auto px-5 sm:px-7 py-3.5 bg-[#071426] hover:bg-[#0c1e34] text-white rounded-xl sm:rounded-full font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-navy-900/30 transition-all duration-200 active:scale-95 shrink-0"
                >
                  <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
                  <span>Search</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. FOUR-ITEM TRUST STRIP (PHASE 1 PRESERVED) ================= */}
      <section className="bg-white border-y border-slate-200/70 py-3.5 sm:py-8 lg:py-10 relative z-20" data-purpose="value-propositions">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
          <div className="grid grid-cols-4 gap-1 sm:gap-4 divide-x divide-slate-100">
            {/* Feature 1 */}
            <div className="flex flex-col items-center text-center px-1 sm:px-3">
              <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#d4a359]/12 flex items-center justify-center text-slate-800 mb-1.5 sm:mb-3 transition-transform hover:scale-105">
                <HomeIcon className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.8] text-slate-800" />
              </div>
              <h3 className="text-[11px] sm:text-sm lg:text-base font-bold text-slate-900 leading-tight">
                Curated Showcase
              </h3>
              <p className="hidden sm:block text-xs text-slate-500 leading-snug mt-1 max-w-[190px]">
                Handpicked property concepts with transparent local guidance.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-center text-center px-1 sm:px-3">
              <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#d4a359]/12 flex items-center justify-center text-slate-800 mb-1.5 sm:mb-3 transition-transform hover:scale-105">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.8] text-slate-800" />
              </div>
              <h3 className="text-[11px] sm:text-sm lg:text-base font-bold text-slate-900 leading-tight">
                Trusted & Secure
              </h3>
              <p className="hidden sm:block text-xs text-slate-500 leading-snug mt-1 max-w-[190px]">
                Safe and transparent property transactions.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-center text-center px-1 sm:px-3">
              <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#d4a359]/12 flex items-center justify-center text-slate-800 mb-1.5 sm:mb-3 transition-transform hover:scale-105">
                <Headphones className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.8] text-slate-800" />
              </div>
              <h3 className="text-[11px] sm:text-sm lg:text-base font-bold text-slate-900 leading-tight">
                Expert Guidance
              </h3>
              <p className="hidden sm:block text-xs text-slate-500 leading-snug mt-1 max-w-[190px]">
                Personalised advice at every step.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="flex flex-col items-center text-center px-1 sm:px-3">
              <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#d4a359]/12 flex items-center justify-center text-slate-800 mb-1.5 sm:mb-3 transition-transform hover:scale-105">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.8] text-slate-800" />
              </div>
              <h3 className="text-[11px] sm:text-sm lg:text-base font-bold text-slate-900 leading-tight">
                Better Investment
              </h3>
              <p className="hidden sm:block text-xs text-slate-500 leading-snug mt-1 max-w-[190px]">
                Find properties that match your lifestyle and future goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. FEATURED PROPERTIES (PHASE 1 PRESERVED) ================= */}
      <section className="pt-8 sm:pt-16 pb-16 sm:pb-20 bg-[#F9F8F6]" data-purpose="featured-properties" id="properties">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#c58e3d] block mb-2 font-sans">
                FEATURED PROPERTIES
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071426] tracking-tight font-sans">
                Handpicked Properties in Rudrapur
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl font-normal">
                Explore our curated selection of residential plots, houses and property investments in Rudrapur and Udham Singh Nagar.
              </p>
            </div>

            {/* View All Properties Action */}
            <button
              onClick={() => onNavigate('properties')}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-slate-700/80 hover:border-[#d4a359] text-slate-800 hover:text-[#c58e3d] font-semibold text-sm transition-all duration-200 self-start md:self-auto group shrink-0"
            >
              <span>View All Properties</span>
              <ArrowRight className="w-4 h-4 stroke-[2] transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Properties Grid */}
          {/* Properties Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {featuredProperties.map((property) => {
              const isFav = favorites.includes(property.id);
              return (
                <article
                  key={property.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col group cursor-pointer"
                  data-purpose="property-card"
                  onClick={() => onNavigate('property-detail', property.slug)}
                >
                  {/* Thumbnail Container */}
                  <div className="relative h-48 sm:h-60 w-full overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Badges */}
                    <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 flex items-center gap-1.5">
                      <span className="bg-[#c58e3d]/90 backdrop-blur-sm text-white text-[11px] sm:text-xs font-semibold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full shadow-sm">
                        {property.tag}
                      </span>
                      {property.isDemo && (
                        <span className="bg-[#071426]/80 backdrop-blur-sm text-amber-200 text-[10px] font-medium px-2 py-0.5 rounded-full shadow-xs border border-amber-300/30">
                          Demo
                        </span>
                      )}
                    </div>
                    <button
                      aria-label="Add to favorites"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(property.id);
                      }}
                      className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md flex items-center justify-center text-white transition-colors"
                    >
                      <Heart className={`w-4 h-4 sm:w-5 sm:h-5 stroke-[2] ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-[#c58e3d] transition-colors leading-snug">
                        {property.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-slate-500 text-xs mt-1 sm:mt-1.5 mb-3 sm:mb-5">
                        <MapPin className="w-3.5 h-3.5 text-[#d4a359] shrink-0" />
                        <span>{property.location}</span>
                      </div>

                      {/* Specs Row */}
                      <div className="flex items-center gap-3.5 sm:gap-4 text-xs text-slate-600 font-medium py-2 sm:py-3 border-t border-slate-100">
                        {property.bhk && (
                          <div className="flex items-center gap-1.5">
                            <Bed className="w-4 h-4 text-slate-400" />
                            <span>{property.bhk}</span>
                          </div>
                        )}
                        {property.baths && (
                          <div className="flex items-center gap-1.5">
                            <Bath className="w-4 h-4 text-slate-400" />
                            <span>{property.baths}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1.5">
                          <Maximize2 className="w-4 h-4 text-slate-400" />
                          <span>{property.area}</span>
                        </div>
                        {property.type === 'Plot' && (
                          <div className="flex items-center gap-1.5">
                            <TreePine className="w-4 h-4 text-slate-400" />
                            <span>Gated Community</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Price & Link Button */}
                    <div className="pt-3 sm:pt-4 mt-1.5 sm:mt-2 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-xl sm:text-2xl font-bold text-slate-900">{property.price}</span>
                      </div>
                      <button
                        aria-label="View property details"
                        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#f9f8f6] group-hover:bg-[#d4a359] text-slate-700 group-hover:text-white flex items-center justify-center transition-colors"
                      >
                        <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 4. EXPLORE PROPERTY CATEGORIES ================= */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-100" id="categories" data-purpose="property-categories">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#c58e3d] block mb-2 font-sans">
                CURATED COLLECTIONS
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071426] tracking-tight font-sans">
                Explore Property Categories
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl font-normal">
                Choose the property type that fits your vision — from residential plots to independent homes and commercial corridors across Rudrapur.
              </p>
            </div>

            <button
              onClick={() => onNavigate('properties')}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#071426] hover:text-[#c58e3d] transition-colors self-start md:self-auto"
            >
              <span>All 5 Categories</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Categories 5-Card Responsive Carousel / Grid */}
          <div className="flex overflow-x-auto pb-4 snap-x sm:grid sm:grid-cols-2 lg:grid-cols-5 gap-5 no-scrollbar">
            {propertyCategories.map((category) => {
              const Icon = category.icon;
              return (
                <div
                  key={category.id}
                  onClick={() => onNavigate('properties', category.filter)}
                  className="snap-start shrink-0 w-[78vw] max-w-[270px] sm:w-auto group bg-[#fdfcfb] border border-slate-200/80 hover:border-[#d4a359] rounded-2xl overflow-hidden p-3.5 flex flex-col justify-between transition-all duration-300 hover:shadow-lg cursor-pointer hover:-translate-y-1"
                >
                  <div>
                    {/* Category Image Container */}
                    <div className="relative h-44 rounded-xl overflow-hidden mb-3.5 bg-slate-900">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      <span className="absolute bottom-2.5 left-2.5 bg-white/95 text-[#071426] text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                        {category.count}
                      </span>
                    </div>

                    {/* Title & Icon Header */}
                    <div className="flex items-center gap-2 mb-1.5">
                      <div className="w-7 h-7 rounded-lg bg-[#d4a359]/15 text-[#b87834] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 stroke-[2]" />
                      </div>
                      <h3 className="font-bold text-slate-900 text-base group-hover:text-[#b87834] transition-colors leading-tight">
                        {category.title}
                      </h3>
                    </div>

                    <p className="text-xs text-slate-500 leading-snug line-clamp-2 mb-3">
                      {category.description}
                    </p>
                  </div>

                  {/* Bottom Price & Link */}
                  <div className="pt-2.5 border-t border-slate-200/70 flex items-center justify-between text-xs">
                    <span className="font-extrabold text-[#071426]">{category.priceHint}</span>
                    <span className="font-bold text-[#b87834] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 5. ABOUT HIMVARA PROPERTY UTTARAKHAND (PREVIEW SECTION) ================= */}
      <section className="py-16 sm:py-20 bg-[#F9F8F6]" id="about-preview" data-purpose="about-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Image with Trust Badge */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3] bg-slate-900">
                <img
                  src={IMAGES.aboutInterior}
                  alt="Himvara Property Uttarakhand Office & Architectural Living Space"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl pointer-events-none"></div>
              </div>

              {/* Floating Trust Card */}
              <div className="absolute -bottom-5 -right-3 sm:-right-5 bg-white p-4 sm:p-5 rounded-2xl shadow-xl border border-slate-100 max-w-[220px]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#d4a359]/20 text-[#b87834] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6 stroke-[2]" />
                  </div>
                  <div>
                    <span className="block text-base font-extrabold text-slate-900 leading-tight">Guided</span>
                    <span className="text-[11px] font-semibold text-slate-500 leading-tight">Physical Site Tours</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Story Copy & Metrics */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#c58e3d] block mb-2 font-sans">
                ABOUT HIMVARA PROPERTY UTTARAKHAND
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#071426] tracking-tight leading-tight mb-3 font-sans">
                Your Trusted Real Estate Partner in Rudrapur & Uttarakhand
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm lg:text-base leading-relaxed mb-6">
                At <strong className="font-bold text-slate-800">Himvara Property Uttarakhand</strong>, we provide personalized guidance across Rudrapur, Dineshpur Road, Pentagon Colony, and surrounding Udham Singh Nagar corridors — connecting buyers with genuine opportunities, clear site walkthroughs, and direct local coordination.
              </p>

              {/* 4 Quick Stat Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6 pt-4 border-t border-slate-200/80">
                <div>
                  <span className="block text-lg sm:text-xl font-extrabold text-[#071426]">Curated</span>
                  <span className="text-[11px] sm:text-xs text-slate-500 font-medium">Local Properties</span>
                </div>
                <div>
                  <span className="block text-lg sm:text-xl font-extrabold text-[#071426]">Guided</span>
                  <span className="text-[11px] sm:text-xs text-slate-500 font-medium">Site Inspections</span>
                </div>
                <div>
                  <span className="block text-lg sm:text-xl font-extrabold text-[#071426]">10+</span>
                  <span className="text-[11px] sm:text-xs text-slate-500 font-medium">Prime Localities</span>
                </div>
                <div>
                  <span className="block text-lg sm:text-xl font-extrabold text-[#071426]">Direct</span>
                  <span className="text-[11px] sm:text-xs text-slate-500 font-medium">Advisory Support</span>
                </div>
              </div>

              {/* Action Buttons - Balanced Side-by-Side on Mobile */}
              <div className="flex flex-row items-center gap-2.5 sm:gap-3">
                <button
                  onClick={() => onNavigate('about')}
                  className="flex-1 sm:flex-initial h-11 sm:h-12 px-4 sm:px-6 rounded-full bg-[#071426] hover:bg-[#0c1e34] text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-md inline-flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-95"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={CONTACT_CONFIG.getTelLink()}
                  className="flex-1 sm:flex-initial h-11 sm:h-12 px-4 sm:px-5 rounded-full border border-slate-300 hover:border-[#d4a359] text-slate-800 hover:text-[#b87834] text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap active:scale-95"
                >
                  <Phone className="w-3.5 h-3.5 text-[#d4a359]" />
                  <span>Call Advisor</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 6. OUR SERVICES ================= */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-100" id="services" data-purpose="services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#c58e3d] block mb-2 font-sans">
              END-TO-END GUIDANCE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071426] tracking-tight font-sans">
              Comprehensive Real Estate Services
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              From your first shortlisted search to site visits, revenue checks, loan guidance, and possession in Uttarakhand.
            </p>
          </div>

          {/* 4 Core Services Bidirectional Animated Carousel (Mode A: Right → Left) */}
          <div className="mt-8">
            <PremiumCarousel
              id="home-services-carousel"
              direction="rtl"
              speed={34}
              cardWidthClass="w-[290px] sm:w-[320px]"
              ariaLabel="Himvara Property Uttarakhand Core Real Estate Services"
              items={[
                // Service 1: Personalized Site Tours
                <div
                  key="srv-1"
                  className="bg-[#fcfbf9] border border-slate-200/90 hover:border-[#d4a359] rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group h-[360px]"
                >
                  <div>
                    <div className="relative h-36 w-full overflow-hidden bg-slate-900">
                      <img
                        src={IMAGES.properties.villa1}
                        alt="Personalised Site Tours in Rudrapur"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"></div>
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 text-[#071426] text-[10px] font-bold shadow-xs">
                        <MapPin className="w-3 h-3 text-[#d4a359]" />
                        <span>Accompanied Visits</span>
                      </div>
                      <span className="absolute bottom-2.5 left-2.5 text-white text-xs font-bold font-serif drop-shadow-xs">
                        Rudrapur & Dineshpur Corridors
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-[#b87834] transition-colors mb-1">
                        Personalised Site Tours
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                        Accompanied physical walkthroughs with local advisors reviewing dimensions, road connectivity, and surroundings.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 pt-0">
                    <button
                      onClick={() => setScheduleModalOpen(true)}
                      className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-[#d4a359] text-slate-800 hover:text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <span>Schedule a Visit</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>,

                // Service 2: Legal & Revenue Guidance
                <div
                  key="srv-2"
                  className="bg-[#fcfbf9] border border-slate-200/90 hover:border-[#d4a359] rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group h-[360px]"
                >
                  <div>
                    <div className="relative h-36 w-full overflow-hidden bg-slate-900">
                      <img
                        src={IMAGES.properties.commercial1}
                        alt="Revenue and Title Scrutiny in Uttarakhand"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"></div>
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 text-[#071426] text-[10px] font-bold shadow-xs">
                        <FileText className="w-3 h-3 text-[#d4a359]" />
                        <span>Title & Revenue Check</span>
                      </div>
                      <span className="absolute bottom-2.5 left-2.5 text-white text-xs font-bold font-serif drop-shadow-xs">
                        Title & Registry Guidance
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-[#b87834] transition-colors mb-1">
                        Revenue & Title Scrutiny
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                        Title deed checks, registry verification, municipal approvals, and statutory compliance guidance before any token advance.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 pt-0">
                    <button
                      onClick={() => onNavigate('contact')}
                      className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-[#d4a359] text-slate-800 hover:text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <span>Inquire Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>,

                // Service 3: Home Loan Assistance
                <div
                  key="srv-3"
                  className="bg-[#fcfbf9] border border-slate-200/90 hover:border-[#d4a359] rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group h-[360px]"
                >
                  <div>
                    <div className="relative h-36 w-full overflow-hidden bg-slate-900">
                      <img
                        src={IMAGES.properties.house1}
                        alt="Home Loan Assistance with Top Banks in Uttarakhand"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"></div>
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 text-[#071426] text-[10px] font-bold shadow-xs">
                        <Calculator className="w-3 h-3 text-[#d4a359]" />
                        <span>Fast-Track Loan</span>
                      </div>
                      <span className="absolute bottom-2.5 left-2.5 text-white text-xs font-bold font-serif drop-shadow-xs">
                        SBI • HDFC • PNB Partners
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-[#b87834] transition-colors mb-1">
                        Home Loan Assistance
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                        Tie-ups with leading banking partners for swift loan approvals, preferential interest rates, and minimal paperwork.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 pt-0">
                    <button
                      onClick={() => onNavigate('property-detail', 'residential-plot-dineshpur-road')}
                      className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-[#d4a359] text-slate-800 hover:text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <span>Calculate EMI</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>,

                // Service 4: Investment Advisory
                <div
                  key="srv-4"
                  className="bg-[#fcfbf9] border border-slate-200/90 hover:border-[#d4a359] rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group h-[360px]"
                >
                  <div>
                    <div className="relative h-36 w-full overflow-hidden bg-slate-900">
                      <img
                        src={IMAGES.skylineCorridor}
                        alt="High Return Investment Opportunities in Uttarakhand"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent"></div>
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/95 text-[#071426] text-[10px] font-bold shadow-xs">
                        <TrendingUp className="w-3 h-3 text-[#d4a359]" />
                        <span>High Growth Corridors</span>
                      </div>
                      <span className="absolute bottom-2.5 left-2.5 text-white text-xs font-bold font-serif drop-shadow-xs">
                        Kichha Road & Highway Corridors
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-[#b87834] transition-colors mb-1">
                        Investment Advisory
                      </h3>
                      <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                        Strategic growth forecasting and capital appreciation opportunities across emerging Rudrapur and highway infrastructure corridors.
                      </p>
                    </div>
                  </div>
                  <div className="p-4 pt-0">
                    <a
                      href={CONTACT_CONFIG.getWhatsAppLink(undefined, 'Investment Advisory')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-[#25D366] text-slate-800 hover:text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                      <span>Consult on WhatsApp</span>
                    </a>
                  </div>
                </div>,
              ]}
            />
          </div>
        </div>
      </section>

      {/* ================= 7. PROPERTY TOURS & INSTAGRAM REELS ================= */}
      <section className="py-16 sm:py-20 bg-[#F9F8F6]" id="tours" data-purpose="video-tours-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#c58e3d] block mb-2 font-sans">
                WATCH & EXPERIENCE
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071426] tracking-tight font-sans">
                Property Tours & Instagram Reels
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl font-normal">
                Watch video walkthroughs and short reels showing every angle of prime properties in Rudrapur and Uttarakhand before scheduling your visit.
              </p>
            </div>

            <a
              href={CONTACT_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-300 text-xs font-bold text-slate-800 transition shadow-xs self-start md:self-auto shrink-0"
            >
              <Instagram className="w-4 h-4 text-rose-500" />
              <span>Follow on Instagram</span>
            </a>
          </div>

          {/* 4 Video Reel Cards Carousel (Mode B: Left → Right Animated Carousel) */}
          <div className="mb-10">
            <PremiumCarousel
              id="home-reels-carousel"
              direction="ltr"
              speed={32}
              cardWidthClass="w-[280px] sm:w-[310px]"
              ariaLabel="Rudrapur Property Video Walkthroughs and Reels"
              items={propertyTours.map((tour) => (
                <div
                  key={tour.id}
                  onClick={() => onNavigate('property-detail', tour.propertySlug)}
                  className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-[#d4a359] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer h-[350px]"
                >
                  {/* Video Reel Mockup Thumbnail */}
                  <div className="relative h-48 w-full overflow-hidden bg-slate-950 shrink-0">
                    <img
                      src={tour.image}
                      alt={tour.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                    {/* Play Button Indicator */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-11 h-11 rounded-full bg-white/95 group-hover:bg-[#d4a359] text-slate-900 group-hover:text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-all">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </div>
                    </div>

                    {/* Duration Tag */}
                    <span className="absolute bottom-2.5 right-2.5 bg-black/70 backdrop-blur-xs text-white text-[10px] font-mono px-2 py-0.5 rounded">
                      {tour.duration}
                    </span>

                    {/* Category Tag */}
                    <span className="absolute top-2.5 left-2.5 bg-[#d4a359] text-[#071426] text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                      {tour.tag}
                    </span>
                  </div>

                  {/* Card Info */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm group-hover:text-[#b87834] transition-colors leading-snug mb-1 line-clamp-1">
                        {tour.title}
                      </h3>
                      <div className="flex items-center gap-1 text-slate-500 text-xs">
                        <MapPin className="w-3.5 h-3.5 text-[#b87834] shrink-0" />
                        <span className="truncate">{tour.location}</span>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-400 font-medium">On-Site Walkthrough</span>
                      <span className="text-[#b87834] font-bold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        <span>View Reel</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            />
          </div>

          {/* Social Proof Banner - Elevated Luxury 3D Presentation */}
          <div className="bg-gradient-to-r from-[#071426] via-[#0b1e38] to-[#071426] rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl border border-white/10 relative overflow-hidden">
            {/* Subtle Gold Ambient Radial Glow */}
            <div className="absolute right-0 top-0 w-80 h-80 bg-[#d4a359]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center gap-4 relative z-10">
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#d4a359] to-[#8f6323] p-[1.5px] shadow-lg shrink-0">
                <div className="w-full h-full rounded-[14px] bg-[#071426] flex items-center justify-center">
                  <Instagram className="w-6 h-6 text-[#e5b268]" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white leading-tight">
                  Follow @yugark.in on Instagram
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  New video walkthroughs, plot tours, and Rudrapur property updates posted regularly.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto relative z-10">
              <a
                href={CONTACT_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 md:flex-initial text-center px-5 py-2.5 rounded-full bg-gradient-to-r from-[#d4a359] to-[#c58e3d] hover:from-[#e5b268] hover:to-[#d4a359] text-[#071426] font-bold text-xs uppercase tracking-wider transition shadow-md whitespace-nowrap active:scale-95"
              >
                Watch Reels on Instagram
              </a>
              <button
                onClick={() => setScheduleModalOpen(true)}
                className="flex-1 md:flex-initial text-center px-5 py-2.5 rounded-full border border-white/30 hover:border-white text-white font-bold text-xs uppercase tracking-wider transition whitespace-nowrap active:scale-95"
              >
                Book Site Tour
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 8. WHY CHOOSE HIMVARA PROPERTY UTTARAKHAND ================= */}
      <section className="w-full bg-[#071426] overflow-hidden" id="why-choose" data-purpose="story-and-value">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Side: Cozy Luxury Living Room Image with Handwritten Title */}
          <div className="relative min-h-[420px] lg:min-h-[560px] w-full overflow-hidden flex items-center p-8 sm:p-12">
            <img
              src={IMAGES.aboutInterior}
              alt="Luxury Living Room Interior"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            {/* Soft Tint Mask */}
            <div className="absolute inset-0 bg-slate-950/20 backdrop-brightness-95"></div>
            {/* Artistic Calligraphy Overlay */}
            <div className="relative z-10 max-w-xs sm:max-w-sm -rotate-6 transform">
              <p className="font-script text-3xl sm:text-4xl lg:text-5xl font-bold text-[#142337] leading-[1.15] drop-shadow-sm select-none">
                A Better Tomorrow Starts with the Right Property
              </p>
            </div>
          </div>

          {/* Right Side: Why Choose Content Block */}
          <div className="bg-[#071426] text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-center relative">
            {/* Subtle Gold Skyscraper Vector Background Pattern */}
            <div className="absolute right-4 bottom-4 opacity-15 pointer-events-none hidden sm:block">
              <svg className="w-48 h-64 stroke-[#e5b268] stroke-[1.2]" fill="none" viewBox="0 0 200 300">
                <rect height="220" width="40" x="20" y="80"></rect>
                <rect height="260" width="50" x="70" y="40"></rect>
                <rect height="290" width="45" x="130" y="10"></rect>
                <line x1="20" x2="60" y1="120" y2="120"></line>
                <line x1="20" x2="60" y1="160" y2="160"></line>
                <line x1="70" x2="120" y1="80" y2="80"></line>
                <line x1="70" x2="120" y1="120" y2="120"></line>
                <line x1="130" x2="175" y1="60" y2="60"></line>
                <line x1="130" x2="175" y1="100" y2="100"></line>
              </svg>
            </div>

            <div className="relative z-10 max-w-xl">
              {/* Overline */}
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#e5b268] block mb-3 font-sans">
                WHY CHOOSE HIMVARA PROPERTY UTTARAKHAND
              </span>

              {/* Main Header */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4 font-sans">
                More Than Properties.<br />
                <span className="text-white">A Better Tomorrow.</span>
              </h2>

              {/* Descriptive Copy */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-10 font-normal">
                From property tours to investment insights, we make your real estate journey in{' '}
                <strong className="text-white font-semibold">Rudrapur & Uttarakhand</strong> simple, transparent and rewarding.
              </p>

              {/* 3 Micro Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10">
                {/* Item 1 */}
                <div className="flex flex-col items-start gap-2.5">
                  <div className="text-[#e5b268]">
                    <MapPin className="w-6 h-6 stroke-[1.8]" />
                  </div>
                  <span className="text-sm font-semibold text-slate-100 leading-snug">
                    Prime Locations Across Rudrapur & Udham Singh Nagar
                  </span>
                </div>

                {/* Item 2 */}
                <div className="flex flex-col items-start gap-2.5">
                  <div className="text-[#e5b268]">
                    <HomeIcon className="w-6 h-6 stroke-[1.8]" />
                  </div>
                  <span className="text-sm font-semibold text-slate-100 leading-snug">
                    Wide Range of Properties
                  </span>
                </div>

                {/* Item 3 */}
                <div className="flex flex-col items-start gap-2.5">
                  <div className="text-[#e5b268]">
                    <Sparkles className="w-6 h-6 stroke-[1.8]" />
                  </div>
                  <span className="text-sm font-semibold text-slate-100 leading-snug">
                    Expert Support at Every Step
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 9. CONTACT & ENQUIRY (FUNCTIONAL CALL & WHATSAPP) ================= */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200/80" id="contact-enquiry" data-purpose="contact-and-enquiry">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Direct Call & WhatsApp Connect Actions */}
            <div className="lg:col-span-6 flex flex-col justify-start">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#c58e3d] block mb-2 font-sans">
                DIRECT COMMUNICATION
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#071426] tracking-tight leading-tight mb-4 font-sans">
                Ready to Find Your Dream Property?
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-8">
                Speak directly with our senior property advisors or drop a WhatsApp message. We are ready to answer your questions, arrange physical site visits, and share floor plans.
              </p>

              {/* Compact Direct Communication Action Buttons */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {/* Button 1: Call Now */}
                <a
                  href={CONTACT_CONFIG.getTelLink()}
                  className="h-11 sm:h-12 px-3 sm:px-4 rounded-xl bg-[#071426] hover:bg-[#0c1e34] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95"
                >
                  <Phone className="w-4 h-4 text-[#d4a359]" />
                  <span>Call Now</span>
                </a>

                {/* Button 2: Chat on WhatsApp */}
                <a
                  href={CONTACT_CONFIG.getWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 sm:h-12 px-3 sm:px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-white" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Business Location & Hours */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 text-xs text-slate-600 space-y-2">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#b87834] shrink-0 mt-0.5" />
                  <span>{CONTACT_CONFIG.address}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#b87834] shrink-0" />
                  <span>{CONTACT_CONFIG.timing}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#b87834] shrink-0" />
                  {CONTACT_CONFIG.email ? (
                    <a href={`mailto:${CONTACT_CONFIG.email}`} className="hover:text-slate-900 font-semibold">
                      {CONTACT_CONFIG.email}
                    </a>
                  ) : (
                    <span className="italic text-slate-400">{CONTACT_CONFIG.displayEmailNotice}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Inline Quick Enquiry Form (~40% less vertical height on mobile) */}
            <div className="lg:col-span-6 bg-white p-4 sm:p-7 rounded-2xl sm:rounded-3xl border border-slate-200/90 shadow-md">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#c58e3d] block mb-0.5 sm:mb-1">
                ONLINE ENQUIRY
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#071426] mb-1">
                Send Us a Message
              </h3>
              <p className="text-xs text-slate-500 mb-3 sm:mb-4">
                Fill out the quick form below and our dedicated property advisor will assist you with matching options.
              </p>

              {contactSubmitted ? (
                <div className="py-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">Enquiry Ready for Dispatch</h4>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-slate-900">{contactName || 'there'}</span>. Your enquiry for <span className="font-semibold">{contactType}</span> in Rudrapur is prepared for direct delivery to our advisory desk.
                  </p>

                  <div className="pt-2 space-y-2 max-w-sm mx-auto">
                    <a
                      href={contactWaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold py-2.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-xs"
                    >
                      <WhatsAppIcon className="w-4 h-4 fill-current" />
                      <span>Continue to WhatsApp ({CONTACT_CONFIG.displayWhatsApp})</span>
                    </a>

                    <a
                      href={CONTACT_CONFIG.getTelLink()}
                      className="w-full bg-[#071426] hover:bg-[#0c1e34] text-white font-bold py-2 px-4 rounded-xl transition-all flex items-center justify-center gap-2 text-xs"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#d4a359]" />
                      <span>Call Advisor Directly ({CONTACT_CONFIG.primaryPhone.replace('+91', '')})</span>
                    </a>

                    <button
                      onClick={() => {
                        setContactSubmitted(false);
                        setContactName('');
                        setContactPhone('');
                        setContactMessage('');
                        setContactError('');
                      }}
                      className="text-xs text-slate-400 hover:text-slate-700 underline block mx-auto pt-1"
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-2.5 sm:space-y-3.5">
                  {contactError && (
                    <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                      {contactError}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full text-xs px-3.5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-slate-200 focus:border-[#d4a359] focus:outline-none bg-slate-50/50"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Phone Number (Required)
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        className="w-full text-xs px-3.5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl border border-slate-200 focus:border-[#d4a359] focus:outline-none bg-slate-50/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Interested Property Type
                    </label>
                    <div className="grid grid-cols-5 gap-1.5 text-xs">
                      {['Villa', 'Plot', 'House', 'Apartment', 'Commercial'].map((typeOption) => (
                        <button
                          type="button"
                          key={typeOption}
                          onClick={() => setContactType(typeOption)}
                          className={`py-1.5 px-1 text-center rounded-lg border transition-all text-[11px] ${
                            contactType === typeOption
                              ? 'border-[#d4a359] bg-[#fdf8f0] text-[#b87834] font-bold'
                              : 'border-slate-200 text-slate-600 hover:border-slate-300'
                          }`}
                        >
                          {typeOption}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Message / Preferred Location (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="e.g. Looking for an independent plot or house on Dineshpur Road..."
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      className="w-full text-xs px-3.5 py-2 rounded-lg sm:rounded-xl border border-slate-200 focus:border-[#d4a359] focus:outline-none bg-slate-50/50 resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 sm:py-3 bg-[#071426] hover:bg-[#0c1e34] text-white font-bold text-xs uppercase tracking-wider rounded-lg sm:rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    <span>Submit Enquiry</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <p className="text-[10px] text-center text-slate-400">
                    We value your privacy. Direct response from Himvara Property Uttarakhand advisors.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Schedule Visit Modal for homepage CTAs */}
      <ScheduleVisitModal
        property={featuredProperties[0] || properties[0]}
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
      />
    </div>
  );
};
