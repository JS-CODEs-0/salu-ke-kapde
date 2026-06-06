import { create } from 'zustand';
import { Product, PRODUCTS } from './mockData';

export interface CartItem {
  product: Product;
  selectedSize: string;
  selectedColor: { name: string; hex: string };
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  subtotal: number;
  shipping: number;
  discount: number;
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
    pincode: string;
    city: string;
    state: string;
  };
  status: 'processing' | 'shipped' | 'delivered';
  paymentMethod: 'razorpay' | 'upi' | 'cod';
  createdAt: string;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: 'admin' | 'customer';
  addresses: any[];
}

interface StoreState {
  // Products
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: string) => void;

  // Cart
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, size: string, colorHex: string) => void;
  updateQuantity: (productId: string, size: string, colorHex: string, qty: number) => void;
  clearCart: () => void;
  cartShake: boolean;
  triggerCartShake: () => void;

  // Coupon
  appliedCoupon: { code: string; discountPercent: number; freeShipping: boolean } | null;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;

  // Wishlist
  wishlist: string[]; // product IDs
  toggleWishlist: (productId: string) => void;

  // Orders
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: 'processing' | 'shipped' | 'delivered') => void;

  // Auth (Mock & Client Session)
  currentUser: UserProfile | null;
  setCurrentUser: (user: UserProfile | null) => void;
  isHydrated: boolean;
  setHydrated: () => void;
}

// Hardcoded discount codes
const VALID_COUPONS = [
  { code: 'DELHI50', discountPercent: 50, freeShipping: false },
  { code: 'SALU10', discountPercent: 10, freeShipping: false },
  { code: 'FREESHIP', discountPercent: 0, freeShipping: true },
  { code: 'STREETWEAR20', discountPercent: 20, freeShipping: false }
];

export const useStore = create<StoreState>((set, get) => {
  // Initialize state
  return {
    products: PRODUCTS,
    cart: [],
    appliedCoupon: null,
    wishlist: [],
    orders: [],
    currentUser: null,
    cartShake: false,
    isHydrated: false,

    setHydrated: () => set({ isHydrated: true }),

    addProduct: (product) => set((state) => {
      const updated = [product, ...state.products];
      if (typeof window !== 'undefined') {
        localStorage.setItem('skk_products', JSON.stringify(updated));
      }
      return { products: updated };
    }),

    updateProduct: (product) => set((state) => {
      const updated = state.products.map(p => p.id === product.id ? product : p);
      if (typeof window !== 'undefined') {
        localStorage.setItem('skk_products', JSON.stringify(updated));
      }
      return { products: updated };
    }),

    deleteProduct: (id) => set((state) => {
      const updated = state.products.filter(p => p.id !== id);
      if (typeof window !== 'undefined') {
        localStorage.setItem('skk_products', JSON.stringify(updated));
      }
      return { products: updated };
    }),

    addToCart: (item) => {
      set((state) => {
        const existingIndex = state.cart.findIndex(
          i => i.product.id === item.product.id && 
               i.selectedSize === item.selectedSize && 
               i.selectedColor.hex === item.selectedColor.hex
        );

        let newCart = [...state.cart];
        if (existingIndex > -1) {
          newCart[existingIndex].quantity += item.quantity;
        } else {
          newCart.push(item);
        }

        if (typeof window !== 'undefined') {
          localStorage.setItem('skk_cart', JSON.stringify(newCart));
        }

        return { cart: newCart };
      });
      get().triggerCartShake();
    },

    removeFromCart: (productId, size, colorHex) => set((state) => {
      const newCart = state.cart.filter(
        i => !(i.product.id === productId && i.selectedSize === size && i.selectedColor.hex === colorHex)
      );
      if (typeof window !== 'undefined') {
        localStorage.setItem('skk_cart', JSON.stringify(newCart));
      }
      return { cart: newCart };
    }),

    updateQuantity: (productId, size, colorHex, qty) => set((state) => {
      const newCart = state.cart.map(i => {
        if (i.product.id === productId && i.selectedSize === size && i.selectedColor.hex === colorHex) {
          return { ...i, quantity: Math.max(1, qty) };
        }
        return i;
      });
      if (typeof window !== 'undefined') {
        localStorage.setItem('skk_cart', JSON.stringify(newCart));
      }
      return { cart: newCart };
    }),

    clearCart: () => set(() => {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('skk_cart');
      }
      return { cart: [], appliedCoupon: null };
    }),

    triggerCartShake: () => {
      set({ cartShake: true });
      setTimeout(() => {
        set({ cartShake: false });
      }, 300);
    },

    applyCoupon: (code) => {
      const coupon = VALID_COUPONS.find(c => c.code.toUpperCase() === code.toUpperCase());
      if (coupon) {
        set({ appliedCoupon: coupon });
        return { success: true, message: `Coupon applied: ${coupon.discountPercent}% off!` };
      }
      return { success: false, message: 'Invalid coupon code' };
    },

    removeCoupon: () => set({ appliedCoupon: null }),

    toggleWishlist: (productId) => set((state) => {
      const newWishlist = state.wishlist.includes(productId)
        ? state.wishlist.filter(id => id !== productId)
        : [...state.wishlist, productId];
      
      if (typeof window !== 'undefined') {
        localStorage.setItem('skk_wishlist', JSON.stringify(newWishlist));
      }
      return { wishlist: newWishlist };
    }),

    addOrder: (order) => set((state) => {
      const updated = [order, ...state.orders];
      if (typeof window !== 'undefined') {
        localStorage.setItem('skk_orders', JSON.stringify(updated));
      }
      return { orders: updated };
    }),

    updateOrderStatus: (id, status) => set((state) => {
      const updated = state.orders.map(o => o.id === id ? { ...o, status } : o);
      if (typeof window !== 'undefined') {
        localStorage.setItem('skk_orders', JSON.stringify(updated));
      }
      return { orders: updated };
    }),

    setCurrentUser: (user) => set((state) => {
      if (typeof window !== 'undefined') {
        if (user) localStorage.setItem('skk_user', JSON.stringify(user));
        else localStorage.removeItem('skk_user');
      }
      return { currentUser: user };
    })
  };
});

// Hydrate store on the client side safely
export const hydrateStore = () => {
  if (typeof window === 'undefined') return;
  
  const store = useStore.getState();
  
  try {
    const savedCart = localStorage.getItem('skk_cart');
    const savedWishlist = localStorage.getItem('skk_wishlist');
    const savedOrders = localStorage.getItem('skk_orders');
    const savedProducts = localStorage.getItem('skk_products');
    const savedUser = localStorage.getItem('skk_user');

    const updates: Partial<StoreState> = {};

    if (savedCart) updates.cart = JSON.parse(savedCart);
    if (savedWishlist) updates.wishlist = JSON.parse(savedWishlist);
    if (savedOrders) updates.orders = JSON.parse(savedOrders);
    if (savedProducts) updates.products = JSON.parse(savedProducts);
    if (savedUser) {
      updates.currentUser = JSON.parse(savedUser);
    } else {
      // Setup default mock user (Delhi Customer)
      updates.currentUser = {
        uid: "mock-user-123",
        name: "Salu Buyer",
        email: "salu@example.com",
        role: "admin", // Admin role by default to let user easily view and test the Admin dashboard
        addresses: [
          {
            name: "Salu Buyer",
            phone: "9876543210",
            address: "42, Chandni Chowk, Near Metro Station Gate 3",
            pincode: "110006",
            city: "Delhi",
            state: "Delhi"
          }
        ]
      };
    }

    useStore.setState(updates);
  } catch (e) {
    console.error("Failed to hydrate Zustand store from local storage", e);
  } finally {
    store.setHydrated();
  }
};
