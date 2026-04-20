import mongoose, { Schema, Types } from 'mongoose';

interface IProject {
  title: string;
  description: string;
  thumbnailUrl: string;
  liveDemoLink?: string;
  githubLink?: string;
  projectType: Types.ObjectId; // Reference to List
  projectTypeName: string;
}

const projectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    thumbnailUrl: { type: String, required: true },
    liveDemoLink: { type: String },
    githubLink: { type: String },
    projectType: {
      type: Schema.Types.ObjectId,
      ref: 'List',
      required: true,
    },
    projectTypeName: { type: String, required: true },
  },
  { timestamps: true }
);

const Project = mongoose.model<IProject>('Project', projectSchema, 'Projects');

export default Project;
