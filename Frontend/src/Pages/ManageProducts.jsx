import { useState } from "react";
import { useLoad } from "../Context/AppContext.jsx";
import { emptyProduct, SIZES } from "../Context/appState.js";

function ManageProducts() {
  const { adminProducts, send, load } = useLoad(
    "adminProducts",
    "/admin/products",
  );
  const [form, setForm] = useState(emptyProduct);

  async function save(e) {
    e.preventDefault();
    const { _id, createdAt, updatedAt, __v, ...body } = form;
    if (
      await send(
        _id ? "patch" : "post",
        `/admin/products${_id ? `/${_id}` : ""}`,
        body,
      )
    ) {
      setForm(emptyProduct);
      load("adminProducts", "/admin/products");
    }
  }
  const toggle = async (p) => {
    await send("patch", `/admin/products/${p._id}`, { isActive: !p.isActive });
    load("adminProducts", "/admin/products");
  };

  return (
    <>
      <h2>Products</h2>
      <form onSubmit={save} className="row g-2 mb-3">
        {Object.keys(emptyProduct).map((k) => (
          <label className="col-md-3" key={k}>
            {k}
            {k === "size" ? (
              <select
                className="form-select"
                value={form.size}
                onChange={(e) => setForm({ ...form, size: e.target.value })}
              >
                {SIZES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            ) : (
              <input
                className="form-control"
                required={["productName", "productCode"].includes(k)}
                value={form[k] ?? ""}
                onChange={(e) => setForm({ ...form, [k]: e.target.value })}
              />
            )}
          </label>
        ))}
        <div>
          <button className="btn btn-primary me-2">
            {form._id ? "Update" : "Add"}
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setForm(emptyProduct)}
          >
            Clear
          </button>
        </div>
      </form>
      <table className="table">
        <tbody>
          {adminProducts.map((p) => (
            <tr key={p._id}>
              <td>{p.productName}</td>
              <td>{p.size}</td>
              <td>{p.isActive ? "Active" : "Hidden"}</td>
              <td>
                <button
                  className="btn btn-sm btn-outline-primary me-2"
                  onClick={() => setForm(p)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => toggle(p)}
                >
                  {p.isActive ? "Hide" : "Show"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
export default ManageProducts;
