import mongoose, { Schema } from 'mongoose';

interface IProfile {
  fullName: string;
  professionalTitle: string;
  profileSummary: string;
  about: string;
  mail: string;
  phone: string;
  location: string;
  socialMediaUrls: string[];
  profilePictureUrl?: string;
  resumePdfUrl?: string;
}

const profileSchema = new Schema<IProfile>(
  {
    fullName: { type: String, required: true, trim: true },
    professionalTitle: { type: String, required: true, trim: true },
    profileSummary: { type: String, required: true, trim: true },
    about: { type: String, required: true, trim: true },
    mail: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    socialMediaUrls: { type: [String], default: [] },
    profilePictureUrl: { type: String },
    resumePdfUrl: { type: String },
  },
  { timestamps: true }
);

const Profile = mongoose.model<IProfile>('Profile', profileSchema, 'Profile');
export default Profile;
