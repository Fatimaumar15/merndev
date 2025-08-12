        # Assignment 02 Submission — MERN CRUD

        **Student Package Date:** 2025-08-09

        ## Repositories / Links
        - Frontend: _provide your GitHub link here_
        - Backend: _provide your GitHub link here_

        ## Screenshots (PNG)
        - screenshots/01-list-view.png
        - screenshots/02-add-item.png
        - screenshots/03-edit-item.png
        - screenshots/04-detail-view.png
        - screenshots/05-frontend-tree.png
        - screenshots/06-backend-tree.png

        ## Source Code Snippets

        ### React — All API Calls (`src/services/api.js`)
        ```js
        import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || 'http://localhost:5000/api',
});

export const getItems = async () => (await api.get('/items')).data;
export const getItemById = async (id) => (await api.get(`/items/${id}`)).data;
export const createItem = async (payload) => (await api.post('/items', payload)).data;
export const updateItem = async (id, payload) => (await api.put(`/items/${id}`, payload)).data;
export const deleteItem = async (id) => (await api.delete(`/items/${id}`)).data;

export default api;

        ```

        ### React — One Component (`ItemDetailsView.jsx`)
        ```jsx
        import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getItemById } from '../../services/api';

export default function ItemDetailsView() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getItemById(id).then(setItem).catch(e => setError(e.message));
  }, [id]);

  if (error) return <p className="text-red-600">{error}</p>;
  if (!item) return <p>Loading...</p>;

  return (
    <article className="max-w-2xl bg-white p-4 rounded shadow">
      <h2 className="text-3xl font-semibold mb-2">{item.title}</h2>
      <p className="text-gray-600 mb-4">${item.price?.toFixed(2)}</p>
      <p className="mb-4 whitespace-pre-wrap">{item.description || 'No description'}</p>
      <p className="text-xs text-gray-500 mb-4">Created: {new Date(item.createdAt).toLocaleString()}</p>
      <div className="space-x-2">
        <Link to={`/edit-item/${item._id}`} className="px-3 py-2 border rounded">Edit</Link>
        <Link to="/items" className="px-3 py-2 bg-black text-white rounded">Back to list</Link>
      </div>
    </article>
  );
}

        ```

        ### React — Dynamic Routing (`App.jsx` excerpt)
        ```jsx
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

        ```

        ### Node — Controllers (`controllers/itemController.js`)
        ```js
        import Item from '../models/itemModel.js';

export const getItems = async (req, res, next) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) { next(err); }
};

export const getItemById = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    res.json(item);
  } catch (err) { next(err); }
};

export const createItem = async (req, res, next) => {
  try {
    const item = await Item.create(req.body);
    res.status(201).json(item);
  } catch (err) { next(err); }
};

export const updateItem = async (req, res, next) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ error: 'Item not found' });
    res.json(item);
  } catch (err) { next(err); }
};

export const deleteItem = async (req, res, next) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) { next(err); }
};

        ```

        ### Node — Model (`models/itemModel.js`)
        ```js
        import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  price: { type: Number, default: 0 },
}, { timestamps: true });

export default mongoose.model('Item', itemSchema);

        ```

        ### Node — Routes (`routes/itemRoutes.js`)
        ```js
        import { Router } from 'express';
import { getItems, getItemById, createItem, updateItem, deleteItem } from '../controllers/itemController.js';

const router = Router();
router.get('/', getItems);
router.get('/:id', getItemById);
router.post('/', createItem);
router.put('/:id', updateItem);
router.delete('/:id', deleteItem);

export default router;

        ```

        ## How to Run
        1. **Backend**
           - `cd backend`
           - `cp .env.example .env` and set `MONGODB_URI`
           - `npm install`
           - `npm run dev`
        2. **Frontend**
           - `cd frontend`
           - `cp .env.example .env`
           - `npm install`
           - `npm run dev`

        ## Notes
        - Tech used: React, React Router DOM, Axios, Tailwind CSS, Express, Mongoose, MongoDB
        - CRUD routes implemented per spec.
