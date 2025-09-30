import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function OrderChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5001/users").then((res) => {
      const users = res.data;

      
      const orderData = users.map((user) => ({
        name: user.username,
        orders: user.orders ? user.orders.length : 0,
      }));

      setData(orderData);
    });
  }, []);

  return (
    <div style={{ width: "100%", height: 400 }}>
      <h2 style={{ textAlign: "center" }}>Orders per User</h2>
      <ResponsiveContainer>
        <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="orders" stroke="#8884d8" strokeWidth={3} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default OrderChart;
