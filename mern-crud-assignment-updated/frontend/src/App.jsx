import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layouts/Navbar.jsx';
import Footer from './components/layouts/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import AddItemPage from './pages/AddItemPage.jsx';
import EditItemPage from './pages/EditItemPage.jsx';
import ViewItemsPage from './pages/ViewItemsPage.jsx';
import ItemDetailsView from './components/views/ItemDetailsView.jsx';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="container mx-auto px-4 py-6 flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/items" element={<ViewItemsPage />} />
          <Route path="/items/:id" element={<ItemDetailsView />} />
          <Route path="/add-item" element={<AddItemPage />} />
          <Route path="/edit-item/:id" element={<EditItemPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
