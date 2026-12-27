import { useState } from "react";
import { FLAVORS } from "../data/products";
import FoilBar from "./FoilBar";

export default function BoxBuilder({ onAddToCart }) {
  const [slots, setSlots] = useState([FLAVORS[0], null, null]);
  const filledCount = slots.filter(Boolean).length;
  const isComplete = filledCount === 3;

  const regularPrice = isComplete
    ? slots.reduce((sum, item) => sum + item.singlePrice, 0)
    : FLAVORS[0].singlePrice * 3;
  const bundlePrice = Math.round(regularPrice * 0.85);

  const addFlavor = (flavor) => {
    const emptySlot = slots.findIndex((item) => item === null);
    if (emptySlot === -1) return;

    const updated = [...slots];
    updated[emptySlot] = flavor;
    setSlots(updated);
  };

  const removeSlot = (index) => {
    setSlots((prev) => prev.map((item, i) => (i === index ? null : item)));
  };

  const addBundleToCart = () => {
    if (!isComplete) return;
    onAddToCart({
      key: `trio-${slots.map((s) => s.id).join("-")}`,
      title: "Bespoke Walnut 3-Pack Flight",
      meta: slots.map((s) => s.shortName).join(" • "),
      price: bundlePrice,
      gradient: "linear-gradient(145deg, #4b3423 0%, #24170f 100%)",
    });
  };

  return (
    <section id="builder" className="builder">
      <div className="builder__grid">
        <div className="walnut-box">
          <div className="walnut-box__head">
            <span>Presentation Box</span>
            <small>{filledCount} / 3 Selected</small>
          </div>

          <div className="linen-tray">
            {slots.map((slot, idx) => (
              <div
                key={idx}
                className={`linen-slot ${slot ? "is-filled" : ""}`}
              >
                {slot ? (
                  <>
                    <button
                      type="button"
                      className="linen-slot__remove"
                      onClick={() => removeSlot(idx)}
                      aria-label={`Remove ${slot.name}`}
                    >
                      ×
                    </button>
                    <div className="linen-slot__bar">
                      <FoilBar flavor={slot} size="sm" interactive={false} />
                    </div>
                  </>
                ) : (
                  <span className="linen-slot__empty">
                    Slot 0{idx + 1}
                    <br />
                    Empty
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <span className="eyebrow">Bespoke Tasting Flight</span>
          <h2 className="heading">
            Curate Your <em>3-Pack</em>
          </h2>
          <p className="section-lead">
            Build a walnut-and-linen tasting trio of any three bars and save{" "}
            <strong>15%</strong> (₹{bundlePrice.toLocaleString("en-IN")} instead
            of ₹{regularPrice.toLocaleString("en-IN")}).
          </p>

          <div className="builder__list">
            {FLAVORS.map((flavor) => (
              <div key={flavor.id} className="builder__option">
                <div className="builder__option-info">
                  <span
                    className="builder__swatch"
                    style={{ background: flavor.gradient }}
                  />
                  <div>
                    <strong>{flavor.name}</strong>
                    <small>{flavor.origin}</small>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn-outline"
                  disabled={isComplete}
                  onClick={() => addFlavor(flavor)}
                >
                  + Place
                </button>
              </div>
            ))}
          </div>

          <div className="builder__actions">
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setSlots([FLAVORS[0], FLAVORS[1], FLAVORS[2]])}
            >
              Quick Fill Curated Trio
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => setSlots([null, null, null])}
            >
              Clear Box
            </button>
          </div>

          <button
            type="button"
            className="btn-primary"
            disabled={!isComplete}
            onClick={addBundleToCart}
          >
            {isComplete
              ? `Add Bespoke 3-Pack — ₹${bundlePrice.toLocaleString("en-IN")} (Save 15%)`
              : `Select ${3 - filledCount} More Bar${3 - filledCount > 1 ? "s" : ""}`}
          </button>
        </div>
      </div>
    </section>
  );
}
