'use client';

import React, { useState, FormEvent } from 'react';
import { useRouter } from "next/navigation";

export default function Register() {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [number, setNumber] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; number?: string }>({});
  const router = useRouter();

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!name.trim()) newErrors.name = 'Name is required';
    else if (name.trim().length < 2) newErrors.name = 'Name must be at least 2 characters';

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!emailRegex.test(email)) newErrors.email = 'Invalid email address';

    if (!number.trim()) newErrors.number = 'Number is required';
    else if (!/^\d{10}$/.test(number)) newErrors.number = 'Number must be 10 digits';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, number }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Error creating user');
      }

      const data = await res.json();
      setMessage(`User created with ID: ${data.id}`);
      setName('');
      setEmail('');
      setNumber('');
      setErrors({});
    } catch (err: any) {
      setMessage(err.message);
    }
  };

  return (
    <>
    <button
      onClick={() => router.push("/")} // 👈 change "/dashboard" to your desired route
      className="px-4 py-2  text-gray-800 rounded-lg "
    >
      ← Back
    </button>
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      
      <div className="bg-white p-6 rounded shadow-md w-full max-w-sm">
        <h1 className="text-xl font-semibold text-center mb-4">Register User</h1>

        <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border rounded"
            />
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          <div>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border rounded"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <input
              type="text"
              placeholder="Number"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              className="w-full px-3 py-2 border rounded"
            />
            {errors.number && <p className="text-red-500 text-sm mt-1">{errors.number}</p>}
          </div>

          <button className="mt-2 bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
            Register
          </button>
        </form>

        {message && <p className="mt-3 text-center text-red-500">{message}</p>}
      </div>
    </div>
    </>
  );
}
