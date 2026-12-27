// import {useLoad} from "../Context/AppContext.jsx";

// export default function AdminDashboard(){
//     const {stats} = useLoad('stats', '/admin/stats');
//     if(!stats){
//         return <p> Loading...</p>;
//     }
//     const cards = [['New requests', stats.newRequests],
//                     ['pending quotations', stats.pendingQuotations],
//                    ['Confirmed orders', stats.confirmed]];
                   
//     return (
//         <>
//         <h2>Overview</h2>
//         <div className="row g-3">
//        {cards.map((l, n) =>
//         <div className="col-md-4" key={l}>
//             <div className="card p-3">
//                 <h3>{n}</h3>
//                 {l}
//             </div>
//         </div>
//        )}
//         </div>
//         <h4 className="mt-4"> Recent Activity</h4>
//         <ul>{stats.recent.map((o) => {
//             <li key={o._id}>{o.orderNumber}: {o.contact.customerName} ({o.status})</li>
//         })}
//         </ul>
//         </>
//     );
// }

import { useLoad } from "../Context/AppContext.jsx";

function AdminDashboard() {
  const { stats } = useLoad("stats", "/admin/stats");
  if (!stats) return <p>Loading...</p>;

  const cards = [
    ["New requests", stats.newRequests],
    ["Pending quotations", stats.pendingQuotations],
    ["Confirmed orders", stats.confirmed],
  ];

  return (
    <>
      <h2>Overview</h2>
      <div className="row g-3">
        {cards.map(([label, count]) => (
          <div className="col-md-4" key={label}>
            <div className="card p-3">
              <h3>{count}</h3>
              {label}
            </div>
          </div>
        ))}
      </div>

      <h4 className="mt-4">Recent Activity</h4>
      <ul>
        {stats.recent.map((o) => (
          <li key={o._id}>
            {o.orderNumber}: {o.contact?.customerName} ({o.status})
          </li>
        ))}
      </ul>
    </>
  );
}

export default AdminDashboard;