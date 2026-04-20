import mongoose, { Schema, Types } from 'mongoose';

interface IExperience {
  jobTitle: string;
  companyName: string;
  location: string;
  startDate: Date;
  endDate?: Date;
  description: string;
  projectsHandled: string[];
  skillsUsed: Types.ObjectId[];
  employmentType: Types.ObjectId; // Reference to List
  employmentTypeName: string;
  currentlyWorkingHere: boolean;
  companyWebsite?: string;
  companyLogo?: string;
}

const experienceSchema = new Schema<IExperience>(
  {
    jobTitle: { type: String, required: true },
    companyName: { type: String, required: true },
    location: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    description: { type: String, required: true },
    projectsHandled: { type: [String], default: [] },
    skillsUsed: [{ type: Schema.Types.ObjectId, ref: 'Skills' }],
    employmentType: {
      type: Schema.Types.ObjectId,
      ref: 'List',
      required: true,
    },
    employmentTypeName: { type: String, required: true },
    currentlyWorkingHere: { type: Boolean, default: false },
    companyWebsite: { type: String },
    companyLogo: { type: String },
  },
  { timestamps: true }
);

const Experience = mongoose.model<IExperience>('Experience', experienceSchema, 'Experience');

export default Experience;
