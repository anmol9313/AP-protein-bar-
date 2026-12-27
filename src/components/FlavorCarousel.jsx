import { useEffect, useState } from "react";
import { FLAVORS } from "../data/products";
import FoilBar from "./FoilBar";

export default function FlavorCarousel({ onAddToCart }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [packType, setPackType] = useState("box");

  const activeFlavor = FLAVORS[activeIndex];
  const currentPrice =
    packType === "box" ? activeFlavor.boxPrice : activeFlavor.singlePrice;
  const perBarPrice = Math.round(activeFlavor.boxPrice / 12);

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + FLAVORS.length) % FLAVORS.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % FLAVORS.length);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "ArrowLeft") goPrev();
      if (event.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleAdd = () => {
    onAddToCart({
      key: `${activeFlavor.id}-${packType}`,
      title: activeFlavor.name,
      meta: packType === "box" ? "Box of 12" : "Single Bar",
      price: currentPrice,
      gradient: activeFlavor.gradient,
    });
  };

  return (
    <section
      id="flavors"
      className="carousel"
      style={{ backgroundColor: activeFlavor.pageTint }}
    >
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">The Flavor Atelier</span>
            <h2 className="heading">
              Five Signature <em>Editions</em>
            </h2>
          </div>
          <p className="section-lead">
            Hover the center bar for studio light reflection, or cycle through
            our five jewel-toned cold-pressed flavors.
          </p>
        </div>

        <div className="carousel__stage">
          <button
            type="button"
            className="carousel__arrow carousel__arrow--left"
            onClick={goPrev}
            aria-label="Previous flavor"
          >
            ←
          </button>

          {FLAVORS.map((flavor, idx) => {
            let delta = idx - activeIndex;
            if (delta > 2) delta -= FLAVORS.length;
            if (delta < -2) delta += FLAVORS.length;

            const distance = Math.abs(delta);
            const isCenter = delta === 0;
            const scale = isCenter ? 1.05 : Math.max(0.76, 1 - distance * 0.14);

            return (
              <div
                key={flavor.id}
                className="carousel__slide"
                onClick={() => setActiveIndex(idx)}
                style={{
                  transform: `translateX(${delta * 185}px) translateZ(${-distance * 115}px) rotateY(${-delta * 25}deg) scale(${scale})`,
                  zIndex: 20 - distance,
                  opacity: distance > 2 ? 0 : isCenter ? 1 : 0.72,
                }}
              >
                <FoilBar flavor={flavor} interactive={isCenter} />
              </div>
            );
          })}

          <button
            type="button"
            className="carousel__arrow carousel__arrow--right"
            onClick={goNext}
            aria-label="Next flavor"
          >
            →
          </button>
        </div>

        <div className="flavor-card">
          <div>
            <p className="flavor-card__notes">{activeFlavor.notes}</p>
            <h3 className="flavor-card__title">{activeFlavor.name}</h3>
            <p className="flavor-card__desc">{activeFlavor.description}</p>
            <div className="macro-list">
              <span>{activeFlavor.protein} Protein</span>
              <span>{activeFlavor.sugar} Sugar</span>
              <span>{activeFlavor.fiber} Fiber</span>
              <span>{activeFlavor.calories} kcal</span>
            </div>
          </div>

          <div className="flavor-card__buy">
            <div className="segmented">
              <button
                type="button"
                className={packType === "single" ? "is-active" : ""}
                onClick={() => setPackType("single")}
              >
                Single Bar
              </button>
              <button
                type="button"
                className={packType === "box" ? "is-active" : ""}
                onClick={() => setPackType("box")}
              >
                Box of 12 (Save 11%)
              </button>
            </div>

            <div className="price-row">
              <strong>₹{currentPrice.toLocaleString("en-IN")}</strong>
              <span>
                {packType === "box"
                  ? `₹${perBarPrice.toLocaleString("en-IN")} / bar`
                  : "58g bar"}
              </span>
            </div>

            <button type="button" className="btn-primary" onClick={handleAdd}>
              Add to Bag — ₹{currentPrice.toLocaleString("en-IN")}
            </button>
          </div>
        </div>

        <div className="carousel__dots">
          {FLAVORS.map((flavor, idx) => (
            <button
              key={flavor.id}
              type="button"
              className={`carousel__dot ${idx === activeIndex ? "is-active" : ""}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={flavor.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
