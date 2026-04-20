import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

async function cleanup() {
  try {
    await mongoose.connect(process.env.DBURL as string);
    console.log('Connected to MongoDB');

    const collections = ['Experience', 'Skills', 'Projects'];

    for (const colName of collections) {
      try {
        const collection = mongoose.connection.collection(colName);
        const indexes = await collection.indexes();
        const hasIdIndex = indexes.some(idx => idx.name === 'id_1');

        if (hasIdIndex) {
          await collection.dropIndex('id_1');
          console.log(`Dropped index 'id_1' from ${colName}`);
        } else {
          console.log(`No 'id_1' index found on ${colName}`);
        }
      } catch (err: any) {
        console.error(`Error processing ${colName}:`, err.message);
      }
    }

    console.log('Cleanup finished');
    process.exit(0);
  } catch (error) {
    console.error('Connection error:', error);
    process.exit(1);
  }
}

cleanup();
