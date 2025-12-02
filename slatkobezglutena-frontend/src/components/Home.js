import React, { useEffect, useState } from "react";
import RecipeCard from "./RecipeCard";
import API from "../api";

// Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "../styles/home.css";
import logo from "../assets/images/logo.jpg";

export default function Home() {
  const [recepti, setRecepti] = useState([]);
  const [showSlatko, setShowSlatko] = useState(false);
  const [showSlano, setShowSlano] = useState(false);

  useEffect(() => {
    API.get("/recepts?populate=*") // Fixed: /recepts (not /receps)
      .then((res) => {
        console.log("📦 API podaci:", res.data.data);
        setRecepti(res.data.data || []);
      })
      .catch((err) => console.error("❌ Greška kod API-ja:", err));
  }, []);

  // Strapi v5: data is directly on item, not in attributes
  const featured = recepti.filter((r) => r.Istaknuto === true);
  const slatko = recepti.filter((r) => r.Tip === "slatko");
  const slano = recepti.filter((r) => r.Tip === "slano");

  return (
    <div className="home">
      {/* LOGO */}
      <div className="home-logo-wrap">
        <img src={logo} alt="Slatko bez glutena logo" className="logo" />
      </div>

      {/* HERO */}
      <header className="hero">
        <h1>Dobrodošli — Slatko bez glutena</h1>
        <p>Bezglutenski recepti s okusom doma.</p>
      </header>

      {/* FEATURED */}
      <section className="featured-slider">
        <h2>Istaknuti recepti</h2>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          slidesPerView={3}
          pagination={{ clickable: true }}
          navigation
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          loop={true}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {featured.map((r) => {
            // Strapi v5: data is directly on item, not in attributes
            return (
              <SwiperSlide key={r.id}>
                <RecipeCard
                  recipe={{
                    id: r.id,
                    documentId: r.documentId,
                    title: r.Naslov,
                    description: r.KratkiOpis,
                    image: r.Slika?.[0]?.url
                      ? `http://localhost:1337${r.Slika[0].url}`
                      : "/placeholder.jpg",
                  }}
                />
              </SwiperSlide>
            );
          })}
        </Swiper>
      </section>

      {/* CATEGORY BUTTONS */}
      <section className="category-buttons">
        <button
          className="btn-accent"
          onClick={() => setShowSlatko(!showSlatko)}
        >
          🍰 {showSlatko ? "Sakrij slatke recepte" : "Pogledaj slatke recepte"}
        </button>

        <button
          className="btn-accent-outline"
          onClick={() => setShowSlano(!showSlano)}
        >
          🥖 {showSlano ? "Sakrij slane recepte" : "Pogledaj slane recepte"}
        </button>
      </section>

      {/* SLATKO */}
      {showSlatko && (
        <section className="recipe-section">
          <h2>Slatki recepti 🍰</h2>
          <div className="grid">
            {slatko.map((r) => {
              // Strapi v5: data is directly on item, not in attributes
              return (
                <RecipeCard
                  key={r.id}
                  recipe={{
                    id: r.id,
                    documentId: r.documentId,
                    title: r.Naslov,
                    description: r.KratkiOpis,
                    image: r.Slika?.[0]?.url
                      ? `http://localhost:1337${r.Slika[0].url}`
                      : "/placeholder.jpg",
                  }}
                />
              );
            })}
          </div>
        </section>
      )}

      {/* SLANO */}
      {showSlano && (
        <section className="recipe-section">
          <h2>Slani recepti 🥖</h2>
          <div className="grid">
            {slano.map((r) => {
              // Strapi v5: data is directly on item, not in attributes
              return (
                <RecipeCard
                  key={r.id}
                  recipe={{
                    id: r.id,
                    documentId: r.documentId,
                    title: r.Naslov,
                    description: r.KratkiOpis,
                    image: r.Slika?.[0]?.url
                      ? `http://localhost:1337${r.Slika[0].url}`
                      : "/placeholder.jpg",
                  }}
                />
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
