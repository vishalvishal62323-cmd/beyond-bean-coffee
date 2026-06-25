import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Original assets
import heroImage from "@assets/image_1782228501318.png";
import icedCoffeeImage from "@assets/image_1782229011562.png";
import foodSpreadImage from "@assets/image_1782229046338.png";
import mangoIceCreamImage from "@assets/image_1782228870413.png";

// New assets
import sonaliReviewImg from "@assets/image_1782234764268.png";
import menuSpecialsImg from "@assets/image_1782378350573.png";
import brownieImg from "@assets/image_1782378955284.png";
import menuPage1Img from "@assets/image_1782377765309.png";
import menuPage2Img from "@assets/image_1782377623819.png";
import interiorBoothImg from "@assets/image_1782379895373.png";
import interiorArchImg from "@assets/image_1782233700018.png";
import exteriorImg from "@assets/image_1782233717286.png";
import counterBarImg from "@assets/image_1782379832753.png";
import gallerySlot4Img from "@assets/image_1782381018600.png";
import gallerySlot5Img from "@assets/image_1782381100439.png";
import burgerImg from "@assets/image_1782233798290.png";
import pizzaImg from "@assets/image_1782233810248.png";

const NAV_LINKS = ['Story', 'Menu', 'Atmosphere', 'Reviews', 'Visit'];

const REVIEWS = [
  {
    author: "Shrikant Patil",
    subtitle: "11 reviews in Bengaluru",
    rating: 5,
    timeAgo: "2 months ago",
    meta: "Dinner  ·  ₹800–1,000",
    text: "Except place for ice cream lovers. They make fresh ice creams in front of you. Reasonable prices, calm ambience, cheerful staff... owner Beyon is kind and welcoming... must try the coffee from his own coffee plantation.",
    details: [
      { label: "Food", value: "5" },
      { label: "Service", value: "5" },
      { label: "Atmosphere", value: "5" },
      { label: "Noise level", value: "Quiet, easy to talk" },
      { label: "Group size", value: "3–4 people and Suitable for all group sizes" },
    ],
    initial: "S",
    color: "#5BA89A",
  },
  {
    author: "Rehan",
    subtitle: "44 reviews in Bengaluru",
    rating: 5,
    timeAgo: "a month ago",
    meta: "Dine in  ·  Other  ·  ₹400–600",
    text: "One of the best place to be, I have not tried other thing except Ice Cream and Coffee and they are best. Definitely Worth Giving it a try. I liked the Mixed Berry and the Cappuccino.",
    details: [
      { label: "Food", value: "5" },
      { label: "Service", value: "5" },
      { label: "Atmosphere", value: "5" },
      { label: "Reservation", value: "Walk-ins only" },
      { label: "Recommendation for vegetarians", value: "Highly recommend" },
      { label: "Dietary restrictions", value: "They also do the Almond Milk" },
      { label: "Parking space", value: "Plenty of parking" },
      { label: "Wheelchair accessibility", value: "No Wheel Chair Accessibility" },
    ],
    initial: "R",
    color: "#C47B4E",
  },
  {
    author: "Akash P",
    subtitle: "7 coffee shop reviews",
    rating: 4,
    timeAgo: "2 months ago",
    meta: "Other  ·  ₹200–400",
    text: "I had pineapple fruit ice cream (₹195). This is real fruit ice cream and you get the pineapple pulp flavour really well. They prepare by putting fruit pulp in the ice cream churner right in front of us. The cost is a bit high, but the quantity of ice cream is really plenty. The taste and quality of ice cream was very good as well. The service was good. Since it's a small place it might take some time to get the order. The waiters were responsive and good. The ambience was good as well. Overall a very satisfactory experience! Definitely worth a visit!",
    details: [
      { label: "Food", value: "4" },
      { label: "Service", value: "4" },
      { label: "Atmosphere", value: "4" },
      { label: "Noise level", value: "Quiet, easy to talk" },
      { label: "Group size", value: "Suitable for all group sizes" },
    ],
    initial: "A",
    color: "#4A7C59",
  },
];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-4 h-4 fill-[#5BA89A] text-[#5BA89A]" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeMenuTab, setActiveMenuTab] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const heroY = scrollY * 0.35;
  const heroOpacity = Math.max(0, 1 - scrollY / 600);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const menuTabs = [
    { label: 'Specials', img: menuSpecialsImg },
    { label: 'Full Menu', img: menuPage1Img },
    { label: 'Food Menu', img: menuPage2Img },
  ];

  return (
    <div className="bg-[#FAF8F4] text-[#1C1712] min-h-screen font-sans">

      {/* ── NAVBAR ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#FAF8F4]/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.08)]'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <span className={`font-serif text-xl tracking-tight transition-colors duration-300 ${scrolled ? 'text-[#1C1712]' : 'text-white'}`}>
            Beyond Bean Coffee
          </span>

          <ul className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <button
                  onClick={() => scrollTo(link)}
                  className={`text-sm tracking-wide transition-colors duration-300 cursor-pointer hover:opacity-60 ${scrolled ? 'text-[#1C1712]' : 'text-white'}`}
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>

          <a
            href="tel:06364645909"
            className={`hidden md:inline-flex items-center gap-2 text-sm font-medium px-5 py-2 rounded-full border transition-all duration-300 ${
              scrolled
                ? 'border-[#1C1712] text-[#1C1712] hover:bg-[#1C1712] hover:text-white'
                : 'border-white text-white hover:bg-white hover:text-[#1C1712]'
            }`}
          >
            Reserve a Table
          </a>

          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            <div className={`space-y-1.5 transition-colors ${scrolled ? 'text-[#1C1712]' : 'text-white'}`}>
              <span className={`block h-0.5 w-6 bg-current transition-transform ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-0.5 w-6 bg-current transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-6 bg-current transition-transform ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-[#FAF8F4] border-t border-[#E8E0D4] overflow-hidden"
            >
              <ul className="px-6 py-4 space-y-4">
                {NAV_LINKS.map((link) => (
                  <li key={link}>
                    <button onClick={() => scrollTo(link)} className="text-[#1C1712] text-base w-full text-left py-1 hover:opacity-60 transition-opacity">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── HERO ── */}
      <section className="relative h-screen w-full overflow-hidden flex items-end">
        <div
          className="absolute inset-0"
          style={{ transform: `translateY(${heroY}px)`, opacity: heroOpacity }}
        >
          <img src={heroImage} alt="Beyond Bean Coffee glowing logo at night" className="w-full h-full object-cover object-center scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 pb-20 md:pb-28">
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={0}
            className="text-[#5BA89A] text-sm font-medium tracking-[0.2em] uppercase mb-4">
            Brigade Road, Bengaluru
          </motion.p>
          <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
            className="font-serif text-white text-5xl md:text-7xl lg:text-8xl leading-[1.02] max-w-3xl mb-8">
            A café built for lingering.
          </motion.h1>
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={2} className="flex flex-col sm:flex-row gap-4 items-start">
            <button onClick={() => scrollTo('Visit')} className="px-8 py-3.5 bg-[#5BA89A] text-white rounded-full text-sm font-semibold tracking-wide hover:bg-[#4A9186] transition-colors">
              Find Us
            </button>
            <button onClick={() => scrollTo('Menu')} className="px-8 py-3.5 border border-white/50 text-white rounded-full text-sm font-semibold tracking-wide hover:border-white hover:bg-white/10 transition-all">
              Explore Menu
            </button>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}
            className="mt-14 flex items-center gap-6 border-t border-white/20 pt-8">
            <div>
              <p className="text-white text-2xl font-serif">4.7</p>
              <div className="mt-1"><StarRating /></div>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <p className="text-white/70 text-sm max-w-xs leading-relaxed">
              184 Google reviews — "Perfect place to sit, get work done, food is amazing."
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-8 right-10 z-10 hidden md:flex items-center gap-2 text-white/50 text-xs tracking-widest uppercase">
          <span>Scroll</span>
          <div className="w-8 h-px bg-white/30" />
        </div>
      </section>

      {/* ── STORY ── */}
      <section id="story" className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-20 items-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <p className="text-[#5BA89A] text-xs font-medium tracking-[0.2em] uppercase mb-5">Our Story</p>
            <h2 className="font-serif text-4xl md:text-5xl leading-[1.1] mb-7 text-[#1C1712]">
              Artisanal, unhurried,<br />and a little bit special.
            </h2>
            <p className="text-[#6B5E4E] leading-8 mb-6 text-base">
              Tucked inside The Monarch Hotel on Brigade Road, Beyond Bean Coffee was born from a simple belief — that a great cup of coffee and a beautifully crafted meal can anchor your whole day.
            </p>
            <p className="text-[#6B5E4E] leading-8 text-base">
              Whether you're a creative pulling an afternoon shift, a couple looking for the right corner booth, or friends splitting a plate of nachos — there's a spot here with your name on it.
            </p>
            <div className="mt-12 grid grid-cols-3 gap-8 border-t border-[#E8E0D4] pt-10">
              {[['8 am', 'Opens daily'], ['184', 'Google reviews'], ['₹200–400', 'Per person']].map(([val, label]) => (
                <div key={label}>
                  <p className="font-serif text-2xl text-[#1C1712] mb-1">{val}</p>
                  <p className="text-xs text-[#9E8E7E] tracking-wide">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1} className="relative">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <img src={exteriorImg} alt="Beyond Bean Coffee storefront on Brigade Road" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 max-w-[200px]">
              <StarRating />
              <p className="mt-2 text-sm font-medium text-[#1C1712] leading-snug">"Chill vibes, amazing food."</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MENU ── */}
      <section id="menu" className="py-24 bg-[#1C1712]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
            <div>
              <p className="text-[#5BA89A] text-xs font-medium tracking-[0.2em] uppercase mb-4">What We Make</p>
              <h2 className="font-serif text-4xl md:text-5xl text-white leading-tight">Good food. Honest coffee.</h2>
            </div>
            <p className="text-white/50 text-sm max-w-xs leading-relaxed">
              From real-fruit ice cream to lamb burgers and filter coffee — every item is crafted with care.
            </p>
          </div>

          {/* Menu card tabs */}
          <div className="flex gap-3 mb-6">
            {menuTabs.map((tab, i) => (
              <button
                key={tab.label}
                onClick={() => setActiveMenuTab(i)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  activeMenuTab === i
                    ? 'bg-[#5BA89A] text-white'
                    : 'border border-white/20 text-white/60 hover:border-white/50 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <motion.div
            key={activeMenuTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl mb-12 bg-white"
          >
            <img
              src={menuTabs[activeMenuTab].img}
              alt={`${menuTabs[activeMenuTab].label} menu`}
              className="w-full h-auto"
            />
          </motion.div>

          {/* Category quick-list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden">
            {[
              { label: 'Beverages', items: ['Filter Coffee', 'Cold Coffee', 'Caramel Iced Latte', 'Hazelnut Latte', 'Hot Chocolate', 'Matcha Latte'] },
              { label: 'Starters', items: ['Beyond Nachos', 'Cheese Chili Toast', 'Garlic Bread', 'Salads'] },
              { label: 'Mains', items: ['Pasta (Rose / Arrabiata)', 'Lamb Burger', 'Veg Burger', 'Margherita Pizza', 'Paneer Pizza'] },
              { label: 'Desserts', items: ['Real-Fruit Soft Serve', 'Freshly Churned Mango Ice Cream', 'Real Fruit Ice Cream'] },
            ].map((cat, i) => (
              <motion.div
                key={cat.label}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i * 0.1}
                className="bg-[#231F19] p-8 md:p-10"
              >
                <p className="text-[#5BA89A] text-xs font-medium tracking-[0.2em] uppercase mb-5">{cat.label}</p>
                <ul className="space-y-3">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-white/80 text-base">
                      <span className="w-1 h-1 rounded-full bg-[#5BA89A] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOD HIGHLIGHTS ── */}
      <section className="py-24 bg-[#F2EDE5]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-16">
            <p className="text-[#5BA89A] text-xs font-medium tracking-[0.2em] uppercase mb-4">From The Kitchen</p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1C1712]">Every plate, a reason to return.</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { img: burgerImg, label: 'Lamb Burger' },
              { img: pizzaImg, label: 'Paneer Pizza' },
              { img: brownieImg, label: 'Espresso Brownie' },
              { img: mangoIceCreamImage, label: 'Mango Soft Serve' },
            ].map(({ img, label }, i) => (
              <motion.div
                key={label}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i * 0.1}
                className="group relative rounded-2xl overflow-hidden aspect-square"
              >
                <img src={img} alt={label} className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <p className="absolute bottom-4 left-4 text-white text-sm font-medium">{label}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="group relative rounded-2xl overflow-hidden h-64"
            >
              <img src={icedCoffeeImage} alt="Signature Iced Coffee" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute bottom-4 left-4 text-white text-sm font-medium">Signature Iced Coffee</p>
            </motion.div>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              custom={1}
              className="group relative rounded-2xl overflow-hidden h-64"
            >
              <img src={foodSpreadImage} alt="Full Food Spread" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <p className="absolute bottom-4 left-4 text-white text-sm font-medium">The Full Spread</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── ATMOSPHERE ── */}
      <section id="atmosphere" className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="text-center mb-20">
            <p className="text-[#5BA89A] text-xs font-medium tracking-[0.2em] uppercase mb-4">The Space</p>
            <h2 className="font-serif text-4xl md:text-6xl text-[#1C1712] leading-tight max-w-2xl mx-auto">
              Every corner deserves a good photograph.
            </h2>
          </div>

          {/* Masonry-style gallery with 6 interior shots */}
          <div className="grid grid-cols-12 gap-4">
            {/* Row 1 */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="col-span-12 md:col-span-8 h-80 rounded-2xl overflow-hidden group">
              <img src={interiorArchImg} alt="Arched windows with tropical view" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1}
              className="col-span-12 md:col-span-4 h-80 rounded-2xl overflow-hidden group">
              <img src={counterBarImg} alt="Coffee bar and display counter" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </motion.div>

            {/* Row 2 */}
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={0.1}
              className="col-span-12 md:col-span-4 h-80 rounded-2xl overflow-hidden group">
              <img src={interiorBoothImg} alt="Booth seating with pizza and coffee" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={0.2}
              className="col-span-12 md:col-span-4 h-80 rounded-2xl overflow-hidden group">
              <img src={gallerySlot4Img} alt="Beyond Bean Coffee arch entrance" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={0.3}
              className="col-span-12 md:col-span-4 h-80 rounded-2xl overflow-hidden group">
              <img src={gallerySlot5Img} alt="Beyond Bean Coffee interior through glass" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              { title: 'Dine-in & Takeaway', desc: 'Stay as long as you like. Or grab it and go.' },
              { title: 'Work-friendly', desc: 'Fast Wi-Fi, ample sockets, and great coffee to fuel deep work.' },
              { title: 'Live Music Vibes', desc: 'Curated ambient and pop playlists for the right mood, always.' },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i * 0.1}
                className="border-t border-[#E8E0D4] pt-6"
              >
                <h3 className="font-serif text-xl text-[#1C1712] mb-2">{f.title}</h3>
                <p className="text-[#6B5E4E] text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section id="reviews" className="py-24 bg-[#F2EDE5]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
            <div>
              <p className="text-[#5BA89A] text-xs font-medium tracking-[0.2em] uppercase mb-4">Guest Reviews</p>
              <h2 className="font-serif text-4xl md:text-5xl text-[#1C1712]">Loved by Bangalore.</h2>
            </div>
            <div>
              <p className="font-serif text-5xl text-[#1C1712]">4.7</p>
              <StarRating />
              <p className="text-xs text-[#9E8E7E] mt-1">184 Google reviews</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {REVIEWS.map((r, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                custom={i * 0.12}
                className="bg-white rounded-2xl p-6 shadow-sm flex flex-col"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                    style={{ backgroundColor: r.color }}>
                    {r.initial}
                  </div>
                  <div>
                    <p className="font-semibold text-[#1C1712] text-sm leading-tight">{r.author}</p>
                    <p className="text-xs text-[#9E8E7E]">{r.subtitle}</p>
                  </div>
                </div>
                {/* Stars + time */}
                <div className="flex items-center gap-2 mb-1">
                  <StarRating count={r.rating} />
                  <span className="text-xs text-[#9E8E7E]">{r.timeAgo}</span>
                </div>
                {/* Meta (meal type / price) */}
                <p className="text-xs text-[#9E8E7E] mb-3">{r.meta}</p>
                {/* Review text */}
                <p className="text-sm text-[#1C1712] leading-relaxed flex-1 mb-4">{r.text}</p>
                {/* Detail box */}
                <div className="bg-[#F5F3EF] rounded-xl p-4 space-y-2">
                  {r.details.map((d) => (
                    <div key={d.label} className="flex gap-1 text-xs text-[#1C1712]">
                      <span className="font-semibold shrink-0">{d.label}:</span>
                      <span className="text-[#6B5E4E]">{d.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Review photo */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="max-w-md mx-auto">
            <img src={sonaliReviewImg} alt="Sonali Dmello 5-star review" className="w-full h-auto bg-white p-4 rounded-2xl shadow-sm" />
          </motion.div>
        </div>
      </section>

      {/* ── VISIT ── */}
      <section id="visit" className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-20 items-start">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <p className="text-[#5BA89A] text-xs font-medium tracking-[0.2em] uppercase mb-5">Plan Your Visit</p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1C1712] leading-tight mb-12">
              We're open late,<br />seven days a week.
            </h2>

            <div className="space-y-6">
              <div className="flex gap-5 border-t border-[#E8E0D4] pt-6">
                <div className="w-5 h-5 mt-0.5 shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#5BA89A]">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#9E8E7E] uppercase tracking-wide mb-1">Address</p>
                  <p className="text-[#1C1712] leading-relaxed">
                    The Monarch Hotel, 54, Brigade Rd<br />
                    Shantha Nagar, Ashok Nagar<br />
                    Bengaluru, Karnataka 560001
                  </p>
                </div>
              </div>

              <div className="flex gap-5 border-t border-[#E8E0D4] pt-6">
                <div className="w-5 h-5 mt-0.5 shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#5BA89A]">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#9E8E7E] uppercase tracking-wide mb-1">Hours</p>
                  <div className="text-[#1C1712] space-y-1">
                    <p>Mon – Fri &nbsp;&nbsp; 8:00 am – 11:30 pm</p>
                    <p>Sat – Sun &nbsp; 8:00 am – 12:30 am</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-5 border-t border-[#E8E0D4] pt-6">
                <div className="w-5 h-5 mt-0.5 shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-[#5BA89A]">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#9E8E7E] uppercase tracking-wide mb-1">Reservations</p>
                  <a href="tel:06364645909" className="text-[#1C1712] hover:text-[#5BA89A] transition-colors">063646 45909</a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={1} className="flex flex-col gap-5">
            <div className="rounded-2xl overflow-hidden shadow-lg" style={{ height: '360px' }}>
              <iframe
                title="Beyond Bean Coffee Location"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.023847!2d77.6072584!3d12.9725843!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae167b33a1a8f7%3A0xf0b9e22f1af23ed4!2sBeyond%20Bean%20Coffee!5e0!3m2!1sen!2sin!4v1687000000000!5m2!1sen!2sin"
              />
            </div>

            <a
              href="https://maps.google.com/?q=Beyond+Bean+Coffee+Brigade+Road+Bengaluru"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 bg-[#1C1712] text-white rounded-full text-sm font-semibold tracking-wide hover:bg-[#2E2820] transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              Get Directions on Google Maps
            </a>
            <a
              href="tel:06364645909"
              className="flex items-center justify-center gap-3 w-full py-4 border border-[#E8E0D4] text-[#1C1712] rounded-full text-sm font-semibold tracking-wide hover:border-[#1C1712] transition-colors"
            >
              Call 063646 45909
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#1C1712] text-white py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <p className="font-serif text-2xl mb-2">Beyond Bean Coffee</p>
            <p className="text-white/40 text-sm">The Monarch Hotel, Brigade Rd, Bengaluru</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 sm:items-center text-white/50 text-sm">
            {NAV_LINKS.map((link) => (
              <button key={link} onClick={() => scrollTo(link)} className="hover:text-white transition-colors text-left">
                {link}
              </button>
            ))}
          </div>
          <div className="text-white/30 text-xs">
            <p>Dine-in &amp; Takeaway</p>
            <p className="mt-1">&#169; {new Date().getFullYear()} Beyond Bean Coffee</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
