import mongoose, { Schema } from 'mongoose';

interface IList {
  group: string; // e.g., 'skill-category', 'employment-type', 'project-type'
  label: string; // e.g., 'Frontend'
  value: string; // e.g., 'frontend'
}

const listSchema = new Schema<IList>(
  {
    group: { type: String, required: true, index: true },
    label: { type: String, required: true },
    value: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

// Unique combination of group and value
listSchema.index({ group: 1, value: 1 }, { unique: true });

const List = mongoose.model<IList>('List', listSchema, 'Lists');

export default List;
