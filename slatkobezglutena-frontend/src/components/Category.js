import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import API from "../api";
import "../styles/category.css";

export default function Category() {
  const [params] = useSearchParams();
  const categorySlug = params.get("category");

  const [category, setCategory] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      try {
        // If no category slug, show all recipes
        if (!categorySlug) {
          const resR = await API.get(`/recepts?populate=*`);
          const arr = resR.data?.data || [];

          setRecipes(
            arr.map((r) => {
              // Strapi v5: data is directly on item, not in attributes
              const url = r.Slika?.[0]?.url
                ? `http://localhost:1337${r.Slika[0].url}`
                : null;

              return {
                id: r.id,
                documentId: r.documentId,
                Naslov: r.Naslov,
                KratkiOpis: r.KratkiOpis,
                thumb: url,
              };
            })
          );
          setCategory({ Naziv: "Svi recepti", Opis: "Pregled svih bezglutenskih recepata." });
          return;
        }

        // 1) Dohvati kategoriju po slug-u (note: field name is "Slug" with capital S)
        const resK = await API.get(
          `/kategorijas?filters[Slug][$eq]=${categorySlug}&populate=*`
        );

        const item = resK.data?.data?.[0];
        if (!item) {
          setError("Kategorija nije pronađena.");
          return;
        }

        // Strapi v5: data is directly on item, not in attributes
        const cat = { id: item.id, documentId: item.documentId, ...item };
        setCategory(cat);

        // 2) Dohvati recepte iz kategorije
        const resR = await API.get(
          `/recepts?filters[Kategorijas][id][$eq]=${cat.id}&populate=*`
        );

        const arr = resR.data?.data || [];

        setRecipes(
          arr.map((r) => {
            // Strapi v5: data is directly on item, not in attributes
            const url = r.Slika?.[0]?.url
              ? `http://localhost:1337${r.Slika[0].url}`
              : null;

            return {
              id: r.id,
              documentId: r.documentId,
              Naslov: r.Naslov,
              KratkiOpis: r.KratkiOpis,
              thumb: url,
            };
          })
        );
      } catch (err) {
        console.error("Greška:", err);
        setError("Greška kod učitavanja recepata.");
      }
    }

    load();
  }, [categorySlug]);

  if (error)
    return (
      <div className="category-wrap">
        <p>{error}</p>
      </div>
    );
  if (!category)
    return (
      <div className="category-wrap">
        <p>Učitavam...</p>
      </div>
    );

  return (
    <div className="category-wrap">
      <header className="category-header">
        <h1>{category.Naziv}</h1>
        {category.Opis && <p>{category.Opis}</p>}
      </header>

      <section className="category-grid">
        {recipes.map((r) => (
          <Link to={`/recipes/${r.documentId || r.id}`} key={r.id} className="recipe-card">
            {r.thumb ? (
              <img src={r.thumb} alt={r.Naslov} />
            ) : (
              <div className="no-img">Nema slike</div>
            )}

            <h3>{r.Naslov}</h3>
            {r.KratkiOpis && <p>{r.KratkiOpis}</p>}
          </Link>
        ))}

        {!recipes.length && <p>Nema recepata u ovoj kategoriji još 😊</p>}
      </section>
    </div>
  );
}
