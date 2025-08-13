import React, { useEffect, useRef, useState } from "react";
import { MapPin, Home, Trees, Droplets, Car, Dumbbell, PhoneCall, Mail, Star, Building2, ArrowRight, Calendar, LayoutGrid, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

// Note for you:
// This is an original, rights-safe landing page inspired by premium new-launch property sites.
// Replace images, copy, and links with your own. All branding, copy and assets here are original placeholders.

// -----------------------------
// Utility components
// -----------------------------
const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

const Section = ({ id, title, kicker, children, className = "", subtitle }) => (
  <section id={id} className={`py-16 sm:py-20 ${className}`}>
    <Container>
      {(kicker || title) && (
        <div className="mb-10">
          {kicker && <div className="text-sm font-semibold uppercase tracking-widest text-emerald-600">{kicker}</div>}
          {title && <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>}
          {subtitle && <p className="mt-3 max-w-3xl text-slate-600">{subtitle}</p>}
        </div>
      )}
      {children}
    </Container>
  </section>
);

const Stat = ({ value, label }) => (
  <div className="rounded-2xl border border-slate-200 p-6 text-center shadow-sm">
    <div className="text-3xl font-bold">{value}</div>
    <div className="mt-1 text-sm text-slate-500">{label}</div>
  </div>
);

const Feature = ({ icon: Icon, title, desc }) => (
  <div className="group rounded-2xl border border-slate-200 p-6 shadow-sm transition hover:shadow-md">
    <div className="flex items-center gap-3">
      <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
    </div>
    <p className="mt-3 text-slate-600">{desc}</p>
  </div>
);

const FPCard = ({ title, area, bedrooms, image }) => (
  <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
    <img src={image} alt={title} className="h-48 w-full object-cover" />
    <div className="p-5">
      <h4 className="text-lg font-semibold">{title}</h4>
      <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-600">
        <span className="inline-flex items-center gap-1"><LayoutGrid className="h-4 w-4" /> {area}</span>
        <span className="inline-flex items-center gap-1"><Home className="h-4 w-4" /> {bedrooms}</span>
      </div>
      <button className="mt-4 inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2 text-white shadow hover:bg-emerald-700">
        View Details <ArrowRight className="ml-2 h-4 w-4" />
      </button>
    </div>
  </div>
);

// -----------------------------
// Main component
// -----------------------------
export default function GrandStyleLanding() {
  const heroRef = useRef(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY * 0.35);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smooth scroll behavior
  useEffect(() => {
    const el = document.documentElement;
    el.style.scrollBehavior = "smooth";
    return () => { el.style.scrollBehavior = "auto"; };
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Top bar */}
      <div className="sticky top-0 z-40 w-full border-b border-slate-200 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90">
        <Container className="flex h-16 items-center justify-between">
          <a href="#home" className="flex items-center gap-2 font-semibold">
            <Building2 className="h-6 w-6 text-emerald-600" />
            <span>Grand Residences</span>
          </a>
          <nav className="hidden items-center gap-6 md:flex">
            <a href="#highlights" className="text-sm text-slate-700 hover:text-emerald-700">Highlights</a>
            <a href="#gallery" className="text-sm text-slate-700 hover:text-emerald-700">Gallery</a>
            <a href="#plans" className="text-sm text-slate-700 hover:text-emerald-700">Floor Plans</a>
            <a href="#location" className="text-sm text-slate-700 hover:text-emerald-700">Location</a>
            <a href="#register" className="text-sm text-white rounded-xl bg-emerald-600 px-4 py-2 shadow hover:bg-emerald-700">Register Interest</a>
          </nav>
        </Container>
      </div>

      {/* Hero / Parallax */}
      <section id="home" ref={heroRef} className="relative isolate flex items-center overflow-hidden">
        <div
          className="absolute inset-0 -z-10 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=2070&auto=format&fit=crop')",
            transform: `translateY(${offset * 0.4}px) scale(1.05)`,
            transition: "transform 0.05s linear",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
        <Container className="relative z-10 py-28 sm:py-36">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl text-white">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs backdrop-blur">
              <Star className="h-3.5 w-3.5" />
              Flagship Freehold Residences
            </div>
            <h1 className="mt-4 text-4xl font-bold sm:text-6xl">Resort-Luxe Living in the Heart of the East</h1>
            <p className="mt-4 text-lg text-white/90">Own a rare collection of homes surrounded by nature, crafted for calm mornings and golden-hour evenings.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#register" className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 text-white shadow hover:bg-emerald-700">Book a Showflat <Calendar className="ml-2 h-4 w-4" /></a>
              <a href="#highlights" className="inline-flex items-center justify-center rounded-xl border border-white/30 px-5 py-3 text-white/90 hover:bg-white/10">Explore Highlights</a>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Quick stats */}
      <Section className="bg-white" kicker="At a Glance" subtitle="All key information presented clearly for easy decision-making.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-6">
          <Stat value="3 – 5 mins" label="to MRT (walk)" />
          <Stat value="1 – 5 BR" label="Unit Mix" />
          <Stat value="2 Pools" label="Resort Facilities" />
          <Stat value="Q4 2027" label="Est. TOP" />
        </div>
      </Section>

      {/* Highlights */}
      <Section id="highlights" title="Signature Highlights" subtitle="A curated selection of features buyers care about the most.">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Feature icon={MapPin} title="City-Fringe Convenience" desc="Moments to shopping, top schools and business hubs—without the downtown rush." />
          <Feature icon={Trees} title="Parkside Tranquility" desc="Breezy promenades and green links right at your doorstep for weekend resets." />
          <Feature icon={Droplets} title="Resort Facilities" desc="Lap pool, spa alcoves, and dining pavilions curated for everyday indulgence." />
          <Feature icon={Car} title="Excellent Connectivity" desc="Fast access via major expressways and MRT interchange within a short stroll." />
          <Feature icon={Dumbbell} title="Wellness First" desc="Fitness studio, sky decks, and shaded trails—wellness designed into daily life." />
          <Feature icon={ShieldCheck} title="Trusted Developer" desc="Award‑winning track record with quality fittings and thoughtful layouts." />
        </div>
      </Section>

      {/* Gallery */}
      <Section id="gallery" title="Gallery" subtitle="Look & feel of spaces. Replace with your own photos or renders.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
          {[
            "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=2069&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=2070&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1499916078039-922301b0eb9b?q=80&w=2068&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=2069&auto=format&fit=crop",
          ].map((src, i) => (
            <motion.img
              key={src}
              src={src}
              alt={`Gallery ${i + 1}`}
              className="h-44 w-full rounded-xl object-cover sm:h-56"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            />
          ))}
        </div>
      </Section>

      {/* Floor Plans */}
      <Section id="plans" title="Floor Plans" subtitle="Popular, efficient layouts across 1 to 5 bedrooms.">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <FPCard title="1-Bedroom Suite" area="474 – 517 sq ft" bedrooms="1 Bath" image="https://images.unsplash.com/photo-1505691723518-36a5ac3b2d53?q=80&w=2070&auto=format&fit=crop" />
          <FPCard title="3-Bedroom Premium" area="1,076 – 1,184 sq ft" bedrooms="2 Bath" image="https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=2068&auto=format&fit=crop" />
          <FPCard title="5-Bedroom Deluxe" area="1,722 – 1,938 sq ft" bedrooms="3 Bath" image="https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=2069&auto=format&fit=crop" />
        </div>
      </Section>

      {/* Location */}
      <Section id="location" title="Location" subtitle="Enjoy superb connectivity with greenery, dining and schools nearby.">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
              <MapPin className="h-4 w-4" />
              District 15 – Singapore
            </div>
            <p className="mt-3 text-slate-600">Nestled in a charming city‑fringe neighbourhood with easy access to parks, beaches, cafe enclaves and a growing network of MRT lines.</p>
            <ul className="mt-4 grid grid-cols-1 gap-3 text-sm text-slate-700 sm:grid-cols-2">
              <li>• 5 mins to MRT Interchange</li>
              <li>• 8 mins to East Coast Park</li>
              <li>• 12 mins to CBD</li>
              <li>• Near top primary schools</li>
            </ul>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
            <iframe
              title="Map"
              className="h-[340px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63837.79070168675!2d103.863!3d1.306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da1760695b7d67%3A0x500f7acaedaa780!2sSingapore!5e0!3m2!1sen!2ssg!4v1688970000000"
            />
          </div>
        </div>
      </Section>

      {/* CTA / Register */}
      <Section id="register" title="Book a Showflat Appointment" subtitle="Get e‑brochure, full price list and early-bird incentives.">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-6 shadow-sm">
            <form className="grid grid-cols-1 gap-4">
              <input required type="text" placeholder="Full Name" className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500" />
              <input required type="email" placeholder="Email" className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500" />
              <input required type="tel" placeholder="Phone" className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500" />
              <textarea rows={4} placeholder="Your preferred unit / questions" className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500" />
              <label className="flex items-center gap-2 text-sm text-slate-600"><input type="checkbox" className="h-4 w-4 rounded border-slate-300" /> I agree to be contacted regarding this property.</label>
              <button type="submit" className="mt-2 inline-flex items-center justify-center rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white shadow hover:bg-emerald-700">
                Submit Enquiry <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </form>
          </div>
          <div className="rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h4 className="text-lg font-semibold">Why Register Now</h4>
            <ul className="mt-3 space-y-3 text-slate-700">
              <li className="flex items-start gap-3"><Star className="mt-1 h-5 w-5 text-emerald-600" /> First pick of the best stacks and views.</li>
              <li className="flex items-start gap-3"><Star className="mt-1 h-5 w-5 text-emerald-600" /> Early‑bird prices & VIP invite to preview.</li>
              <li className="flex items-start gap-3"><Star className="mt-1 h-5 w-5 text-emerald-600" /> E‑brochure & comprehensive floor plans PDF.</li>
            </ul>
            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-emerald-100 p-4 text-center">
                <div className="text-2xl font-bold text-emerald-700">$1.2M</div>
                <div className="text-xs text-emerald-800">From (1BR)</div>
              </div>
              <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-emerald-100 p-4 text-center">
                <div className="text-2xl font-bold text-emerald-700">$2.0M</div>
                <div className="text-xs text-emerald-800">From (3BR)</div>
              </div>
              <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-emerald-100 p-4 text-center">
                <div className="text-2xl font-bold text-emerald-700">$3.8M</div>
                <div className="text-xs text-emerald-800">From (5BR)</div>
              </div>
            </div>
            <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
              <p className="flex items-center gap-2"><PhoneCall className="h-4 w-4" /> Hotline: <a className="font-semibold text-slate-900" href="tel:+60176265766">+60 17 626 5766</a></p>
              <p className="mt-1 flex items-center gap-2"><Mail className="h-4 w-4" /> Email: <a className="font-semibold text-slate-900" href="mailto:areyanmuhammedali@gmail.com">areyanmuhammedali@gmail.com</a></p>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <Container className="flex flex-col items-center justify-between gap-4 py-10 sm:flex-row">
          <p className="text-sm text-slate-600">© {new Date().getFullYear()} Grand Residences. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm">
            <a href="#highlights" className="hover:text-emerald-700">Highlights</a>
            <a href="#gallery" className="hover:text-emerald-700">Gallery</a>
            <a href="#plans" className="hover:text-emerald-700">Floor Plans</a>
            <a href="#register" className="hover:text-emerald-700">Register</a>
          </div>
        </Container>
      </footer>
    </div>
  );
}
