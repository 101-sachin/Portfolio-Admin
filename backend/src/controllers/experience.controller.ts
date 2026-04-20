import type { Request, Response } from 'express';
import Experience from '../models/experience.js';
import List from '../models/list.js';

export const getExperience = async (req: Request, res: Response) => {
  try {
    const experience = await Experience.find().populate('employmentType').sort({ startDate: -1 });
    return res.status(200).json(experience);
  } catch (error) {
    console.error('Fetch experience error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const createExperience = async (req: Request, res: Response) => {
  try {
    const { jobTitle, companyName, location, startDate, endDate, description, projectsHandled, skillsUsed, employmentTypeId, currentlyWorkingHere, companyWebsite, companyLogo } = req.body;

    if (!jobTitle || !companyName || !location || !startDate || !description || !employmentTypeId) {
      return res.status(400).json({ message: 'Required fields are missing' });
    }

    // Check for valid ObjectId format
    if (!/^[0-9a-fA-F]{24}$/.test(employmentTypeId)) {
      return res.status(400).json({ message: 'Invalid employmentTypeId format' });
    }

    const empType = await List.findById(employmentTypeId);
    if (!empType) return res.status(400).json({ message: 'Employment type not found' });

    const newExperience = new Experience({
      jobTitle, companyName, location, startDate, endDate, description,
      projectsHandled: projectsHandled ?? [],
      skillsUsed: skillsUsed ?? [],
      employmentType: employmentTypeId,
      employmentTypeName: empType.label,
      currentlyWorkingHere: currentlyWorkingHere ?? false,
      companyWebsite, companyLogo
    });

    await newExperience.save();
    return res.status(201).json({ message: 'Experience created successfully', experience: newExperience });
  } catch (error) {
    console.error('Experience save error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateExperience = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (updates.employmentTypeId) {
      // Check for valid ObjectId format
      if (!/^[0-9a-fA-F]{24}$/.test(updates.employmentTypeId)) {
        return res.status(400).json({ message: 'Invalid employmentTypeId format' });
      }
      const empType = await List.findById(updates.employmentTypeId);
      if (!empType) return res.status(400).json({ message: 'Employment type not found' });
      updates.employmentType = updates.employmentTypeId;
      updates.employmentTypeName = empType.label;
    }

    const experience = await Experience.findByIdAndUpdate(id, updates, { new: true });
    if (!experience) return res.status(404).json({ message: 'Experience not found' });

    return res.status(200).json({ message: 'Experience updated successfully', experience });
  } catch (error) {
    console.error('Experience update error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteExperience = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const experience = await Experience.findByIdAndDelete(id);
    if (!experience) return res.status(404).json({ message: 'Experience not found' });
    return res.status(200).json({ message: 'Experience deleted successfully' });
  } catch (error) {
    console.error('Experience delete error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
