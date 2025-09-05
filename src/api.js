import axios from "axios";

export const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";

export const http = axios.create({
baseURL: API_BASE,
withCredentials: true, // important to send/receive cookies
});