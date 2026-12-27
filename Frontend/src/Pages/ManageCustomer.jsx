
import { useLoad } from "../Context/AppContext.jsx";

function ManageCustomers() {
    const { customers, customer, load, error } = useLoad(
        "customers",
        "/admin/customers"
    );

    return (
        <>
            <h2 className="mb-3">Customers</h2>

            {error && (
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {/* Selected Customer Details */}
            {customer && (
                <div className="card p-3 mb-3">
                    <h5>{customer.customer?.customerName}</h5>

                    <p>Phone: {customer.customer?.phone}</p>
                    <p>Email: {customer.customer?.email || "-"}</p>

                    <h6>Order History</h6>

                    {customer.orders?.length > 0 ? (
                        customer.orders.map((o) => (
                            <div key={o._id} className="border-bottom py-2">
                                {o.orderNumber}: {o.status}
                            </div>
                        ))
                    ) : (
                        <p>No orders found.</p>
                    )}
                </div>
            )}

            {/* Customer Table */}
            <div className="table-responsive">
                <table className="table table-hover table-bordered">
                    <thead>
                        <tr>
                            <th>Customer Name</th>
                            <th>Phone</th>
                            <th>Email</th>
                        </tr>
                    </thead>

                    <tbody>
                        {customers.map((c) => (
                            <tr
                                key={c._id}
                                role="button"
                                onClick={() =>
                                    load("customer", `/admin/customers/${c._id}`)
                                }
                            >
                                <td>{c.customerName}</td>
                                <td>{c.phone}</td>
                                <td>{c.email || "-"}</td>
                            </tr>
                        ))}

                        {customers.length === 0 && (
                            <tr>
                                <td colSpan="3" className="text-center">
                                    No customers found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
}

export default ManageCustomers;
