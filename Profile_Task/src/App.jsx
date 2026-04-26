import { useEffect, useState } from "react";
import API from "./services/api";
import ProfileForm from "./components/ProfileForm";
import ProfileList from "./components/ProfileList";

function App() {
  const [profiles, setProfiles] = useState([]);
  const [editing, setEditing] = useState(null);

  const fetchProfiles = async () => {
    const res = await API.get("/profiles");
    setProfiles(res.data);
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  const handleSubmit = async (data) => {
    if (editing) {
      await API.put(`/profiles/${editing._id}`, data);
      setEditing(null);
    } else {
      await API.post("/profiles", data);
    }
    fetchProfiles();
  };

  const handleDelete = async (id) => {
    await API.delete(`/profiles/${id}`);
    fetchProfiles();
  };

  return (
    <div className="max-w-xl mx-auto p-5">
      <h1 className="text-xl font-bold mb-4">
        MERN - Technical Task Of Profile CRUD Application
      </h1>
      <ProfileForm 
        onSubmit={handleSubmit} 
        editingProfile={editing} 
        />
      <ProfileList 
        profiles={profiles} 
        onDelete={handleDelete} 
        onEdit={setEditing} 
        />
    </div>
  );
}

export default App;