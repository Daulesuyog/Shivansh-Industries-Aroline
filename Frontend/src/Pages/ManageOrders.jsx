import { useState } from "react";
import { Link } from "react-router-dom";
import { useLoad } from "../Context/AppContext.jsx";
import { NEXT } from "../Context/appState.js";

function ManageOrders() {
  const { orders, order, send, load } = useLoad("orders", "/admin/orders");
  const [filter, setFilter] = useState({ search: " ", status: "" });
  const apply = (f) => {
    setFilter(f);
    load("orders", "/admin/orders", f);
  };

  const open = (id) => {
    load("order", `/admin/orders/${id}`);
  };

  async function move(status) {
    if (await send("patch", `/admin/orders/${order._id}/status`, { status })) {
      open(order._id);
      load("orders", "/admin/orders", filter);
    }
  }
  return (
    <>
      <h2>Orders</h2>
      <div className="d-flex gap-2 mb-2">
        <input
          className="form-control"
          placeholder="Order no, buyer or phone"
          value={filter.search}
          onChange={(e) => apply({ ...filter, search: e.target.value })}
        />
        <select
          className="form-select"
          value={filter.status}
          onChange={(e) => apply({ ...filter, status: e.target.value })}
        >
          <option value="">All</option>
          {Object.keys(NEXT).map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      {order && (
        <div className="card p-3 mb-3">
          <h5>
            {order.orderNumber} ({order.status})
          </h5>
          <p>
            {order.contact.customerName}, {order.contact.phone},{" "}
            {order.contact.email}
            <br />
            {order.deliveryAddress}, {order.deliveryCity}
            <br />
            {order.buyerMessage}
          </p>
          <ul>
            {order.products.map((p) => {
              <li key={p._id}>
                {p.productCode}: {p.quantity} {p.unit}(s)
              </li>;
            })}
          </ul>
          <ul className="small">
            {order.history.map((h) => (
              <li key={h._id}>
                {h.status}, {new Date(h.at).toLocaleString()} {h.by?.name}
              </li>
            ))}
          </ul>
          <div className="d-flex flex-wrap gap-2">
            {NEXT[order.status].map((s) => (
              <button
                key={s}
                className="btn btn-sm btn-primary"
                onClick={() => move(s)}
              >
                {s}
              </button>
            ))}
            {["Confirmed", "Processing", "Dispatched", "Delivered"].includes(
              order.status,
            ) && (
              <Link
                className="btn btn-sm btn-success"
                to={`/admin/bill/${order._id}`}
              >
                Bill
              </Link>
            )}
          </div>
        </div>
      )}
      <table className="table table-hover">
        <tbody>
          {orders.map((o) => (
            <tr key={o._id} role="button" onClick={() => open(o._id)}>
              <td>{o.orderNumber}</td>
              <td>{o.contact.customerName}</td>
              <td>{o.status}</td>
              <td>{new Date(o.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default ManageOrders;
