import React from "react";
import ProductCard from "../components/ProductCard";

import lvtrainer from "../assets/images/lvtrainer.jpeg";
import gucci from "../assets/images/gucci.jpeg";
import dior from "../assets/images/dior.jpeg";
import nikeVideo from "../assets/images/nikeVideo.mp4"; // ✅ IMPORT VIDEO

export default function Home() {
  const featuredProducts = [
    {
      id: 7,
      name: "Louis Vuitton LV Trainer Sneaker",
      price: 105999,
      image: lvtrainer,
    },
    {
      id: 4,
      name: "Gucci Re Web Grey",
      price: 84999,
      image: gucci,
    },
    {
      id: 20,
      name: "Walk’n’Dior Platform Sneaker",
      price: 114999,
      image: dior,
    },
  ];

  return (
    <div className="pt-6">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full overflow-hidden rounded-lg">
        <video
          className="absolute top-0 left-0 w-full h-full object-cover"
          src={nikeVideo}
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
          <h1
            style={{
              fontFamily: "'Big Shoulders Inline', cursive",
              letterSpacing: "1px",
            }}
            className="text-4xl md:text-6xl font-bold mb-4"
          >
            Where style begins — Sneaktheory
          </h1>

          <p
            style={{ fontFamily: "'Big Shoulders Inline', cursive" }}
            className="text-gray-200 max-w-2xl mx-auto text-lg"
          >
            Not just sneakers. A statement in motion.
          </p>

          <a
            href="/product"
            className="mt-8 px-6 py-3 bg-white text-black font-medium rounded-lg hover:bg-gray-200 transition"
          >
            Shop Now
          </a>
        </div>
      </section>

      {/* Journey Section */}
      <section className="mt-24 bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center text-gray-800 mb-12">
            Our Journey
          </h2>

          <div>
            <div className="mb-12 ml-6 relative">
              <div className="md:flex items-center gap-8">
                <div className="md:w-1/2">
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">
                    The Beginning
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Our passion for quality footwear started with one vision:
                    creating shoes that make a statement without sacrificing
                    comfort.
                  </p>
                </div>
                <div className="md:w-1/2 mt-6 md:mt-0">
                  <img
                    src="/journey1.jpeg"
                    alt="The Beginning"
                    className="rounded-lg shadow-md w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="mb-12 ml-6 relative">
              <div className="md:flex items-center gap-8 md:flex-row-reverse">
                <div className="md:w-1/2">
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">
                    The Craft
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Each pair is hand-finished with precision. We blend street
                    culture with luxury detailing — sneakers that tell a story.
                  </p>
                </div>
                <div className="md:w-1/2 mt-6 md:mt-0">
                  <img
                    src="/journey2.jpeg"
                    alt="The Craft"
                    className="rounded-lg shadow-md w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="ml-6 relative">
              <div className="md:flex items-center gap-8">
                <div className="md:w-1/2">
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">
                    The Future
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Our journey continues with innovation — building sneakers
                    that redefine comfort, sustainability, and identity.
                  </p>
                </div>
                <div className="md:w-1/2 mt-6 md:mt-0">
                  <img
                    src="/journey3.jpeg"
                    alt="The Future"
                    className="rounded-lg shadow-md w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mt-16 max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">
          Featured Collection
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {featuredProducts.map((p) => (
            <ProductCard
              key={p.id}
              id={p.id}
              name={p.name}
              price={p.price}
              image={p.image}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
