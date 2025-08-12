import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded hover:bg-gray-200 ${isActive ? 'font-semibold underline' : ''}`;

  return (
    <nav className="bg-white border-b">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold">MERN CRUD</Link>
        <div className="space-x-2">
          <NavLink to="/" className={linkClass}>Home</NavLink>
          <NavLink to="/items" className={linkClass}>Items</NavLink>
          <NavLink to="/add-item" className={linkClass}>Add Item</NavLink>
        </div>
      </div>
    </nav>
  );
}
