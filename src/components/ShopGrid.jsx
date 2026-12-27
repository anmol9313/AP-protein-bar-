import { useState } from "react";
import { FLAVORS } from "../data/products";
import FoilBar from "./FoilBar";

export default function ShopGrid({ onAddToCart }) {
  const [unit, setUnit] = useState("box");

  const defaultSingle = FLAVORS[0].singlePrice;
  const defaultBox = FLAVORS[0].boxPrice;

  return (
    <section id="collection" className="shop">
      <div className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">The Atelier Collection</span>
            <h2 className="heading">
              Reserve Your <em>Batch</em>
            </h2>
          </div>

          <div className="segmented segmented--fixed">
            <button
              type="button"
              className={unit === "single" ? "is-active" : ""}
              onClick={() => setUnit("single")}
            >
              Single (₹{defaultSingle.toLocaleString("en-IN")})
            </button>
            <button
              type="button"
              className={unit === "box" ? "is-active" : ""}
              onClick={() => setUnit("box")}
            >
              Box of 12 (₹{defaultBox.toLocaleString("en-IN")})
            </button>
          </div>
        </div>

        <div className="shop__grid">
          {FLAVORS.map((flavor) => {
            const price = unit === "box" ? flavor.boxPrice : flavor.singlePrice;
            return (
              <article key={flavor.id} className="product-card">
                <div>
                  <div
                    className="product-card__stage"
                    style={{ background: flavor.cardTint }}
                  >
                    <FoilBar flavor={flavor} size="sm" />
                  </div>
                  <h3 className="product-card__title">{flavor.name}</h3>
                  <p className="product-card__notes">{flavor.notes}</p>
                </div>

                <div className="product-card__footer">
                  <span className="product-card__price">
                    ₹{price.toLocaleString("en-IN")}
                  </span>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() =>
                      onAddToCart({
                        key: `${flavor.id}-${unit}`,
                        title: flavor.name,
                        meta: unit === "box" ? "Box of 12" : "Single Bar",
                        price,
                        gradient: flavor.gradient,
                      })
                    }
                  >
                    + Add
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
