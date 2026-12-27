import { useState } from "react";
import { useLoad } from "../Context/AppContext.jsx";
import { emptyOrder, BOX } from "../Context/appState.js";

const fields = [
  ["customerName", "Buyer / customer name"],
  ["contact", "Contact "],
  ["phone", "Mobile (10 digits)"],
  ["email", "Email", "email"],
  ["deliveryCity", "Delivery city"],
  ["deliveryAddress", "Delivery address"],
];

function Order() {
  const { products, send } = useLoad("products", "/products");
  const [form, setForm] = useState(emptyOrder);
  const [qty, setQty] = useState({});
  const [units, setUnits] = useState({});
  const [done, setDone] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k, v) => {
    setForm({ ...form, [k]: v });
  };

  async function submit(e) {
  e.preventDefault();

  setBusy(true);
  setDone("");

  try {
    const items = Object.entries(qty)
      .filter(([, q]) => Number(q) > 0)
      .map(([productId, q]) => ({
        productId,
        quantity: Number(q),
        unit: units[productId] || "box"
      }));

    if (items.length === 0) {
      alert("Please select at least one product.");
      return;
    }

    const res = await send("post", "/orders", {
      ...form,
      products: items
    });

    if (res) {
      setDone(res.orderNumber);
    }

  } finally {
    setBusy(false);
  }
}

  if (done)
    return (
      <div className="alert alert-success">
        Request received. Your reference number is <b>{done}</b>.
      </div>
    );
  return (
    <form onSubmit={submit} className="row g-3">
      <h2>Bulk Order Request</h2>
      {fields.map(([k, label, type = "text"]) => (
        <label className="col-md-6" key={k}>
          {label}
          <input
            className="form-control"
            type={type}
            required={k !== "contact"}
            value={form[k]}
            onChange={(e) => set(k, e.target.value)}
          />
        </label>
      ))}
      {products.map((p) => (
        <div className="col-md-4" key={p._id}>
          <div>
            {p.productName} ({BOX[p.size]} per box)
          </div>
          <div className="input-group">
            <input
              className="form-control"
              type="number"
              min="0"
              step="1"
              aria-label="Quantity"
              value={qty[p._id] || ""}
              onChange={(e) => setQty({ ...qty, [p._id]: e.target.value })}
            />
            <select
              className="form-select"
              aria-label="Unit"
              value={units[p._id] || "box"}
              onChange={(e) => setUnits({ ...units, [p._id]: e.target.value })}
            >
              <option value="box">Boxes</option>
              <option value="bottle">Bottles</option>
            </select>
          </div>
        </div>
      ))}
      <label className="col-12">
        Message
        <textarea
          className="form-control"
          maxLength="1000"
          value={form.buyerMessage}
          onChange={(e) => set("buyerMessage", e.target.value)}
        />
      </label>
      <label className="col-12">
        <input
          type="checkbox"
          required
          checked={form.consent}
          onChange={(e) => set("consent", e.target.checked)}
        />{" "}
        I agree to be contacted about this request.
      </label>
      <div>
        <button className="btn btn-primary" disabled={busy}>
          {busy ? "Sending..." : "Submit request"}
        </button>
      </div>
    </form>
  );
}

export default Order;
