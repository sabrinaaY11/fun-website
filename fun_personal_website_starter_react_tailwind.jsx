import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Camera, Mail, Menu, X, Heart, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// 🎉 Super-simple personal site starter
// - Edit the text below to make it yours
// - Click the preview to see changes live
// - You can delete sections you don't want

const photos = [
  { id: 1, alt: "Sunset", src: "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?q=80&w=1200&auto=format&fit=crop" },
  { id: 2, alt: "City", src: "https://images.unsplash.com/photo-1494783367193-149034c05e8f?q=80&w=1200&auto=format&fit=crop" },
  { id: 3, alt: "Forest", src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop" },
  { id: 4, alt: "Ocean", src: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?q=80&w=1200&auto=format&fit=crop" },
];

const nav = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export default function FunPersonalSite() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-800">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-slate-100">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-slate-900 text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="font-semibold">Sabrina · Site</span>
          </a>
          <nav className="hidden md:flex items-center gap-6">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-sm hover:text-slate-900 transition">
                {n.label}
              </a>
            ))}
            <a href="#contact">
              <Button className="rounded-2xl">Say hello</Button>
            </a>
          </nav>
          <button
            className="md:hidden inline-flex items-center rounded-xl p-2 hover:bg-slate-100"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t border-slate-100">
            <div className="mx-auto max-w-6xl px-4 py-3 flex flex-col gap-3">
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="text-sm" onClick={() => setOpen(false)}>
                  {n.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="mx-auto max-w-6xl px-4 pt-14 pb-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Hi, I'm Sabrina —
              <span className="block mt-2 text-slate-600">I build, cook, and learn for fun.</span>
            </h1>
            <p className="mt-4 text-slate-600 max-w-prose">
              This little corner of the internet is where I share experiments, cozy projects, and things I'm
              learning along the way. Pull up a chair and explore!
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#projects">
                <Button className="rounded-2xl flex items-center gap-2">
                  Peek projects <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-2xl border border-slate-200 hover:bg-slate-50">
                Say hi
              </a>
            </div>
            <div className="mt-6 text-xs text-slate-500 inline-flex items-center gap-1">
              <Heart className="h-3.5 w-3.5" /> Built with React + Tailwind + shadcn/ui
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="overflow-hidden rounded-3xl shadow-sm">
              <CardContent className="p-0">
                <img
                  src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop"
                  alt="Hero"
                  className="h-72 w-full object-cover"
                />
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          <div className="md:col-span-2">
            <Card className="rounded-3xl h-full">
              <CardContent className="p-6 md:p-8">
                <h2 className="text-2xl font-semibold">About me</h2>
                <p className="mt-3 text-slate-600">
                  I'm exploring Surgical Technology, languages, cooking (Somali-style fish is my specialty!), and tech.
                  I like building small tools, learning Spanish, and making cozy meals for my family.
                </p>
                <ul className="mt-4 text-slate-600 list-disc list-inside space-y-1">
                  <li>Learning Spanish — hola, amigos 👋</li>
                  <li>Favorite late-night dinners: hearty, no pasta or rice</li>
                  <li>Currently in St. Cloud, Minnesota</li>
                </ul>
              </CardContent>
            </Card>
          </div>
          <Card className="rounded-3xl">
            <CardContent className="p-6 md:p-8 flex flex-col justify-between h-full">
              <div>
                <h3 className="text-lg font-semibold">Quick facts</h3>
                <div className="mt-3 grid grid-cols-2 gap-3 text-sm text-slate-600">
                  <div className="rounded-2xl border border-slate-200 p-3">🎯 Goal: consistency</div>
                  <div className="rounded-2xl border border-slate-200 p-3">📚 Book: beginner Spanish</div>
                  <div className="rounded-2xl border border-slate-200 p-3">🍳 Dish: shakshuka</div>
                  <div className="rounded-2xl border border-slate-200 p-3">🎮 Game: The Sims 4</div>
                </div>
              </div>
              <a href="#contact" className="mt-6">
                <Button className="w-full rounded-2xl">Work with me</Button>
              </a>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold">Projects</h2>
          <a href="#" className="text-sm text-slate-500 hover:text-slate-700">See all</a>
        </div>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {[1,2,3].map((i) => (
            <Card key={i} className="rounded-3xl hover:shadow-md transition overflow-hidden">
              <CardContent className="p-0">
                <img
                  src={`https://picsum.photos/seed/project${i}/800/500`}
                  alt={`Project ${i}`}
                  className="h-40 w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="font-semibold">Fun thing #{i}</h3>
                  <p className="mt-1 text-sm text-slate-600">A tiny experiment about learning and making.</p>
                  <Button variant="outline" className="mt-3 rounded-2xl">Read more</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-center gap-2">
          <Camera className="h-5 w-5" />
          <h2 className="text-2xl font-semibold">Gallery</h2>
        </div>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          {photos.map((p) => (
            <motion.div key={p.id} whileHover={{ scale: 1.02 }} className="overflow-hidden rounded-2xl">
              <img src={p.src} alt={p.alt} className="h-40 w-full object-cover" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-12">
        <Card className="rounded-3xl">
          <CardContent className="p-6 md:p-8">
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              <h2 className="text-2xl font-semibold">Contact</h2>
            </div>
            <p className="mt-2 text-slate-600">Send a note — I read everything! ✨</p>
            <form className="mt-6 grid md:grid-cols-2 gap-4">
              <input className="w-full rounded-2xl border border-slate-200 px-4 py-2 outline-none focus:ring-2 focus:ring-slate-200" placeholder="Your name" />
              <input className="w-full rounded-2xl border border-slate-200 px-4 py-2 outline-none focus:ring-2 focus:ring-slate-200" placeholder="Email (optional)" />
              <textarea className="md:col-span-2 w-full rounded-2xl border border-slate-200 px-4 py-2 h-28 outline-none focus:ring-2 focus:ring-slate-200" placeholder="Write your message..." />
              <div className="md:col-span-2">
                <Button className="rounded-2xl">Send</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="mt-8 border-t border-slate-100">
        <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-slate-500">
          © {new Date().getFullYear()} Sabrina — Made with ❤️ for fun.
        </div>
      </footer>
    </div>
  );
}
