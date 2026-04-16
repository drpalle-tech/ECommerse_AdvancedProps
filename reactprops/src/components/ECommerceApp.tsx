import React, { useState, useCallback, useMemo, useReducer, useEffect } from 'react';
import type { Product, CartItem, Notification, User } from '../types';

/**
 * COMPREHENSIVE E-COMMERCE EXAMPLE
 * This example combines all React concepts:
 * 1. Props edge cases (optional, callbacks, children, etc.)
 * 2. Multiple hooks (useState, useEffect, useReducer, useMemo, useCallback, custom hooks)
 * 3. Controlled components (forms, inputs)
 * 4. Conditional rendering (loading, error, empty states, role-based)
 * 5. Component composition (compound components, render props, etc.)
 */

// Custom Hook: useNotifications
const useNotifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = useCallback((message: string, type: Notification['type']) => {
    const notification: Notification = {
      id: Date.now().toString(),
      message,
      type,
      timestamp: Date.now()
    };
    setNotifications(prev => [...prev, notification]);

    // Auto-remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, 5000);
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  return { notifications, addNotification, removeNotification };
};

// Cart Reducer
type CartAction =
  | { type: 'ADD_ITEM'; payload: Product }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { id: string; quantity: number } }
  | { type: 'CLEAR_CART' };

const cartReducer = (state: CartItem[], action: CartAction): CartItem[] => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.find(item => item.product.id === action.payload.id);
      if (existingItem) {
        return state.map(item =>
          item.product.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...state, { product: action.payload, quantity: 1 }];
    }

    case 'REMOVE_ITEM':
      return state.filter(item => item.product.id !== action.payload);

    case 'UPDATE_QUANTITY':
      return state.map(item =>
        item.product.id === action.payload.id
          ? { ...item, quantity: action.payload.quantity }
          : item
      ).filter(item => item.quantity > 0);

    case 'CLEAR_CART':
      return [];

    default:
      return state;
  }
};

// Component: Product Card
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  isInCart?: boolean;
  userRole?: User['role'];
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onAddToCart, 
  isInCart = false,
  userRole = 'guest'
}) => {
  const [showDetails, setShowDetails] = useState(false);

  // Edge Case: Different rendering based on user role
  const canPurchase = product.inStock && userRole !== 'guest';

  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '15px',
      margin: '10px',
      background: product.inStock ? 'white' : '#f5f5f5'
    }}>
      <h4 style={{ margin: '0 0 10px 0' }}>{product.name}</h4>
      
      <div style={{ 
        fontSize: '20px', 
        fontWeight: 'bold', 
        color: '#007bff',
        marginBottom: '10px' 
      }}>
        ${product.price.toFixed(2)}
      </div>

      {/* Conditional Rendering: Stock Status */}
      {product.inStock ? (
        <span style={{ color: 'green', fontSize: '12px' }}>✓ In Stock</span>
      ) : (
        <span style={{ color: 'red', fontSize: '12px' }}>✗ Out of Stock</span>
      )}

      {/* Edge Case: Optional description */}
      {product.description && (
        <button 
          onClick={() => setShowDetails(!showDetails)}
          style={{ marginTop: '10px', fontSize: '12px', padding: '5px 10px' }}
        >
          {showDetails ? 'Hide' : 'Show'} Details
        </button>
      )}

      {/* Conditional Rendering: Details */}
      {showDetails && product.description && (
        <p style={{ fontSize: '12px', marginTop: '10px', color: '#666' }}>
          {product.description}
        </p>
      )}

      {/* Conditional Rendering: Based on user role and stock */}
      <div style={{ marginTop: '10px' }}>
        {userRole === 'guest' ? (
          <p style={{ fontSize: '12px', color: '#999' }}>Please log in to purchase</p>
        ) : canPurchase ? (
          <button
            onClick={() => onAddToCart(product)}
            style={{
              padding: '8px 16px',
              background: isInCart ? '#28a745' : '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {isInCart ? '✓ In Cart' : 'Add to Cart'}
          </button>
        ) : (
          <button disabled style={{ padding: '8px 16px', background: '#ccc' }}>
            Not Available
          </button>
        )}
      </div>
    </div>
  );
};

// Component: Cart Item
interface CartItemComponentProps {
  item: CartItem;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

const CartItemComponent: React.FC<CartItemComponentProps> = ({ 
  item, 
  onUpdateQuantity, 
  onRemove 
}) => {
  // Edge Case: Controlled input for quantity
  const [localQuantity, setLocalQuantity] = useState(item.quantity.toString());

  // Sync local quantity with prop changes
  if (localQuantity !== item.quantity.toString()) {
    setLocalQuantity(item.quantity.toString());
  }

  const handleQuantityChange = (value: string) => {
    setLocalQuantity(value);
    const num = parseInt(value);
    if (!isNaN(num) && num > 0) {
      onUpdateQuantity(item.product.id, num);
    }
  };

  const subtotal = item.product.price * item.quantity;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      padding: '10px',
      borderBottom: '1px solid #eee'
    }}>
      <div style={{ flex: 1 }}>
        <h5 style={{ margin: '0 0 5px 0' }}>{item.product.name}</h5>
        <p style={{ margin: 0, color: '#666', fontSize: '14px' }}>
          ${item.product.price.toFixed(2)} each
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}>-</button>
        <input
          type="number"
          value={localQuantity}
          onChange={(e) => handleQuantityChange(e.target.value)}
          min="1"
          style={{ width: '50px', textAlign: 'center', padding: '5px' }}
        />
        <button onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}>+</button>
      </div>

      <div style={{ width: '80px', textAlign: 'right', fontWeight: 'bold' }}>
        ${subtotal.toFixed(2)}
      </div>

      <button
        onClick={() => onRemove(item.product.id)}
        style={{ padding: '5px 10px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}
      >
        Remove
      </button>
    </div>
  );
};

// Component: Notification
interface NotificationComponentProps {
  notification: Notification;
  onClose: (id: string) => void;
}

const NotificationComponent: React.FC<NotificationComponentProps> = ({ notification, onClose }) => {
  const colors = {
    success: '#d4edda',
    error: '#f8d7da',
    warning: '#fff3cd',
    info: '#d1ecf1'
  };

  return (
    <div style={{
      background: colors[notification.type],
      padding: '10px 15px',
      marginBottom: '10px',
      borderRadius: '4px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <span>{notification.message}</span>
      <button 
        onClick={() => onClose(notification.id)}
        style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '18px' }}
      >
        ×
      </button>
    </div>
  );
};

// Main Component: E-Commerce App
export const ECommerceApp: React.FC = () => {
  // State: User
  const [user, setUser] = useState<User | null>(null);
  
  // State: Products (with loading and error)
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(false);
  const [productsError, setProductsError] = useState<string | null>(null);

  // State: Cart (using reducer)
  const [cart, dispatch] = useReducer(cartReducer, []);

  // State: Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showInStockOnly, setShowInStockOnly] = useState(false);

  // Custom Hook: Notifications
  const { notifications, addNotification, removeNotification } = useNotifications();

  // Effect: Load products on mount
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setIsLoadingProducts(true);
    setProductsError(null);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock products
      const mockProducts: Product[] = [
        {
          id: '1',
          name: 'Laptop Pro',
          price: 1299.99,
          description: 'High-performance laptop for professionals',
          inStock: true,
          category: 'Electronics'
        },
        {
          id: '2',
          name: 'Wireless Mouse',
          price: 29.99,
          description: 'Ergonomic wireless mouse',
          inStock: true,
          category: 'Accessories'
        },
        {
          id: '3',
          name: 'USB-C Hub',
          price: 49.99,
          description: '7-in-1 USB-C hub',
          inStock: false,
          category: 'Accessories'
        },
        {
          id: '4',
          name: 'Mechanical Keyboard',
          price: 149.99,
          description: 'RGB mechanical gaming keyboard',
          inStock: true,
          category: 'Accessories'
        },
        {
          id: '5',
          name: '4K Monitor',
          price: 399.99,
          description: '27-inch 4K display',
          inStock: true,
          category: 'Electronics'
        }
      ];

      setProducts(mockProducts);
      addNotification('Products loaded successfully', 'success');
    } catch (err) {
      console.error('Load error:', err);
      setProductsError('Failed to load products');
      addNotification('Failed to load products', 'error');
    } finally {
      setIsLoadingProducts(false);
    }
  };

  // Memoized: Filtered products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
      const matchesStock = !showInStockOnly || product.inStock;
      return matchesSearch && matchesCategory && matchesStock;
    });
  }, [products, searchTerm, categoryFilter, showInStockOnly]);

  // Memoized: Categories
  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category));
    return ['all', ...Array.from(cats)];
  }, [products]);

  // Memoized: Cart total
  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }, [cart]);

  // Callback: Add to cart
  const handleAddToCart = useCallback((product: Product) => {
    dispatch({ type: 'ADD_ITEM', payload: product });
    addNotification(`${product.name} added to cart`, 'success');
  }, [addNotification]);

  // Callback: Update quantity
  const handleUpdateQuantity = useCallback((id: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  }, []);

  // Callback: Remove from cart
  const handleRemoveFromCart = useCallback((id: string) => {
    const item = cart.find(item => item.product.id === id);
    if (item) {
      dispatch({ type: 'REMOVE_ITEM', payload: id });
      addNotification(`${item.product.name} removed from cart`, 'info');
    }
  }, [cart, addNotification]);

  // Callback: Checkout
  const handleCheckout = useCallback(() => {
    if (cart.length === 0) {
      addNotification('Cart is empty', 'warning');
      return;
    }

    if (!user) {
      addNotification('Please log in to checkout', 'warning');
      return;
    }

    addNotification(`Order placed! Total: $${cartTotal.toFixed(2)}`, 'success');
    dispatch({ type: 'CLEAR_CART' });
  }, [cart, user, cartTotal, addNotification]);

  // Callback: Login/Logout
  const handleLogin = useCallback((role: User['role']) => {
    setUser({
      id: Date.now().toString(),
      name: `${role.charAt(0).toUpperCase() + role.slice(1)} User`,
      email: `${role}@example.com`,
      role
    });
    addNotification(`Logged in as ${role}`, 'success');
  }, [addNotification]);

  const handleLogout = useCallback(() => {
    setUser(null);
    addNotification('Logged out successfully', 'info');
  }, [addNotification]);

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1>React E-Commerce Demo</h1>

      {/* Notifications */}
      <div style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 1000, width: '300px' }}>
        {notifications.map(notification => (
          <NotificationComponent
            key={notification.id}
            notification={notification}
            onClose={removeNotification}
          />
        ))}
      </div>

      {/* User Section */}
      <div style={{ 
        background: '#f8f9fa', 
        padding: '15px', 
        borderRadius: '8px', 
        marginBottom: '20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        {user ? (
          <>
            <div>
              <strong>{user.name}</strong> ({user.role})
              <br />
              <span style={{ fontSize: '12px', color: '#666' }}>{user.email}</span>
            </div>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <span>Not logged in</span>
            <button onClick={() => handleLogin('user')}>Login as User</button>
            <button onClick={() => handleLogin('admin')}>Login as Admin</button>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: '20px' }}>
        {/* Products Section */}
        <div style={{ flex: 2 }}>
          <h2>Products</h2>

          {/* Filters - Controlled Components */}
          <div style={{ 
            background: '#f8f9fa', 
            padding: '15px', 
            borderRadius: '8px', 
            marginBottom: '20px' 
          }}>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ flex: 1, padding: '8px' }}
              />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                style={{ padding: '8px' }}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </option>
                ))}
              </select>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <input
                type="checkbox"
                checked={showInStockOnly}
                onChange={(e) => setShowInStockOnly(e.target.checked)}
              />
              Show in-stock only
            </label>
          </div>

          {/* Conditional Rendering: Loading/Error/Products */}
          {isLoadingProducts ? (
            <div style={{ textAlign: 'center', padding: '40px', background: '#f8f9fa' }}>
              Loading products...
            </div>
          ) : productsError ? (
            <div style={{ 
              textAlign: 'center', 
              padding: '40px', 
              background: '#f8d7da', 
              color: '#721c24' 
            }}>
              {productsError}
              <br />
              <button onClick={loadProducts} style={{ marginTop: '10px' }}>Retry</button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', background: '#f8f9fa' }}>
              No products found
            </div>
          ) : (
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              gap: '15px'
            }}>
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  isInCart={cart.some(item => item.product.id === product.id)}
                  userRole={user?.role}
                />
              ))}
            </div>
          )}
        </div>

        {/* Cart Section */}
        <div style={{ flex: 1, minWidth: '300px' }}>
          <div style={{ position: 'sticky', top: '20px' }}>
            <h2>Shopping Cart</h2>
            
            <div style={{ 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              padding: '15px',
              background: 'white'
            }}>
              {cart.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#999' }}>Cart is empty</p>
              ) : (
                <>
                  {cart.map(item => (
                    <CartItemComponent
                      key={item.product.id}
                      item={item}
                      onUpdateQuantity={handleUpdateQuantity}
                      onRemove={handleRemoveFromCart}
                    />
                  ))}

                  <div style={{ 
                    marginTop: '15px', 
                    paddingTop: '15px', 
                    borderTop: '2px solid #333' 
                  }}>
                    <div style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      fontSize: '18px', 
                      fontWeight: 'bold',
                      marginBottom: '15px'
                    }}>
                      <span>Total:</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>

                    <button
                      onClick={handleCheckout}
                      disabled={!user}
                      style={{
                        width: '100%',
                        padding: '12px',
                        background: user ? '#28a745' : '#ccc',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        cursor: user ? 'pointer' : 'not-allowed'
                      }}
                    >
                      {user ? 'Checkout' : 'Login to Checkout'}
                    </button>

                    <button
                      onClick={() => dispatch({ type: 'CLEAR_CART' })}
                      style={{
                        width: '100%',
                        padding: '8px',
                        background: 'white',
                        color: '#dc3545',
                        border: '1px solid #dc3545',
                        borderRadius: '4px',
                        marginTop: '10px',
                        cursor: 'pointer'
                      }}
                    >
                      Clear Cart
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Debug Info (Admin only) */}
      {user?.role === 'admin' && (
        <div style={{ 
          marginTop: '40px', 
          padding: '15px', 
          background: '#fff3cd', 
          borderRadius: '8px',
          fontSize: '12px'
        }}>
          <h3>Admin Debug Info</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <strong>Cart State:</strong>
              <pre>{JSON.stringify(cart, null, 2)}</pre>
            </div>
            <div>
              <strong>Filters:</strong>
              <pre>{JSON.stringify({ searchTerm, categoryFilter, showInStockOnly }, null, 2)}</pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
