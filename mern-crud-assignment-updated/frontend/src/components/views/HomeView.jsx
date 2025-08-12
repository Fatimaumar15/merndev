import React from 'react';
import { Link } from 'react-router-dom';

export default function HomeView() {
  return (
    <section className="max-w-2xl mx-auto text-center">
      <h1 className="text-3xl font-bold mb-4">Full‑Stack CRUD App</h1>
      <p className="text-gray-600 mb-6">React + Node + Express + MongoDB</p>
      <div className="space-x-2">
        <Link to="/items" className="px-4 py-2 bg-black text-white rounded">View Items</Link>
        <Link to="/add-item" className="px-4 py-2 border rounded">Add Item</Link>
      </div>
    </section>
  );
}
