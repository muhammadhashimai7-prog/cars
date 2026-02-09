"use client";
import React from "react";
import Image from "next/image";

type Car = {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
};

const cars: Car[] = [
  {
    id: 1,
    name: "Tesla Model S",
    description: "Electric car with autopilot, long-range battery and premium interior.",
    price: 79999,
    image: "/cars/tesla-model-s.jpeg", // public/cars/tesla-model-s.jpeg
  },
  {
    id: 2,
    name: "BMW 3 Series",
    description: "Luxury sedan with sporty performance and modern tech features.",
    price: 55999,
    image: "/cars/bmw-3-series.jpeg", // public/cars/bmw-3-series.jpeg
  },
  {
    id: 3,
    name: "Audi Q5",
    description: "Premium SUV with spacious interior and advanced safety features.",
    price: 62999,
    image: "/cars/audi-q5.jpeg", // public/cars/audi-q5.jpeg
  },
];

export default function Home() {
  return (
    <main className="scroll-smooth bg-gray-50 text-gray-900 font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700 tracking-wide">Hashim's Car Gallery</h1>
          <nav className="space-x-6 font-medium">
            <a href="#home" className="hover:text-blue-500 transition">Home</a>
            <a href="#cars" className="hover:text-blue-500 transition">Cars</a>
            <a href="#about" className="hover:text-blue-500 transition">About</a>
            <a href="#contact" className="hover:text-blue-500 transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-[80vh] flex items-center justify-center text-center text-white">
        <Image
          src="/hero/car-hero.jpeg" // public/hero/car-hero.jpeg
          alt="Hero Image"
          fill
          style={{ objectFit: "cover" }}
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-3xl">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4">Welcome to Hashim's Car Gallery</h2>
          <p className="text-lg md:text-xl mb-6">
            Explore premium cars with world-class features at affordable prices.
          </p>
          <a
            href="#cars"
            className="inline-block bg-blue-700 py-3 px-6 rounded-lg hover:bg-blue-600 transition text-white font-semibold shadow-lg"
          >
            View Cars
          </a>
        </div>
      </section>

      {/* Cars Section */}
      <section id="cars" className="max-w-7xl mx-auto py-20 px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center tracking-wide">Our Cars</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {cars.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition duration-300 hover:shadow-2xl"
            >
              <div className="relative w-full h-56">
                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  style={{ objectFit: "cover" }}
                  className="hover:scale-110 transition duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{car.name}</h3>
                <p className="text-gray-600 mb-4">{car.description}</p>
                <p className="text-blue-700 font-bold text-lg">${car.price.toLocaleString()}</p>
                <button className="mt-4 w-full bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-600 transition font-semibold shadow-md">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-4xl mx-auto py-20 px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-wide">About Us</h2>
        <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
          Hashim's Car Gallery provides world-class cars for enthusiasts and professionals.
          Our collection features premium vehicles with the latest features and unmatched quality.
          We ensure a seamless experience from viewing to buying.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-md mx-auto py-20 px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center tracking-wide">Contact Us</h2>
        <form className="bg-white p-6 rounded-2xl shadow-xl space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            placeholder="Your Message"
            className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={5}
          ></textarea>
          <button className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-600 transition font-semibold shadow-md">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-blue-700 text-white py-10 mt-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-2 tracking-wide">Hashim's Car Gallery</h3>
            <p className="text-gray-200">
              Premium cars for enthusiasts. Explore and buy with confidence.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2 tracking-wide">Contact</h3>
            <p>Email: info@hashimscargallery.com</p>
            <p>Phone: +92 300 1234567</p>
            <p>Address: 123 Main Street, City</p>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-2 tracking-wide">Follow Us</h3>
            <div className="flex space-x-4 mt-2">
              <a href="#" className="hover:text-gray-200 transition">Facebook</a>
              <a href="#" className="hover:text-gray-200 transition">Instagram</a>
              <a href="#" className="hover:text-gray-200 transition">Twitter</a>
            </div>
          </div>
        </div>
        <div className="text-center text-gray-200 mt-10">
          &copy; {new Date().getFullYear()} Hashim's Car Gallery. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
