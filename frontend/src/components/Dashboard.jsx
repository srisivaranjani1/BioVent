

// import React, { useEffect, useState } from "react";
// import "../styles/dashboard.css";

// function Dashboard() {
//   const [gasData, setGasData] = useState({});
//   const [user, setUser] = useState({});

//   // Fetch logged-in user (from localStorage/session)
//   useEffect(() => {
//     const loggedUser = JSON.parse(localStorage.getItem("user")) || {
//       name: "Unknown User",
//       email: "user@biovent.com",
//     };
//     setUser(loggedUser);
//   }, []);

//   // Fetch gas data from ThingSpeak
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await fetch(
//           "https://api.thingspeak.com/channels/3132149/feeds/last.json?api_key=4V801OHQ5NLGXMUN"
//         );
//         const data = await res.json();
//         setGasData({
//           co2: data.field1,
//           methane: data.field2,
//           lpg: data.field3,
//           timestamp: data.created_at,
//         });
//       } catch (err) {
//         console.error("Error fetching data:", err);
//       }
//     };

//     fetchData();
//     const interval = setInterval(fetchData, 15000); // auto-refresh every 15s
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="dashboard-container">
//       <header className="dashboard-header">
//         <h2>BioVent Dashboard</h2>
//       </header>

//       <div className="dashboard-content">
//         <section className="profile-card">
//           <h3>User Profile</h3>
//           <p><strong>Name:</strong> {user.name}</p>
//           <p><strong>Email:</strong> {user.email}</p>
//         </section>

//         <section className="gas-table">
//           <h3>Live Gas Level Data</h3>
//           <table>
//             <thead>
//               <tr>
//                 <th>Gas Type</th>
//                 <th>Level (ppm)</th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr>
//                 <td>Methane</td>
//                 <td>{gasData.co2 || "Loading..."}</td>
//               </tr>
//               <tr>
//                 <td>Ammonia</td>
//                 <td>{gasData.methane || "Loading..."}</td>
//               </tr>
//             </tbody>
//           </table>
//           <p className="timestamp">
//             Last Updated:{" "}
//             {gasData.timestamp
//               ? new Date(gasData.timestamp).toLocaleString()
//               : "Fetching..."}
//           </p>
//         </section>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;




import React, { useEffect, useState } from "react";
import "../styles/dashboard.css";

function Dashboard() {
  const [gasData, setGasData] = useState({});
  const [gasHistory, setGasHistory] = useState([]); // <-- added for history
  const [user, setUser] = useState({});

  // Fetch logged-in user (from localStorage/session)
  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user")) || {
      name: "Unknown User",
      email: "user@biovent.com",
    };
    setUser(loggedUser);
  }, []);

  // Fetch gas data from ThingSpeak
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(
          "https://api.thingspeak.com/channels/3132149/feeds/last.json?api_key=4V801OHQ5NLGXMUN"
        );
        const data = await res.json();
        const newData = {
          co2: data.field1,
          methane: data.field2,
          lpg: data.field3,
          timestamp: data.created_at,
        };
        setGasData(newData);
        setGasHistory((prev) => [newData, ...prev].slice(0, 20)); // keep last 20
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 15000); // auto-refresh every 15s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2>BioVent Dashboard</h2>
      </header>

      <div className="dashboard-content">
        <section className="profile-card">
          <h3>User Profile</h3>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </section>

        <section className="gas-table">
          <h3>Live Gas Level Data</h3>
          <table>
            <thead>
              <tr>
                <th>Gas Type</th>
                <th>Level (ppm)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Methane</td>
                <td>{gasData.co2 || "Loading..."}</td>
              </tr>
              <tr>
                <td>Ammonia</td>
                <td>{gasData.methane || "Loading..."}</td>
              </tr>
            </tbody>
          </table>
          <p className="timestamp">
            Last Updated:{" "}
            {gasData.timestamp
              ? new Date(gasData.timestamp).toLocaleString()
              : "Fetching..."}
          </p>
        </section>

        {/* ✅ Added Gas History Section */}
        <section className="gas-history">
          <h3>Gas Data History</h3>
          <table>
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>CO₂</th>
                <th>Methane</th>
                <th>LPG</th>
              </tr>
            </thead>
            <tbody>
              {gasHistory.length === 0 ? (
                <tr>
                  <td colSpan="4">No history yet...</td>
                </tr>
              ) : (
                gasHistory.map((entry, index) => (
                  <tr key={index}>
                    <td>{new Date(entry.timestamp).toLocaleString()}</td>
                    <td>{entry.co2}</td>
                    <td>{entry.methane}</td>
                    <td>{entry.lpg}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
