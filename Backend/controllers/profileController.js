import Profile from "../models/profiles.js";

// For Createing The User 
export const createProfile = async (req, res) => {
  try {
    const profile = await Profile.create(req.body);
    res.json(profile);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// For Read all User 
export const getProfiles = async (req, res) => {
  const profiles = await Profile.find();
  res.json(profiles);
};

// This is For Update The User
export const updateProfile = async (req, res) => {
  try {
    const updatedProfile = await Profile.findByIdAndUpdate(
      req.params.id,
      req.body,
      { returnDocument: "after" } 
    );

    res.json(updatedProfile);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// For Deleting The User
export const deleteProfile = async (req, res) => {
  await Profile.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
};