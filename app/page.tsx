"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Package, Lock, Lightbulb } from "lucide-react";

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-bold">MC</span>
              </div>
              <h1 className="text-xl font-bold text-foreground hidden sm:block">
                MEICANN'S
              </h1>
            </div>
            <div className="flex gap-6 items-center">
              <button
                onClick={() => scrollToSection("products")}
                className="text-sm text-foreground hover:text-primary transition"
              >
                Products
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-sm text-foreground hover:text-primary transition"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-sm text-foreground hover:text-primary transition"
              >
                Contact
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-0 sm:py-0">
        <div className="relative h-96 sm:h-[500px] w-full">
          <Image
            src="/images/hero-concrete.jpg"
            alt="Quality concrete products and solutions"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6 text-pretty">
              Quality Concrete Solutions
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8 text-balance">
              Your trusted partner for premium concrete products, high-quality
              doors, and innovative lighting solutions
            </p>
            <button
              onClick={() => scrollToSection("products")}
              className="inline-flex items-center justify-center px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition"
            >
              Explore Products
            </button>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section id="products" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-foreground">
            Our Core Products
          </h2>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
            We manufacture and supply a comprehensive range of construction
            materials serving contractors, builders, and developers
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Concrete Products */}
            <div className="group">
              <div className="relative h-64 bg-muted rounded-lg overflow-hidden mb-6">
                <Image
                  src="/images/concrete-blocks.jpg"
                  alt="Concrete Paving Blocks"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="flex items-start gap-3 mb-3">
                <Package className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <h3 className="text-2xl font-bold text-foreground">
                  Concrete Products
                </h3>
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                From paving blocks and road kerbs to hollow pots and concrete
                fencing posts, we deliver vertically integrated solutions for
                your construction needs
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ Paving Blocks & Slabs</li>
                <li>✓ Road Kerbs & Channels</li>
                <li>✓ Concrete Fencing Posts</li>
                <li>✓ Window Sills & Copings</li>
                <li>✓ Hollow Pots & IBDs</li>
              </ul>
            </div>

            {/* Doors & Locks */}
            <div className="group">
              <div className="relative h-64 bg-muted rounded-lg overflow-hidden mb-6">
                <Image
                  src="/images/premium-locks.jpg"
                  alt="Premium doors and locks"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="flex items-start gap-3 mb-3">
                <Lock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <h3 className="text-2xl font-bold text-foreground">
                  Premium Doors & Locks
                </h3>
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Wide range of doors tailored to meet specific needs and budgets
                of our clients. High-quality locks that ensure security and
                durability
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ Custom Door Solutions</li>
                <li>✓ High-Security Locks</li>
                <li>✓ Quality Hardware</li>
                <li>✓ Budget-Friendly Options</li>
                <li>✓ Professional Installation</li>
              </ul>
            </div>

            {/* Lighting & Interiors */}
            <div className="group">
              <div className="relative h-64 bg-muted rounded-lg overflow-hidden mb-6">
                <Image
                  src="/images/lighting-fixtures.jpg"
                  alt="Modern LED lighting and interiors"
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <div className="flex items-start gap-3 mb-3">
                <Lightbulb className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <h3 className="text-2xl font-bold text-foreground">
                  Lighting & Interiors
                </h3>
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Innovative and interactive lighting technologies that impact the
                environment while delivering quality and affordable sustainable
                solutions
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ LED Solutions</li>
                <li>✓ Eco-Friendly Designs</li>
                <li>✓ Smart Lighting</li>
                <li>✓ Interior Fixtures</li>
                <li>✓ Energy Efficient</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Product Listing */}
      <section id="services" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-16 text-foreground">
            Complete Product Range
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Concrete Products */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Package className="w-6 h-6 text-primary" />
                Concrete Solutions
              </h3>
              <div className="space-y-3">
                {[
                  { name: "Cabros", price: "1350 ksh/m²" },
                  { name: "Road Kerbs", price: "500 ksh" },
                  { name: "Wall Copings", price: "Quote" },
                  { name: "Concrete Fencing Posts", price: "1500 ksh" },
                  { name: "Window Sills", price: "400 ksh" },
                  { name: "Cobble Stones", price: "1700 ksh/m²" },
                  { name: "Hollow Pots", price: "Quote" },
                  { name: "Laundry Sinks", price: "3000 ksh" },
                  { name: "Ventilation Blocks", price: "Quote" },
                  { name: "IBDs", price: "Quote" },
                  { name: "Paving Slabs", price: "300 ksh" },
                  { name: "Road Channels", price: "Quote" },
                  { name: "Louver Blocks", price: "Quote" },
                  { name: "Road Culverts", price: "Quote" },
                  { name: "Concrete Spindles", price: "Quote" },
                  { name: "Dhobi Sinks", price: "3000 ksh" },
                ].map((product) => (
                  <div
                    key={product.name}
                    className="flex justify-between items-center p-3 bg-white rounded-lg border border-border hover:border-primary transition"
                  >
                    <span className="text-foreground font-medium">
                      {product.name}
                    </span>
                    <span className="text-primary font-semibold text-sm">
                      {product.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative Stones */}
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Package className="w-6 h-6 text-primary" />
                Decorative Materials
              </h3>
              <div className="space-y-3">
                {[
                  { name: "Random Mazeras", price: "500 ksh/m²" },
                  { name: "Machine Cut Mazeras", price: "1000 ksh/m²" },
                  { name: "Silver Stone", price: "1500 ksh/m²" },
                  { name: "Sand Stone", price: "1500 ksh/m²" },
                  { name: "Blue Stone Cladding", price: "1500 ksh/m²" },
                  { name: "Coral Stone", price: "2000 ksh/m²" },
                  { name: "Bush Hammered", price: "2000 ksh/m²" },
                  { name: "Red & White Ruby Stone", price: "4000 ksh/m²" },
                  { name: "Volcano Stone", price: "2500 ksh/m²" },
                  { name: "Yellow Stone", price: "2000 ksh/m²" },
                  { name: "Red Ruby Stone", price: "2500 ksh/m²" },
                  { name: "White Ruby Stone", price: "2500 ksh/m²" },
                  { name: "Pebbles (White & Black)", price: "60 ksh/kg" },
                  { name: "3D Paving Blocks", price: "1500 ksh/m²" },
                  { name: "3D Trihex Blocks", price: "1450 ksh/m²" },
                ].map((product) => (
                  <div
                    key={product.name}
                    className="flex justify-between items-center p-3 bg-white rounded-lg border border-border hover:border-primary transition"
                  >
                    <span className="text-foreground font-medium">
                      {product.name}
                    </span>
                    <span className="text-primary font-semibold text-sm">
                      {product.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stones Showcase */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-foreground">
            Decorative Materials
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Premium selection of decorative stones and masonry materials
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="/images/decorative-stones.jpg"
                alt="Decorative stones and materials"
                fill
                className="object-cover hover:scale-105 transition duration-300"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Premium Stone Selection
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                We offer a wide variety of decorative stones including random
                and machine-cut mazeras, silver stone, sand stone, coral stone,
                and exclusive ruby stones. Each material is carefully selected
                for quality and aesthetics.
              </p>
              <ul className="space-y-3">
                {[
                  "Volcanic and Natural Stones",
                  "Ruby and Imported Materials",
                  "Pebbles and Decorative Aggregates",
                  "Custom 3D Paving Solutions",
                  "Professional Installation Support",
                ].map((item) => (
                  <li key={item} className="flex gap-3 items-center">
                    <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                About MEICANN'S
              </h2>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                We typically offer a wide range of construction products to help
                our customers create better places. From quarry to construction
                site, we offer vertically integrated concrete solutions.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We produce and supply high-quality building materials designed
                for durability, reliability, and excellence. Our commitment to
                quality ensures every product meets the highest standards for
                your projects.
              </p>
              <div className="flex gap-4">
                <Button
                  onClick={() => scrollToSection("contact")}
                  className="bg-primary text-primary-foreground hover:opacity-90"
                >
                  Get in Touch
                </Button>
              </div>
            </div>
            <div className="bg-muted rounded-lg p-8 border border-border">
              <h3 className="text-xl font-bold text-foreground mb-6">
                Why Choose Us
              </h3>
              <ul className="space-y-4">
                {[
                  "Vertically integrated production",
                  "Wide range of products",
                  "Quality assurance",
                  "Competitive pricing",
                  "Professional support",
                  "Fast delivery",
                ].map((item) => (
                  <li key={item} className="flex gap-3 items-center">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Get in Touch
            </h2>
            <p className="text-lg text-muted-foreground">
              Contact us for quotations, product inquiries, or any information
              about our services
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-lg p-8 border border-border hover:border-primary transition">
              <div className="flex items-center gap-3 mb-4">
                <Phone className="w-6 h-6 text-primary" />
                <h3 className="text-lg font-bold text-foreground">Phone</h3>
              </div>
              <p className="text-muted-foreground">
                <a
                  href="tel:+2540107703154"
                  className="text-primary hover:underline"
                >
                  +2540107703154
                </a>
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 border border-border hover:border-primary transition">
              <div className="flex items-center gap-3 mb-4">
                <Mail className="w-6 h-6 text-primary" />
                <h3 className="text-lg font-bold text-foreground">Email</h3>
              </div>
              <p className="text-muted-foreground">
                <a
                  href="mailto:lvlymishminik77@gmail.com"
                  className="text-primary hover:underline"
                >
                  lvlymishminik77@gmail.com
                </a>
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 border border-border hover:border-primary transition">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-6 h-6 text-primary" />
                <h3 className="text-lg font-bold text-foreground">Location</h3>
              </div>
              <p className="text-muted-foreground">Nairobi, Kenya</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white text-sm font-bold">MC</span>
                </div>
                <h3 className="text-lg font-bold">MEICANN'S</h3>
              </div>
              <p className="text-primary-foreground/70 text-sm">
                Quality concrete solutions for construction
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li>
                  <a
                    href="#products"
                    className="hover:text-primary-foreground transition"
                  >
                    Concrete Products
                  </a>
                </li>
                <li>
                  <a
                    href="#products"
                    className="hover:text-primary-foreground transition"
                  >
                    Doors & Locks
                  </a>
                </li>
                <li>
                  <a
                    href="#products"
                    className="hover:text-primary-foreground transition"
                  >
                    Lighting & Interiors
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li>
                  <a
                    href="#"
                    className="hover:text-primary-foreground transition"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className="hover:text-primary-foreground transition"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-primary-foreground transition"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li>
                  <a
                    href="tel:+2540107703154"
                    className="hover:text-primary-foreground transition"
                  >
                    +254 0107703154
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:lvlymishminik77@gmail.com"
                    className="hover:text-primary-foreground transition"
                  >
                    lvlymishminik77@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/70">
            <p>
              &copy; 2024 MEICANN'S CONCRETE SOLUTIONS. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
