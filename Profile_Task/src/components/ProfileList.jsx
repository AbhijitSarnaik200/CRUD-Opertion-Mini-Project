const ProfileList = ({ profiles, onDelete, onEdit }) => {
  return (
    <div className="mt-4">
      {profiles.map((p) => (
        <div 
          key={p._id} 
          className="border p-3 mb-2"
          >
          <h3 className="font-bold">{p.name}</h3>
          <p>{p.email}</p>
          <p>{p.phone}</p>
          <p>{p.address}</p>

          <button 
          onClick={() => onEdit(p)} 
          className="mr-2 text-blue-500"
          >
            Edit
          </button>
          <button 
          onClick={() => onDelete(p._id)} 
          className="text-red-500"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProfileList;