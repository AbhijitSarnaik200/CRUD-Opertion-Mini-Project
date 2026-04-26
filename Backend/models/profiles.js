import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true 
  },
  phone: { 
    type: String 
  },
  address: { 
    type: String 
  },
}, { timestamps: true }
);

export default mongoose.model("Profile", profileSchema);