
import { Link } from "react-router-dom";
import Products from "./Product.jsx";

export default function Home() {
  return (
    <>
      <section className="bg-light-blue text-center p-5 rounded mb-4">
  <img src="/ssrp.png" alt="Aroline logo" height="100" className="mb-3" />
        <h1>Aeroline Drinking Water</h1>

        <p>
          Filled water bottles in 250 ml, 500 ml and 1 litre for bulk orders.
        </p>

        <Link className="btn btn-primary btn-lg" to="/order">
          Request a Bulk Order
        </Link>
      </section>

      <Products />

      <h3 className="mt-4">How to order</h3>

      <ol>
        <li>Send your request.</li>
        <li>We review it and send a quotation.</li>
        <li>You confirm, and we process and dispatch.</li>
      </ol>
    </>
  );
}
