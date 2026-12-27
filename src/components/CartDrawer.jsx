import { useState } from "react";

const FREE_SHIPPING_GOAL = 999;
const SHIPPING_FEE = 79;

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onClear,
}) {
  const [checkedOut, setCheckedOut] = useState(false);
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const remaining = Math.max(0, FREE_SHIPPING_GOAL - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_GOAL) * 100);
  const total = subtotal + (remaining === 0 ? 0 : SHIPPING_FEE);

  const handleClose = () => {
    setCheckedOut(false);
    onClose();
  };

  const handleCheckout = () => {
    setCheckedOut(true);
    onClear();
  };

  return (
    <div className="drawer-backdrop" onClick={handleClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer__head">
          <h3>Atelier Bag</h3>
          <button type="button" className="drawer__close" onClick={handleClose}>
            ×
          </button>
        </div>

        <div className="drawer__shipping">
          {remaining === 0 ? (
            <span>Complimentary Express Chilled Shipping unlocked.</span>
          ) : (
            <span>
              Add <strong>₹{remaining.toLocaleString("en-IN")}</strong> more for
              complimentary express shipping.
            </span>
          )}
          <div className="drawer__progress">
            <div style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        <div className="drawer__body">
          {checkedOut ? (
            <div className="drawer__message">
              <h4>Reservation Confirmed</h4>
              <p>
                Your cold-pressed batch has been queued in our demo atelier.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="drawer__message">
              <p>Your atelier bag is currently empty.</p>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.key} className="cart-item">
                <div
                  className="cart-item__swatch"
                  style={{ background: item.gradient }}
                />
                <div className="cart-item__details">
                  <strong>{item.title}</strong>
                  <small>{item.meta}</small>
                  <div className="cart-item__row">
                    <div className="qty-box">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, item.qty - 1)}
                      >
                        −
                      </button>
                      <span>{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.key, item.qty + 1)}
                      >
                        +
                      </button>
                    </div>
                    <strong>
                      ₹{(item.price * item.qty).toLocaleString("en-IN")}
                    </strong>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && !checkedOut && (
          <div className="drawer__footer">
            <div className="drawer__line">
              <span>Chilled Shipping</span>
              <span>
                {remaining === 0 ? "Complimentary" : `₹${SHIPPING_FEE}`}
              </span>
            </div>
            <div className="drawer__total">
              <span>Total</span>
              <span>₹{total.toLocaleString("en-IN")}</span>
            </div>
            <button
              type="button"
              className="btn-primary"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
