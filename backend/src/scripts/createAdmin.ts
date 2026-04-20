import dotenv from 'dotenv';
import { connect } from 'mongoose';
import User from '../models/user.js';
import { hashPassword } from '../utils/password.js';

dotenv.config({ quiet: true });

async function createAdmin() {
  try {
    // Connect to MongoDB
    await connect(process.env.DBURL as string);
    console.log('Connected to MongoDB');

    // Single-user mode: allow only one account for now.
    const existingUser = await User.findOne().sort({ createdAt: 1 });
    if (existingUser) {
      console.log('Single-user mode is enabled. Existing user:', existingUser.username);
      process.exit(0);
    }

    // Get admin credentials from environment variables or use defaults
    const adminUsername = process.env.ADMIN_USERNAME || 'sachin';
    const adminPassword = process.env.ADMIN_PASSWORD || 'speed1706';

    // Hash the password
    const hashedPassword = await hashPassword(adminPassword);

    // Create admin user
    const admin = new User({
      username: adminUsername,
      password: hashedPassword,
      role: 'admin',
    });

    await admin.save();

    console.log('✅ Admin user created successfully!');
    console.log(`Username: ${adminUsername}`);
    console.log(`Password: ${adminPassword}`);
    console.log('⚠️  Please change the default password after first login!');

    process.exit(0);
  } catch (error) {
    console.error('Error creating admin user:', error);
    process.exit(1);
  }
}

createAdmin();
