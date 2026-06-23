import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Star } from 'lucide-react';

import heroImage from "@assets/image_1782228501318.png";
import counterImage from "@assets/image_1782228958663.png";
import icedCoffeeImage from "@assets/image_1782229011562.png";
import foodSpreadImage from "@assets/image_1782229046338.png";
import mangoIceCreamImage from "@assets/image_1782228870413.png";
import reviewImage from "@assets/image_1782228836112.png";
import ratingImage from "@assets/image_1782228803990.png";

const Section = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto ${className}`}
    >
      {children}
    </motion.section>
  );
};

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const heroParallaxY = scrollY * 0.4;
  const heroOpacity = Math.max(0, 1 - scrollY / (window.innerHeight * 0.5));

  return (
    <div className="min-h-[100dvh] flex flex-col w-full overflow-hidden bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative h-[90vh] md:h-screen w-full flex items-center justify-center overflow-hidden">
        <div 
          style={{ transform: `translateY(${heroParallaxY}px)`, opacity: heroOpacity }}
          className="absolute inset-0 w-full h-full"
        >
          <img 
            src={heroImage} 
            alt="Beyond Bean Coffee glowing neon logo in the arched window" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="relative z-10 text-center px-4 flex flex-col items-center mt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-6 inline-flex items-center gap-2 bg-background/80 backdrop-blur-md px-4 py-2 rounded-full border border-white/10"
          >
            <Star className="w-4 h-4 text-primary fill-primary" />
            <span className="text-sm font-medium tracking-wide">4.7 Stars on Google</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl text-white drop-shadow-lg max-w-4xl leading-tight"
          >
            Your amber room on Brigade Road.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-6 text-xl text-white/90 max-w-xl font-light"
          >
            Unhurried, intimate, and a little bit special.
          </motion.p>
        </div>
      </section>

      {/* Intro / Vibe */}
      <Section className="text-center max-w-3xl">
        <h2 className="text-3xl md:text-5xl text-foreground mb-8">Artisanal, but accessible.</h2>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Step off the busy streets of Bangalore into a warm, woody enclave. Whether you're a creative professional looking for a spot to linger over lattes, or meeting friends for a hearty meal, Beyond Bean is designed to feel like it's yours. 
        </p>
      </Section>

      {/* Interior Highlights */}
      <section className="py-24 bg-card w-full">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden relative shadow-xl">
              <img src={counterImage} alt="Cafe counter with arched openings" className="w-full h-full object-cover" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <h2 className="text-4xl md:text-5xl text-foreground">A space crafted for connection.</h2>
            <p className="text-lg text-muted-foreground">
              Soft lighting, warm wood furniture, and cane-back chairs. The aesthetic is elegant yet unpretentious—the perfect backdrop for deep conversations and quiet productivity.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-8 border-t border-border pt-8">
              <div>
                <h4 className="font-serif text-2xl text-primary mb-2">Wi-Fi</h4>
                <p className="text-muted-foreground">Fast and free for working creatives.</p>
              </div>
              <div>
                <h4 className="font-serif text-2xl text-primary mb-2">Ambience</h4>
                <p className="text-muted-foreground">Vibrant but chill music vibes.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu / Food Spread */}
      <Section>
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4">More than just coffee.</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From our signature lamb burgers to rich, comforting pastas and grilled toast.
          </p>
        </div>
        
        <div className="grid md:grid-cols-12 gap-8 h-[600px]">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
            className="md:col-span-7 rounded-2xl overflow-hidden shadow-lg relative group cursor-pointer"
          >
            <img src={foodSpreadImage} alt="Delicious food spread including burgers and pasta" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-8 left-8 right-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
              <h3 className="text-2xl font-serif mb-2">The Perfect Spread</h3>
              <p className="font-light">Lamb burgers, pasta, and cheese chili toast.</p>
            </div>
          </motion.div>
          <motion.div 
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
            className="md:col-span-5 rounded-2xl overflow-hidden shadow-lg relative group cursor-pointer"
          >
            <img src={icedCoffeeImage} alt="Signature iced coffee with sprinkles" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-8 left-8 right-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
              <h3 className="text-2xl font-serif mb-2">Signature Sips</h3>
              <p className="font-light">Caramel iced lattes and rich hot chocolate.</p>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* The Wow Item */}
      <section className="bg-secondary text-secondary-foreground py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 flex flex-col gap-6 z-10">
            <div className="inline-block px-3 py-1 bg-primary/20 text-primary-foreground border border-primary/30 rounded-full w-max text-sm font-medium mb-2">
              Must Try
            </div>
            <h2 className="text-4xl md:text-6xl text-white leading-tight">Freshly Churned Mango.</h2>
            <p className="text-xl text-white/80 font-light">
              Real-fruit soft serve ice cream, paired perfectly with our famous Beyond Nachos. The sweet and savory combo you didn't know you needed.
            </p>
          </div>
          <div className="order-1 md:order-2 z-10">
            <motion.div 
              initial={{ rotate: 5, scale: 0.9, opacity: 0 }}
              whileInView={{ rotate: -2, scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring" }}
              className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10"
            >
              <img src={mangoIceCreamImage} alt="Mango soft serve and nachos" className="w-full h-auto object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <Section>
        <div className="flex flex-col items-center mb-16 text-center">
          <img src={ratingImage} alt="4.7 star rating on Google" className="h-16 object-contain mb-6" />
          <h2 className="text-3xl md:text-4xl text-foreground">Loved by Bangalore.</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              text: "Perfect place to sit and get work done, food is amazing chill vibes.",
              author: "Google Reviewer"
            },
            {
              image: reviewImage,
              alt: "Review with food photos by Sakshi Joshi"
            },
            {
              text: "Luvd the ambience, Ordered Caramel iced latte. Good Coffee and Service and Vibrant and nice music atmosphere.",
              author: "Google Reviewer"
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-card p-8 rounded-2xl border border-border shadow-sm flex flex-col justify-center min-h-[250px]"
            >
              {item.image ? (
                <img src={item.image} alt={item.alt} className="w-full h-full object-cover rounded-lg" />
              ) : (
                <>
                  <Star className="w-8 h-8 text-primary fill-primary mb-6" />
                  <p className="text-lg font-serif italic text-foreground mb-4">"{item.text}"</p>
                  <p className="text-sm font-bold text-muted-foreground tracking-widest uppercase mt-auto">{item.author}</p>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Footer / Visit Us */}
      <footer className="bg-foreground text-background py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-serif mb-8 text-primary-foreground">Beyond Bean Coffee</h2>
            <div className="space-y-6 text-background/80">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" />
                <p className="text-lg">
                  The Monarch Hotel, 54, Brigade Rd,<br />
                  Shantha Nagar, Ashok Nagar,<br />
                  Bengaluru, Karnataka 560001
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="w-6 h-6 text-primary shrink-0" />
                <p className="text-lg">063646 45909</p>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <p className="text-lg">Mon–Fri: 8 am – 11:30 pm</p>
                  <p className="text-lg">Sat–Sun: 8 am – 12:30 am</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pt-12 border-t border-white/10 flex items-center justify-between">
              <p className="text-sm text-background/50">Dine-in & Takeaway • ₹200–400 for one</p>
            </div>
          </div>
          
          <div className="bg-white/5 rounded-3xl p-8 md:p-12 flex flex-col justify-center text-center">
            <h3 className="text-2xl font-serif mb-4">Come visit us today.</h3>
            <p className="text-background/70 mb-8">
              Whether you need a quiet corner to focus or a vibrant table to share, we have a spot waiting for you.
            </p>
            <a 
              href="https://maps.google.com/?q=Beyond+Bean+Coffee+Brigade+Road" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold tracking-wide hover:bg-primary/90 transition-colors"
            >
              Get Directions
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
