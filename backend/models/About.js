import mongoose from "mongoose";

// Singleton document holding hero/about content
const aboutSchema = new mongoose.Schema(
  {
    name: { type: String, default: "Your Name" },
    role: { type: String, default: "Full-Stack Developer" },
    tagline: { type: String, default: "I build things for the web." },
    bio: { type: String, default: "Write a short bio about yourself here." },
    location: { type: String, default: "" },
    email: { type: String, default: "" },
    availableForWork: { type: Boolean, default: true },
    resumeUrl: { type: String, default: "" },
    // URL to a hosted headshot/profile photo (e.g. Cloudinary, S3, or any
    // public image link). Rendered in the Hero section.
    photoUrl: { type: String, default: "" },
    // Manually-set stats that don't have their own collection. Projects
    // count is instead derived live from the Projects collection - see
    // statsController.js - so it's never stored here.
    clientsCount: { type: Number, default: 0 },
    yearsExperience: { type: Number, default: 0 },
    socials: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      twitter: { type: String, default: "" },
      website: { type: String, default: "" },
    },
    skills: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model("About", aboutSchema);
