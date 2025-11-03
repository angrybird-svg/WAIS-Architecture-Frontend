"use client";
import axios from "axios";

const API_URL = "http://localhost:5000/api/admin/payments";

// 🔹 Fetch all payments
export const fetchPayments = async (token: string) => {
  const res = await axios.get(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};

// 🔹 Fetch summary (total revenue, success count, failed count)
export const fetchPaymentSummary = async (token: string) => {
  const res = await axios.get(`${API_URL}/summary`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
};
