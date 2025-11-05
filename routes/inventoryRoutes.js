import express from 'express';
import {
    createInventory,
    getAllInventory,
    getInventoryById,
    updateInventory,
    deleteInventory
} from '../controllers/inventoryController.js';

const router = express.Router();

// Create a new inventory item
router.post('/create', createInventory);

// Get all inventory items
router.get('/getallinventories', getAllInventory);

// Get a single inventory item by product_id
router.get('/singleinventory/:product_id', getInventoryById);

// Update an inventory item
router.put('/updateinventory/:product_id', updateInventory);

// Delete an inventory item
router.delete('/delete/:product_id', deleteInventory);

export default router; 