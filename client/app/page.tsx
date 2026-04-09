"use client";

import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

type Product = {
  id: number;
  name: string;
  date: string;
};

export default function Page() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  // CREATE
  const addProduct = () => {
    if (!name) return;

    const newProduct: Product = {
   
      id: products.length+1, // better unique ID
      name,
      date: new Date().toLocaleString(),
    };

    setProducts([...products, newProduct]);
    setName("");
    toast.success("Product added");
  };

  // DELETE
  const deleteProduct = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
    toast.success("Product deleted");
  };

  // EDIT START
  const startEdit = (id: number, currentName: string) => {
    setEditId(id);
    setName(currentName);
  };

  // UPDATE
  const updateProduct = () => {
    setProducts(products.map((p) => (p.id === editId ? { ...p, name } : p)));
    setEditId(null);
    setName("");
    toast.success("Product updated");
  };

  // VIEW (GET BY ID with toast)
  const getById = (id: number) => {
    const product = products.find((p) => p.id === id);

    if (product) {
      toast.success(`ID: ${product.id} | ${product.name} | ${product.date}`);
    } else {
      toast.error("Product not found");
    }
  };

  // SEARCH
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="container">
      <Toaster position="top-right" />

      <h1>Product Tracker</h1>

      {/* CREATE / UPDATE */}
      <div className="form">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter product name"
        />
        {editId ? (
          <button onClick={updateProduct}>Update</button>
        ) : (
          <button onClick={addProduct}>Add</button>
        )}
      </div>

      {/* SEARCH */}
      <input
        className="search"
        placeholder="Search product..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* TABLE */}
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Date & Time</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.date}</td>
              <td>
                <button
                  onClick={() => getById(p.id)}
                  style={{ background: "green" }}
                >
                  View
                </button>
                <button
                  onClick={() => startEdit(p.id, p.name)}
                  style={{ background: "black" }}
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteProduct(p.id)}
                  style={{ background: "red" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
