import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import styles from './adminbar.module.css'

function AdminBarchart() {
    const [bar, setBar] = useState([
        { name: "Users", count: 0 },
        { name: "Products", count: 0 },
        { name: "Orders", count: 0 }
    ])

    useEffect(() => {
        async function fetch() {
            try {
                const userRes = await axios.get("http://localhost:5001/users")
                const prodRes = await axios.get("http://localhost:5001/products")

                const orderRes = userRes.data.reduce((acc, user) => acc + (user.orders ? user.orders.length : 0), 0)
                const user = userRes.data.length
                const product = prodRes.data.length

                setBar([
                    { name: "Users", count: user },
                    { name: "Products", count: product },
                    { name: "Orders", count: orderRes }
                ])
            } catch (err) {
                console.log("Error:", err)
            }
        }
        fetch()
    }, [])

    return (
        <div className={styles.chartWrapper}>
            <h3 className={styles.chartHeading} style={{textAlign:"center"}}>Platform Statistics</h3>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={bar} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#4e73df" barSize={40} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}

export default AdminBarchart
