import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import './Piechart.css';

function Piechart() {
  const [pie, setPie] = useState([
    { name: "Adidas", count: 0 },
    { name: "Puma", count: 0 },
    { name: "Nike", count: 0 },
    { name: "Asics", count: 0 },
    { name: "NewBalance", count: 0 }
  ]);

  const COLORS = ["#0088FE", "#FF8042", "#00C49F", "#FFBB28", "#AA336A"]

  useEffect(() => {
    async function fetch() {
      try {
        const res = await axios.get("http://localhost:5001/products");
        const products = res.data;

        const adidas = products.filter((pro) => pro.name === "Adidas").length;
        const puma = products.filter((pro) => pro.name === "Puma").length;
        const nike = products.filter((pro) => pro.name === "Nike").length;
        const asics = products.filter((pro) => pro.name === "Asics").length;
        const newbalance = products.filter((pro) => pro.name === "NewBalance").length;

        setPie([
          { name: "Adidas", count: adidas },
          { name: "Puma", count: puma },
          { name: "Nike", count: nike },
          { name: "Asics", count: asics },
          { name: "NewBalance", count: newbalance }
        ]);
      } catch (err) {
        console.log("error", err);
      }
    }
    fetch();
  }, []);

  return (
    <div className="piechart-container">
      <h3 className="piechart-title">Products by Brand</h3>
      <ResponsiveContainer width="100%" height="100%" className="piechart-chart">
    <PieChart>
  <Pie
    data={pie}
    dataKey="count"
    nameKey="name"
    cx="50%"
    cy="50%"
    outerRadius={150}
    fill="#8884d8"
    label={({ percent }) => `${(percent * 100).toFixed(0)}%`} 
    labelLine={false}  
    paddingAngle={0}
  >
    {pie.map((entry, index) => (
      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
    ))}
  </Pie>
  <Tooltip formatter={(value, name) => [`${value}`, `${name}`]} />
  <Legend layout="vertical" align="right" verticalAlign="middle" /> {/* ✅ Brand names on side */}
</PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Piechart;
