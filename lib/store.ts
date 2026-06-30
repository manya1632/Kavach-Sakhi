import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
  seller: string;
}

export interface User {
  name: string;
  phone: string;
  email?: string;
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}

interface UserStore {
  isLoggedIn: boolean;
  user: User | null;
  isSeller: boolean;
  login: (user: User, isSeller?: boolean) => void;
  logout: () => void;
}

interface AIStore {
  chatOpen: boolean;
  setChatOpen: (open: boolean) => void;
  chatMessages: { role: "user" | "ai"; text: string; timestamp: Date }[];
  addMessage: (role: "user" | "ai", text: string) => void;
  clearMessages: () => void;
  digiPinDetected: boolean;
  setDigiPinDetected: (v: boolean) => void;
  detectedLocation: string;
  setDetectedLocation: (v: string) => void;
  detectedPin: string;
  setDetectedPin: (v: string) => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const existing = get().items.find(
          (i) => i.productId === item.productId && i.size === item.size
        );
        if (existing) {
          set((state) => ({
            items: state.items.map((i) =>
              i.productId === item.productId && i.size === item.size
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            ),
          }));
        } else {
          set((state) => ({ items: [...state.items, item] }));
        }
      },
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        })),
      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.id === id ? { ...i, quantity } : i
          ),
        })),
      clearCart: () => set({ items: [] }),
      get total() {
        return get().items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        );
      },
      get itemCount() {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    { name: "kavach-cart" }
  )
);

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      user: null,
      isSeller: false,
      login: (user, isSeller = false) =>
        set({ isLoggedIn: true, user, isSeller }),
      logout: () => set({ isLoggedIn: false, user: null, isSeller: false }),
    }),
    { name: "kavach-user" }
  )
);

export const useAIStore = create<AIStore>()((set) => ({
  chatOpen: false,
  setChatOpen: (open) => set({ chatOpen: open }),
  chatMessages: [],
  addMessage: (role, text) =>
    set((state) => ({
      chatMessages: [
        ...state.chatMessages,
        { role, text, timestamp: new Date() },
      ],
    })),
  clearMessages: () => set({ chatMessages: [] }),
  digiPinDetected: false,
  setDigiPinDetected: (v) => set({ digiPinDetected: v }),
  detectedLocation: "",
  setDetectedLocation: (v) => set({ detectedLocation: v }),
  detectedPin: "",
  setDetectedPin: (v) => set({ detectedPin: v }),
}));
