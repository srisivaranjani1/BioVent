import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/dashboard.css";

function GasLevel() {
  const [gasData, setGasData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          "https://api.thingspeak.com/channels/3100607/feeds.json?results=5"
        );
        setGasData(res.data.feeds);
      } catch (err) {
        console.error("Error fetching data", err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 10000); // refresh every 10s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page-container">
      <h2>Gas Level Readings</h2>
      {gasData.length === 0 ? (
        <p>Loading...</p>
      ) : (
        <table className="gas-table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Gas Value</th>
            </tr>
          </thead>
          <tbody>
            {gasData.map((d, i) => (
              <tr key={i}>
                <td>{new Date(d.created_at).toLocaleString()}</td>
                <td>{d.field1}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default GasLevel;
