// import { useState } from "react";
// import { useLoad } from "../Context/AppContext.jsx";

// const blank = {
//   orderId: "",
//   unitPrices: {},
//   taxes: 0,
//   freight: 0,
//   validUntil: "",
//   terms: "",
// };
// function ManageQuotations() {
//   const { quotations, orders, send, load } = useLoad(
//     "quotations",
//     "/admin/quotations",
//   );
//   useLoad("orders", "/admin/orders");
//   const [form, setForm] = useState(blank);
//   const order = orders.find((o) => {
//     o._id === form.orderId;
//   });

//   const refresh = () => {
//     load("quotations", "/admin/quotations");
//   };

//   async function save(e) {
//     e.preventDefault();
//     if (await send("post", "/admin/quotations", form)) {
//       setForm(blank);
//       refresh();
//     }
//   }

//   const mark = async (id, status) => {
//     {
//       await send("patch", `/admin/quotations/${id}`, { status });
//       refresh();
//     }
//   };

//   const input = (label, value, onchange, type = "number") => {
//     <input
//       className="form-control"
//       type="type"
//       min="0"
//       step="any"
//       required={label !== "Terms"}
//       value={value}
//       onChange={(e) => onchange(e.target.value)}
//     />;
//   };

//   return (
//     <>
//       <h2>Quotations</h2>
//       <p className="small">
//         Move an order to Under Review before marking its quotation Sent.
//       </p>
//       <form onSubmit={save} className="row g-2 mb-3">
//         <select
//           className="form-select"
//           required
//           value={form.orderId}
//           onChange={(e) => {
//             setForm({ ...blank, orderId: e.target.value });
//           }}
//         >
//           <option value="">Select Order</option>
//           {orders.map((o) => {
//             <option key={o._id} value={o._id}>
//               {o.orderNumber}:{o.contact.customerNumber}
//             </option>;
//           })}
//         </select>

//         {orders.map((p) => {
//           input(
//             `Price per bottle, ${p.productCode} × ${p.quantity}`,
//             form.unitPrices[p.productId] ?? "",
//             (v) =>
//               setForm({
//                 ...form,
//                 unitPrices: { ...form.unitPrices, [p.productId]: v },
//               }),
//           );
//         })}
//         {input("Taxes (amount)", form.taxes, (v) =>
//           setForm({ ...form, taxes: v }),
//         )}
//         {input("Freight", form.freight, (v) =>
//           setForm({ ...form, freight: v }),
//         )}
//         {input(
//           "Valid until",
//           form.validUntil,
//           (v) => setForm({ ...form, validUntil: v }),
//           "date",
//         )}
//         {input(
//           "Terms",
//           form.terms,
//           (v) => setForm({ ...form, terms: v }),
//           "text",
//         )}
//         <div>
//           <button className="btn btn-primary">Save draft</button>
//         </div>
//       </form>
//       <table className="table">
//         <tbody>
//           {quotations.map((q) => (
//             <tr key={q._id}>
//               <td>{q.quotationNumber}</td>
//               <td>{q.orderId?.orderNumber}</td>
//               <td>₹{q.total}</td>
//               <td>
//                 <select
//                   className="form-select form-select-sm"
//                   value={q.status}
//                   onChange={(e) => mark(q._id, e.target.value)}
//                 >
//                   {["Draft", "Sent", "Accepted", "Rejected"].map((s) => (
//                     <option key={s}>{s}</option>
//                   ))}
//                 </select>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </>
//   );
// }
// export default ManageQuotations;

import { useState } from "react";
import { useLoad } from "../Context/AppContext.jsx";

const blank = {
  orderId: "",
  unitPrice: {},
  taxes: 0,
  freight: 0,
  validUntil: "",
  terms: "",
};
function ManageQuotations() {
  const { quotations, orders, send, load } = useLoad(
    "quotations",
    "/admin/quotations",
  );
  useLoad("orders", "/admin/orders");
  const [form, setForm] = useState(blank);
  const order = orders.find((o) => o._id === form.orderId);
  const refresh = () => load("quotations", "/admin/quotations");
  function pick(id) {
    const o = orders.find((x) => x._id === id);
    setForm({
      ...blank,
      orderId: id,
      unitPrice: Object.fromEntries(
        (o?.products || []).map((p) => [p.productId, p.unitPrice ?? ""]),
      ),
    });
  }
  async function save(e) {
    e.preventDefault();
    if (await send("post", "/admin/quotations", form)) {
      setForm(blank);
      refresh();
    }
  }
  const mark = async (id, status) => {
    await send("patch", `/admin/quotations/${id}`, { status });
    refresh();
  };
  const input = (label, value, onChange, type = "number") => (
    <label className="col-md-3" key={label}>
      {label}
      <input
        className="form-control"
        type={type}
        min="0"
        step="any"
        required={label !== "Terms"}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
  return (
    <>
      <h2>Quotations</h2>
      <p className="small">
        Move an order to Under Review before marking its quotation Sent.
      </p>
      <form onSubmit={save} className="row g-2 mb-3">
        <select
          className="form-select"
          required
          value={form.orderId}
          onChange={(e) => pick(e.target.value)}
        >
          <option value="">Select order</option>
          {orders.map((o) => (
            <option key={o._id} value={o._id}>
              {o.orderNumber}: {o.contact.customerName}
            </option>
          ))}
        </select>
        {order?.products.map((p) =>
          input(
            `Price per ${p.unit}, ${p.productCode} × ${p.quantity}`,
            form.unitPrice[p.productId] ?? "",
            (v) =>
              setForm({
                ...form,
                unitPrice: { ...form.unitPrice, [p.productId]: v },
              }),
          ),
        )}
        {input("Taxes (amount)", form.taxes, (v) =>
          setForm({ ...form, taxes: v }),
        )}
        {input("Freight", form.freight, (v) =>
          setForm({ ...form, freight: v }),
        )}
        {input(
          "Valid until",
          form.validUntil,
          (v) => setForm({ ...form, validUntil: v }),
          "date",
        )}
        {input(
          "Terms",
          form.terms,
          (v) => setForm({ ...form, terms: v }),
          "text",
        )}
        <div>
          <button className="btn btn-primary">Save draft</button>
        </div>
      </form>
      <table className="table">
        <tbody>
          {quotations.map((q) => (
            <tr key={q._id}>
              <td>{q.quotationNumber}</td>
              <td>{q.orderId?.orderNumber}</td>
              <td>₹{q.total}</td>
              <td>
                <select
                  className="form-select form-select-sm"
                  value={q.status}
                  onChange={(e) => mark(q._id, e.target.value)}
                >
                  {["Draft", "Sent", "Accepted", "Rejected"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default ManageQuotations;
