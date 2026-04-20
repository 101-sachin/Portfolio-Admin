import type { Request, Response } from 'express';
import Project from '../models/project.js';
import List from '../models/list.js';

export const getProjects = async (req: Request, res: Response) => {
  try {
    const projects = await Project.find().populate('projectType').sort({ createdAt: -1 });
    return res.status(200).json(projects);
  } catch (error) {
    console.error('Fetch projects error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const createProject = async (req: Request, res: Response) => {
  try {
    const { title, description, thumbnailUrl, liveDemoLink, githubLink, projectTypeId } = req.body;

    if (!title || !description || !thumbnailUrl || !projectTypeId) {
      return res.status(400).json({ message: 'Required fields are missing' });
    }

    // Check for valid ObjectId format
    if (!/^[0-9a-fA-F]{24}$/.test(projectTypeId)) {
      return res.status(400).json({ message: 'Invalid projectTypeId format' });
    }

    const pType = await List.findById(projectTypeId);
    if (!pType) return res.status(400).json({ message: 'Project type not found' });

    const newProject = new Project({
      title, description, thumbnailUrl, liveDemoLink, githubLink,
      projectType: projectTypeId, projectTypeName: pType.label
    });

    await newProject.save();
    return res.status(201).json({ message: 'Project created successfully', project: newProject });
  } catch (error) {
    console.error('Save project error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateProject = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    if (updates.projectTypeId) {
      // Check for valid ObjectId format
      if (!/^[0-9a-fA-F]{24}$/.test(updates.projectTypeId)) {
        return res.status(400).json({ message: 'Invalid projectTypeId format' });
      }
      const pType = await List.findById(updates.projectTypeId);
      if (!pType) return res.status(400).json({ message: 'Project type not found' });
      updates.projectType = updates.projectTypeId;
      updates.projectTypeName = pType.label;
    }

    const project = await Project.findByIdAndUpdate(id, updates, { new: true });
    if (!project) return res.status(404).json({ message: 'Project not found' });

    return res.status(200).json({ message: 'Project updated successfully', project });
  } catch (error) {
    console.error('Project update error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteProject = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const project = await Project.findByIdAndDelete(id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    return res.status(200).json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Project delete error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
