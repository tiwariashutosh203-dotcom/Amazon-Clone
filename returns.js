// Orders Management System
import { products } from './products.js';

// Get all orders
export function getAllOrders() {
  try {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    console.log('✅ Orders retrieved:', orders.length, 'order(s)');
    return orders;
  } catch (e) {
    console.error('❌ Error retrieving orders:', e);
    return [];
  }
}

// Return/Cancel an order
export function returnOrder(orderId, reason) {
  const orders = getAllOrders();
  const order = orders.find(o => o.id === orderId);
  
  if (order) {
    order.status = 'Returned';
    order.returnReason = reason;
    order.returnDate = new Date().toISOString();
    localStorage.setItem('orders', JSON.stringify(orders));
    console.log('✅ Order returned:', orderId);
    return { success: true, message: 'Order returned successfully' };
  }
  console.error('❌ Order not found for return:', orderId);
  return { success: false, message: 'Order not found' };
}

// Cancel an order (only if Processing status)
export function cancelOrder(orderId, reason) {
  const orders = getAllOrders();
  const order = orders.find(o => o.id === orderId);
  
  if (order && (order.status === 'Processing' || order.status === 'Pending')) {
    order.status = 'Cancelled';
    order.cancelReason = reason;
    order.cancelDate = new Date().toISOString();
    localStorage.setItem('orders', JSON.stringify(orders));
    console.log('✅ Order cancelled:', orderId);
    return { success: true, message: 'Order cancelled successfully' };
  }
  console.error('❌ Cannot cancel order. Status:', order?.status);
  return { success: false, message: 'Order cannot be cancelled. Only Processing orders can be cancelled.' };
}

// Get order details with product information
export function getOrderWithProducts(order) {
  const items = (order.items || []).map(cartItem => {
    const product = products.find(p => p.id === cartItem.productId);
    if (product) {
      return {
        ...cartItem,
        name: product.name,
        image: product.image,
        price: product.price
      };
    } else {
      console.warn('⚠️ Product not found:', cartItem.productId);
      return {
        ...cartItem,
        name: `Product (ID: ${cartItem.productId})`,
        image: 'images/placeholder.jpg',
        price: 0
      };
    }
  });
  return { ...order, itemsWithDetails: items };
}

// Get order status badge color
export function getStatusColor(status) {
  switch(status) {
    case 'Delivered': return '#28a745';
    case 'Shipped': return '#007bff';
    case 'Processing': return '#ffc107';
    case 'Cancelled': return '#dc3545';
    case 'Returned': return '#e83e8c';
    case 'Pending': return '#6c757d';
    default: return '#007185';
  }
}
