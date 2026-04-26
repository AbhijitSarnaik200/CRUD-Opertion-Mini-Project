import React, { useState, useEffect } from "react";

const ProfileForm = ({ onSubmit, editingProfile }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    if (editingProfile) {
      setForm(editingProfile);
    }
  }, [editingProfile]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      alert("Name and Email are required");
      return;
    }
    onSubmit(form);
    setForm({
      name: "",
      email: "",
      phone: "",
      address: "",
    });
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      className="space-y-2"
      >
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        className="border p-2 w-full"
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        className="border p-2 w-full"
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone"
        value={form.phone}
        onChange={handleChange}
        className="border p-2 w-full"
      />

      <input
        type="text"
        name="address"
        placeholder="Address"
        value={form.address}
        onChange={handleChange}
        className="border p-2 w-full"
      />

      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        {editingProfile ? "Update Profile" : "Add Profile"}
      </button>
    </form>
  );
};

export default ProfileForm;