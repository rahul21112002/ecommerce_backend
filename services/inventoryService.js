import Inventory from '../models/inventory.js';

class InventoryService {
    // Create a new inventory item
    async createInventory(inventoryData) {
        try {
            // Check if product already exists
            const existingProduct = await Inventory.findOne({ product_id: inventoryData.product_id });
            if (existingProduct) {
                throw new Error('Product already exists in inventory');
            }
            
            const inventory = new Inventory(inventoryData);
            return await inventory.save();
        } catch (error) {
            if (error.message === 'Product already exists in inventory') {
                throw error;
            }
            throw new Error(`Error creating inventory: ${error.message}`);
        }
    }

    // Get all inventory items
    async getAllInventory() {
        try {
            return await Inventory.find();
        } catch (error) {
            throw new Error(`Error fetching inventory: ${error.message}`);
        }
    }

    // Get a single inventory item by product_id
    async getInventoryById(productId) {
        try {
            const inventory = await Inventory.findOne({ product_id: productId });
            if (!inventory) {
                throw new Error('Inventory item not found');
            }
            return inventory;
        } catch (error) {
            throw new Error(`Error fetching inventory item: ${error.message}`);
        }
    }

    // Update an inventory item
    async updateInventory(productId, updateData) {
        try {
            // Prevent changing product_id to an existing one
            if (updateData.product_id) {
                const existingProduct = await Inventory.findOne({ 
                    product_id: updateData.product_id,
                    _id: { $ne: productId } // Exclude current product
                });
                if (existingProduct) {
                    throw new Error('Product ID already exists');
                }
            }

            const inventory = await Inventory.findOneAndUpdate(
                { product_id: productId },
                updateData,
                { new: true, runValidators: true }
            );
            if (!inventory) {
                throw new Error('Inventory item not found');
            }
            return inventory;
        } catch (error) {
            throw new Error(`Error updating inventory: ${error.message}`);
        }
    }

    // Delete an inventory item
    async deleteInventory(productId) {
        try {
            const inventory = await Inventory.findOneAndDelete({ product_id: productId });
            if (!inventory) {
                throw new Error('Inventory item not found');
            }
            return { message: 'Inventory item deleted successfully' };
        } catch (error) {
            throw new Error(`Error deleting inventory: ${error.message}`);
        }
    }
}

export default new InventoryService();