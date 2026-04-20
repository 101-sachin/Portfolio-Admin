import type { Request, Response } from 'express';
import List from '../models/list.js';

export const getLists = async (req: Request, res: Response) => {
  try {
    const { group } = req.query;
    const filter = group ? { group } : {};
    const lists = await List.find(filter).sort({ label: 1 });
    return res.status(200).json(lists);
  } catch (error) {
    console.error('Fetch lists error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const createList = async (req: Request, res: Response) => {
  try {
    const { group, label, value } = req.body;
    if (!group || !label || !value) {
      return res.status(400).json({ message: 'Group, label and value are required' });
    }
    const newList = new List({ group, label, value });
    await newList.save();
    return res.status(201).json(newList);
  } catch (error: any) {
    console.error('Save list error:', error);
    if (error.code === 11000) return res.status(400).json({ message: 'Value already exists' });
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateList = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { label, value } = req.body;

    const list = await List.findByIdAndUpdate(id, { label, value }, { new: true });
    if (!list) return res.status(404).json({ message: 'List item not found' });

    return res.status(200).json({ message: 'List updated successfully', list });
  } catch (error) {
    console.error('List update error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteList = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const list = await List.findByIdAndDelete(id);
    if (!list) return res.status(404).json({ message: 'List item not found' });
    return res.status(200).json({ message: 'List item deleted successfully' });
  } catch (error) {
    console.error('List delete error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
