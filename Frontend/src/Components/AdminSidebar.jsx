import { NavLink } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";

const links = [
  ["", "Overview"],
  ["orders", "Orders"],
  ["products", "Products"],
  ["customers", "Customers"],
  ["quotations", "Quotations"],
];

function AdminSidebar() {
  const { logout } = useAuth();
  return (
    <div className="no-print bg-navy p-3 d-flex flex-md-column flex-wrap gap-2">
      {links.map(([to, label]) => 
        <NavLink
          key={label}
          end
          className={({ isActive }) =>
            `btn btn-sm ${isActive ? "btn-light" : "btn-outline-light"}`
          }
          to={`/admin/${to}`}
        >
          {label}
        </NavLink>
      )}
      <button className="btn btn-sm btn-warning" onClick={logout}>
        Logout
      </button>
      </div>
  )
}
export default AdminSidebar;
