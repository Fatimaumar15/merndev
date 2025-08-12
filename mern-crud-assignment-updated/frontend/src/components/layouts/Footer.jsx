import React from 'react';
export default function Footer() {
  return (
    <footer className="bg-white border-t">
      <div className="container mx-auto px-4 py-4 text-sm text-gray-500">
        MERN CRUD • {new Date().getFullYear()}
      </div>
    </footer>
  );
}
