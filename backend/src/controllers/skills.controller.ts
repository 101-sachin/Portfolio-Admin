import type { Request, Response } from 'express';
import Skills from '../models/skills.js';
import List from '../models/list.js';

export const getSkills = async (req: Request, res: Response) => {
  try {
    const skills = await Skills.find().populate('category').sort({ createdAt: -1 });
    return res.status(200).json(skills);
  } catch (error) {
    console.error('Fetch skills error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const createSkill = async (req: Request, res: Response) => {
  try {
    const { name, level, categoryId } = req.body;

    if (!name || level === undefined || !categoryId) {
      return res.status(400).json({ message: 'All fields (name, level, categoryId) are required' });
    }

    // Check for valid ObjectId format
    if (!/^[0-9a-fA-F]{24}$/.test(categoryId)) {
      return res.status(400).json({ message: 'Invalid categoryId format' });
    }

    const category = await List.findById(categoryId);
    if (!category) return res.status(400).json({ message: 'Category not found in Lists' });

    const newSkill = new Skills({ 
      name, 
      level, 
      category: categoryId, 
      categoryName: category.label 
    });
    await newSkill.save();

    return res.status(201).json({ message: 'Skill created successfully', skill: newSkill });
  } catch (error: any) {
    console.error('Skill save error:', error);
    return res.status(500).json({ message: error.message || 'Internal server error' });
  }
};

export const updateSkill = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, level, categoryId } = req.body;

    const skill = await Skills.findById(id);
    if (!skill) return res.status(404).json({ message: 'Skill not found' });

    if (name) skill.name = name;
    if (level !== undefined) skill.level = level;
    if (categoryId) {
      const category = await List.findById(categoryId);
      if (!category) return res.status(400).json({ message: 'Category not found' });
      skill.category = categoryId;
      skill.categoryName = category.label;
    }

    await skill.save();
    return res.status(200).json({ message: 'Skill updated successfully', skill });
  } catch (error) {
    console.error('Skill update error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteSkill = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const skill = await Skills.findByIdAndDelete(id);
    if (!skill) return res.status(404).json({ message: 'Skill not found' });
    return res.status(200).json({ message: 'Skill deleted successfully' });
  } catch (error) {
    console.error('Skill delete error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
