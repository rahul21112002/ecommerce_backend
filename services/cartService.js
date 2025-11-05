import Cart from '../models/cart.js';

class CartService {
    // Create a new cart
    async createCart(userId) {
        try {
            const cart = new Cart({ user_id: userId });
            return await cart.save();
        } catch (error) {
            throw new Error(`Error creating cart: ${error.message}`);
        }
    }

    // Get cart by user ID
    async getCartByUserId(userId) {
        try {
            const cart = await Cart.findOne({ user_id: userId });
            if (!cart) {
                return { message: 'Cart not found', items: [] };
            }
            return cart;
        } catch (error) {
            throw new Error(`Error fetching cart: ${error.message}`);
        }
    }

    // Add item to cart
    async addItemToCart(userId, item) {
        try {
            let cart = await Cart.findOne({ user_id: userId });
            
            if (!cart) {
                cart = await this.createCart(userId);
            }

            // Check if item already exists in cart
            const existingItemIndex = cart.items.findIndex(
                i => i.product_id === item.product_id
            );

            if (existingItemIndex >= 0) {
                // Update quantity if item exists
                cart.items[existingItemIndex].quantity += item.quantity;
            } else {
                // Add new item
                cart.items.push(item);
            }

            // Update total
            cart.total = this.calculateTotal(cart.items);
            
            return await cart.save();
        } catch (error) {
            throw new Error(`Error adding item to cart: ${error.message}`);
        }
    }

    // Update item quantity
    async updateItemQuantity(userId, productId, quantity) {
        try {
            const cart = await Cart.findOne({ user_id: userId });
            if (!cart) {
                throw new Error('Cart not found');
            }

            const itemIndex = cart.items.findIndex(
                item => item.product_id === productId
            );

            if (itemIndex === -1) {
                throw new Error('Item not found in cart');
            }

            cart.items[itemIndex].quantity = quantity;
            cart.total = this.calculateTotal(cart.items);
            
            return await cart.save();
        } catch (error) {
            throw new Error(`Error updating cart: ${error.message}`);
        }
    }

    // Remove item from cart
    async removeItemFromCart(userId, productId) {
        try {
            const cart = await Cart.findOne({ user_id: userId });
            if (!cart) {
                throw new Error('Cart not found');
            }

            cart.items = cart.items.filter(
                item => item.product_id !== productId
            );
            
            cart.total = this.calculateTotal(cart.items);
            
            return await cart.save();
        } catch (error) {
            throw new Error(`Error removing item from cart: ${error.message}`);
        }
    }

    // Clear cart
    async clearCart(userId) {
        try {
            const cart = await Cart.findOne({ user_id: userId });
            if (!cart) {
                throw new Error('Cart not found');
            }

            cart.items = [];
            cart.total = 0;
            
            return await cart.save();
        } catch (error) {
            throw new Error(`Error clearing cart: ${error.message}`);
        }
    }

    // Helper method to calculate total
    calculateTotal(items) {
        return items.reduce((total, item) => 
            total + (item.price * item.quantity), 0
        );
    }
}

export default new CartService(); 