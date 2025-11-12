import { useEffect, useState } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import "../styles/dashboard.css";

function Charts() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const res = await axios.get(
          "https://api.thingspeak.com/channels/YOUR_CHANNEL_ID/feeds.json?results=10"
        );
        const formatted = res.data.feeds.map((item) => ({
          time: new Date(item.created_at).toLocaleTimeString(),
          value: parseFloat(item.field1),
        }));
        setData(formatted);
      } catch (err) {
        console.error("Error loading chart data", err);
      }
    };
    fetchChartData();
  }, []);

  return (
    <div className="page-container">
      <h2>Gas Level Chart</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#800080" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Charts;
