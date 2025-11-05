
import inventoryService from '../services/inventoryService.js';

// Create a new inventory item
export const createInventory = async (req, res) => {
    try {
        const inventory = await inventoryService.createInventory(req.body);
        res.status(201).json(inventory);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all inventory items
export const getAllInventory = async (req, res) => {
    try {
        const inventory = await inventoryService.getAllInventory();
        res.json(inventory);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get a single inventory item by product_id
export const getInventoryById = async (req, res) => {
    try {
        const inventory = await inventoryService.getInventoryById(req.params.product_id);
        res.json(inventory);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

// Update an inventory item
export const updateInventory = async (req, res) => {
    try {
        const inventory = await inventoryService.updateInventory(req.params.product_id, req.body);
        res.json(inventory);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

// Delete an inventory item
export const deleteInventory = async (req, res) => {
    try {
        const result = await inventoryService.deleteInventory(req.params.product_id);
        res.json(result);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};