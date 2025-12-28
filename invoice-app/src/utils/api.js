// src/utils/api.js
const BASE_URL = 'http://localhost:3000';

export const fetchInvoices = async () => {
  try {
    const res = await fetch(`${BASE_URL}/invoices`);
    if (!res.ok) throw new Error(res.status);
    return await res.json();          // ← برمی‌گردونه آرایه فاکتورها
  } catch (err) {
    console.error('❌ fetchInvoices:', err);
    return [];                        // ← در صورت خطا آرایه خالی
  }
};

export const addInvoice = async (invoice) => {
  const res = await fetch(`${BASE_URL}/invoices`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(invoice),
  });
  return res.json();                  // ← فاکتور ذخیره‌شده با id جدید
};