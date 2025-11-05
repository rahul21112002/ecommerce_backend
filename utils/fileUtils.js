import fs from 'fs/promises';
import path from 'path';

export const deleteFiles = async (filePaths) => {
  try {
    const deletePromises = filePaths.map(async (filePath) => {
      try {
        await fs.unlink(filePath);
      } catch (error) {
        console.error(`Error deleting file ${filePath}:`, error);
      }
    });

    await Promise.all(deletePromises);
  } catch (error) {
    console.error('Error in deleteFiles:', error);
    throw new Error('Failed to delete files');
  }
}; 