import Layout from "../components/Layout/Layout";
import Tile from "../components/Tile";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, occupied: 0, vacant: 0 });

  useEffect(() => {
    const companyId = localStorage.getItem("companyId") || "demoCompanyId";
    axios
      .get(`${import.meta.env.VITE_API_URL}/api/stats/units?companyId=${companyId}`)
      .then((res) => setStats(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <Layout title="Dashboard">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <Tile title="Total Units" value={stats.total} className="bg-blue-500 text-white" />
        <Tile title="Occupied Units" value={stats.occupied} className="bg-green-500 text-white" />
        <Tile title="Vacant Units" value={stats.vacant} className="bg-yellow-500 text-white" />
      </div>

      <div className="bg-black shadow-md rounded-2xl p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">Renewal Reminders</h2>
<table className="w-full text-sm border border-gold/30">
  <thead className="bg-black text-gold border-b border-gold/30">
            <tr>
              <th className="border border-gold/30 p-2">Building</th>
              <th className="border border-gold/30 p-2">Unit</th>
              <th className="border border-gold/30 p-2">Customer</th>
              <th className="border border-gold/30 p-2">Contract ID</th>
              <th className="border border-gold/30 p-2">Amount</th>
              <th className="border border-gold/30 p-2">Expiry Date</th>
              <th className="border border-gold/30 p-2">Send WP</th>
            </tr>
          </thead>
           <tbody className="text-gray-text">

            <tr>
<td colSpan={7} className="border border-gold/30 p-3 text-center text-gold/60">
        No upcoming renewals
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-black shadow-md rounded-2xl p-6">
        <h2 className="text-lg font-semibold mb-4">PDC Due</h2>
<table className="w-full text-sm border border-gold/30">
  <thead className="bg-black text-gold border-b border-gold/30">
            <tr>
              <th className="border border-gold/30 p-2">Building</th>
              <th className="border border-gold/30 p-2">Unit</th>
              <th className="border border-gold/30 p-2">Customer</th>
              <th className="border border-gold/30 p-2">Cheque Date</th>
              <th className="border border-gold/30 p-2">Amount</th>
              <th className="border border-gold/30 p-2">Bank</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={6} className="border border-gold/30 p-2 text-center text-gray-400">
                No due cheques
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
