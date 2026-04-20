import mongoose, { Schema, Types } from 'mongoose';

interface ISkills {
  name: string;
  level: number;
  category: Types.ObjectId;
  categoryName: string;
}

const skillsSchema = new Schema<ISkills>(
  {
    name: { type: String, required: true },
    level: { type: Number, required: true, min: 0, max: 100 },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'List',
      required: true,
    },
    categoryName: { type: String, required: true },
  },
  { timestamps: true }
);

const Skills = mongoose.model<ISkills>('Skills', skillsSchema, 'Skills');

export default Skills;