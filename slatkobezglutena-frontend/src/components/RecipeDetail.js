import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";
import "../styles/recipe-detail.css";
import { FaPrint, FaFilePdf, FaEnvelope } from "react-icons/fa";

export default function RecipeDetail() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await API.get(`/recepts/${id}?populate=*`);
        const d = res.data.data;

        // Strapi v5: data is directly on item, not in attributes
        setRecipe({
          id: d.id,
          documentId: d.documentId,
          Naslov: d.Naslov,
          KratkiOpis: d.KratkiOpis,
          Opis: d.Opis,
          Sastojci: d.Sastojci,
          Priprema: d.Priprema,
          Okus: d.Okus || d.Tip,
          Datum: d.Datum,
          kategorija:
            d.Kategorijas?.Naziv || "Bez kategorije",

          // SLIKA - Strapi v5: Slika is array directly
          thumb: d.Slika?.[0]?.url
            ? `http://localhost:1337${d.Slika[0].url}`
            : "",
        });
      } catch (err) {
        console.error("❌ Greška kod učitavanja recepta:", err);
      }
    }

    load();
  }, [id]);

  if (!recipe) return <p className="loading">Učitavanje…</p>;

  return (
    <div className="recipe-detail">
      {/* HERO SLIKA */}
      {recipe.thumb && (
        <div className="recipe-hero">
          <img src={recipe.thumb} alt={recipe.Naslov} />
        </div>
      )}

      <div className="recipe-header">
        <h1>{recipe.Naslov}</h1>

        <p className="recipe-meta">
          <span>{recipe.kategorija}</span> · <span>{recipe.Okus}</span> ·{" "}
          <span>{recipe.Datum}</span>
        </p>

        {recipe.KratkiOpis && (
          <p className="recipe-short">{recipe.KratkiOpis}</p>
        )}
      </div>

      <div className="recipe-body">
        <div className="ingredients">
          <h2>Sastojci</h2>
          <div dangerouslySetInnerHTML={{ __html: recipe.Sastojci }} />
        </div>

        <div className="instructions">
          <h2>Priprema</h2>
          <div dangerouslySetInnerHTML={{ __html: recipe.Priprema }} />
        </div>
      </div>

      {recipe.Opis && (
        <div className="recipe-notes">
          <h2>Napomena</h2>
          <div dangerouslySetInnerHTML={{ __html: recipe.Opis }} />
        </div>
      )}

      <div className="recipe-actions">
        <button onClick={() => window.print()}>
          <FaPrint /> Print
        </button>

        <a
          href={`https://www.printfriendly.com/p/g?url=${encodeURIComponent(
            window.location.href
          )}`}
          target="_blank"
          rel="noreferrer"
        >
          <FaFilePdf /> PDF
        </a>

        <button onClick={handleEmail}>
          <FaEnvelope /> Email
        </button>
      </div>
    </div>
  );

  function handleEmail() {
    const subject = encodeURIComponent(`Pogledaj recept: ${recipe.Naslov}`);
    const body = encodeURIComponent(`Recept link: ${window.location.href}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  }
}
