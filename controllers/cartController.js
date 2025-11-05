import cartService from '../services/cartService.js';

class CartController {
    // Get user's cart
    async getCart(req, res) {
        try {
            const { userId } = req.params;
            const cart = await cartService.getCartByUserId(userId);
            res.json(cart);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Add item to cart
    async addItem(req, res) {
        try {
            const { userId } = req.params;
            const { product_id, quantity, price } = req.body;
            
            if (!product_id || !quantity || !price) {
                return res.status(400).json({ error: 'Missing required fields' });
            }

            const item = { product_id, quantity, price };
            const cart = await cartService.addItemToCart(userId, item);
            res.json(cart);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Update item quantity
    async updateQuantity(req, res) {
        try {
            const { userId, productId } = req.params;
            const { quantity } = req.body;

            if (!quantity || quantity < 1) {
                return res.status(400).json({ error: 'Invalid quantity' });
            }

            const cart = await cartService.updateItemQuantity(userId, productId, quantity);
            res.json(cart);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Remove item from cart
    async removeItem(req, res) {
        try {
            const { userId, productId } = req.params;
            const cart = await cartService.removeItemFromCart(userId, productId);
            res.json(cart);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

    // Clear cart
    async clearCart(req, res) {
        try {
            const { userId } = req.params;
            const cart = await cartService.clearCart(userId);
            res.json(cart);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

export default new CartController(); 