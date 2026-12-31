// src/pages/AdminDashboard.js
import { useEffect, useState } from "react";
import axios from "axios";
import API from "../Services/api";

export default function AdminDashboard() {
    const [data, setData] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        axios.get(`${API.admin}/dashboard`, { withCredentials: true })
            .then(res => setData(res.data))
            .catch(err => {
                if (err.response?.status === 401) {
                    window.location.href = "/admin-login"; // redirect if not logged in
                } else {
                    setError("Could not load the dashboard.");
                }
            });
    }, []);

    return (
        <div>
            <h1>Admin Dashboard</h1>
            {error ? <p>{error}</p> : data ? <pre>{JSON.stringify(data, null, 2)}</pre> : <p>Loading...</p>}
        </div>
    );
}