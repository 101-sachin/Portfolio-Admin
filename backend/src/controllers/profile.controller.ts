import type { Request, Response } from 'express';
import Profile from '../models/profile.js';

export const getProfile = async (req: Request, res: Response) => {
  try {
    const profile = await Profile.findOne().sort({ createdAt: 1 });
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    return res.status(200).json(profile);
  } catch (error) {
    console.error('Fetch profile error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const upsertProfile = async (req: Request, res: Response) => {
  try {
    const { fullName, professionalTitle, profileSummary, about, mail, phone, location, socialMediaUrls } = req.body;

    if (!fullName || !professionalTitle || !profileSummary || !about || !mail || !phone || !location) {
      return res.status(400).json({ message: 'Fields are required' });
    }

    const payload:any = {
      fullName: String(fullName).trim(),
      professionalTitle: String(professionalTitle).trim(),
      profileSummary: String(profileSummary).trim(),
      about: String(about).trim(),
      mail: String(mail).trim(),
      phone: String(phone).trim(),
      location: String(location).trim(),
      socialMediaUrls: (socialMediaUrls ?? []).map((url: string) => url.trim()),
    };

    const existingProfile = await Profile.findOne().sort({ createdAt: 1 });
    const profile = await Profile.findOneAndUpdate(
      existingProfile ? { _id: existingProfile._id } : {},
      payload,
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    return res.status(existingProfile ? 200 : 201).json({
      message: existingProfile ? 'Profile updated successfully' : 'Profile created successfully',
      profile,
    });
  } catch (error) {
    console.error('Profile save error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteProfile = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const profile = await Profile.findByIdAndDelete(id);
    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    return res.status(200).json({ message: 'Profile deleted successfully' });
  } catch (error) {
    console.error('Profile delete error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
