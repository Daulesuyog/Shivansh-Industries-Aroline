import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useApp } from "../Context/AppContext.jsx";

const money = (n) => "₹" + Number(n || 0).toFixed(2);

function Bill() {
  const { id } = useParams();
  const { send } = useApp();
  const [bill, setBill] = useState(null);

  useEffect(() => {
    send("post", `/admin/orders/${id}/bill`).then(setBill);
  }, [id, send]);

  if (!bill) return null;

  return (
    <div className="text-dark p-3">
      <img src="/ssrp.png" alt="" height="60" />
      <h2>Aroline</h2>
      <p>Shivansh Industries, Newasa BK<br />Phone: 8999289345</p>
      <p>
        <b>{bill.billNumber}</b> | Order {bill.orderNumber} | {new Date(bill.createdAt).toLocaleDateString("en-IN")}<br />
        Bill to: {bill.contact?.customerName}, {bill.contact?.phone}<br />
        {bill.address}
      </p>
      <table className="table table-bordered">
        <thead>
          <tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr>
        </thead>
        <tbody>
          {bill.items.map((i) => (
            <tr key={i._id}>
              <td>{i.name}{i.unit === "box" && ` (${i.bottlesPerBox})`}</td>
              <td>{i.quantity} {i.unit}(s)</td>
              <td>{money(i.rate)}</td>
              <td>{money(i.amount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-end">
        Subtotal: {money(bill.subtotal)}<br />
        Taxes: {money(bill.taxes)}<br />
        Freight: {money(bill.freight)}<br />
        <b>Total: {money(bill.total)}</b>
      </p>
      <button className="btn btn-primary no-print" onClick={() => window.print()}>Print / Save PDF</button>
    </div>
  );
}

export default Bill;