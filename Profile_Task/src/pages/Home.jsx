import { useEffect, useState } from "react";
import ProfileForm from "../components/ProfileForm";
import ProfileList from "../components/ProfileList";
import api from "../services/api.js";

export default function Home() {
  const [profiles, setProfiles] = useState([]);
  const [selected, setSelected] = useState(null);

  const loadProfiles = async () => {
    const res = await api.getProfiles();
    setProfiles(res.data);
  };

  useEffect(() => {
    loadProfiles();
  }, []);

  const handleSubmit = async (data) => {
    if (selected) {
      await api.updateProfile(selected._id, data);
      setSelected(null);
    } else {
      await api.createProfile(data);
    }
    loadProfiles();
  };

  const handleDelete = async (id) => {
    await api.deleteProfile(id);
    loadProfiles();
  };

  return (
    <div className="p-6">
      <ProfileForm onSubmit={handleSubmit} selected={selected} />
      <ProfileList profiles={profiles} onDelete={handleDelete} onEdit={setSelected} />
    </div>
  );
}