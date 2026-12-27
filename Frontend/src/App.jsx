import { useEffect } from "react";
import { Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./Context/AuthContext.jsx";
import { useApp } from "./Context/AppContext.jsx";
import Hero from "./Components/Hero.jsx";
import Navbar from "./Components/Navbar.jsx";
import Footer from "./Components/Footer.jsx";
import AdminSidebar from "./Components/AdminSidebar.jsx";
import Home from "./Pages/Home.jsx";
import Products from "./Pages/Product.jsx";
import About from "./Pages/About.jsx";
import Contact from "./Pages/Contact.jsx";
import Order from "./Pages/Order.jsx";
import AdminLogin from "./Pages/AdminLogin.jsx";
import AdminDashboard from "./Pages/AdminDashboard.jsx";
import ManageProducts from "./Pages/ManageProducts.jsx";
import ManageOrders from "./Pages/ManageOrders.jsx";
import ManageCustomers from "./Pages/ManageCustomer.jsx";
import ManageQuotations from "./Pages/ManageQuotations.jsx";
import Bill from "./Pages/Bill.jsx";

// const Public = () => {
//   <>
//   <Navbar />
//   <main className="container py-4">
//     <Outlet />
//   </main>
//   <Footer />
//   </>
// }
//     function Admin(){
//       const {user} = useAuth();
//       if(!user) return
//       <Navigate to= "/admin/login" replace />
//       return <div className="d-md-flex min-vh-100">
// <AdminSidebar />
// <main className="flex-grow-1 p-3 overflow-auto">
//   <Outlet />
// </main>
//       </div>
//     }

//     export default function App(){
//       const{error, setError} = useApp();
//       const {pathname} = useLocation();

//       useEffect(()=> setError('', [pathname, setError]));

//       return (
//         <>
//         <Hero />
//         {error && <div className="alert alert-danger m-0 rounded-0">{error}</div>}
//         <Routes>
//           <Route element={<Public />}>
//           <Route path="/" element={<Home />} />
//           <Route path="/products" element={<Products />} />
//           <Route path="about" element={<About />} />
//           <Route path="contact" element={<Contact />} />
//           <Route path="/order" element={<Order />} />
//            </Route>

//            <Route path="/admin/login" element={<AdminLogin />} />
//            <Route path="/admin" element={<Admin />}>
//            <Route index element={<AdminDashboard />} />
//            <Route path="Products" element={<ManageProducts />} />
//            <Route path="orders" element={ManageOrders} />
//            <Route path="customers" element={<ManageCustomers />} />
//            <Route path="quotations" element={<ManageQuotations />} />
//            <Route path="bill/:id" element={<Bill />} />
//            </Route>

//            <Route path="*" element={<Navigate to="/" />} />
//         </Routes>
//         </>
//       )
//     }

const Public = () => (
  <>
    <Navbar />
    <main className="container py-4">
      <Outlet />
    </main>
    <Footer />
  </>
);
function Admin() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/admin/login" replace />;
  return (
    <div className="d-md-flex min-vh-100">
      <AdminSidebar />
      <main className="watermark flex-grow-1 p-3 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  const { error, setError } = useApp();
  const { pathname } = useLocation();
  useEffect(() => setError(""), [pathname, setError]);
  return (
    <>
      <Hero />
      {error && <div className="alert alert-danger m-0 rounded-0">{error}</div>}
      <Routes>
        <Route element={<Public />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/order" element={<Order />} />
        </Route>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<Admin />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<ManageProducts />} />
          <Route path="orders" element={<ManageOrders />} />
          <Route path="customers" element={<ManageCustomers />} />
          <Route path="quotations" element={<ManageQuotations />} />
          <Route path="bill/:id" element={<Bill />} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}
