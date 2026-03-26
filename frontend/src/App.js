import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Fetch contacts from backend
  const fetchContacts = async () => {
    const res = await axios.get("/api/contacts");
    setContacts(res.data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const addContact = async () => {
  try {
    await axios.post("/api/contacts", { name, email, phone });
    setName(""); setEmail(""); setPhone("");
    fetchContacts();
  } catch (err) {
    console.error(err);
    alert("Failed to add contact");
  }
};

  const deleteContact = async (id) => {
    await axios.delete(`/api/contacts/${id}`);
    fetchContacts();
  };

  const updateContact = async (id) => {
    const newName = prompt("Enter new name:");
    const newEmail = prompt("Enter new email:");
    const newPhone = prompt("Enter new phone:");
    await axios.put(`/api/contacts/${id}`, {
      name: newName,
      email: newEmail,
      phone: newPhone
    });
    fetchContacts();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Contact Management App</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} />
      <button onClick={addContact}>Add</button>
      <ul>
        {contacts.map(c => (
          <li key={c._id}>
            {c.name} - {c.email} - {c.phone}
            <button onClick={() => updateContact(c._id)}>Update</button>
            <button onClick={() => deleteContact(c._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;