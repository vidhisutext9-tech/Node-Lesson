import { createContext, useEffect, useMemo, useState } from "react";
import { adminApi, cartApi, orderApi, productApi, wishlistApi } from "../services/api";
import { storage } from "../utils/storage";
import { getDiscountedPrice } from "../utils/format";

export const ShopContext = createContext(null);

const CART_KEY = "ecom_cart";
const WISHLIST_KEY = "ecom_wishlist";

const uniqueById = (items) => Array.from(new Map(items.map((item) => [item._id, item])).values());

export const ShopProvider = ({ children, token, user, showToast }) => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => storage.get(CART_KEY, []));
  const [wishlist, setWishlist] = useState(() => storage.get(WISHLIST_KEY, []));
  const [orders, setOrders] = useState([]);
  const [adminUsers, setAdminUsers] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    storage.set(CART_KEY, cart);
  }, [cart]);

  useEffect(() => {
    storage.set(WISHLIST_KEY, wishlist);
  }, [wishlist]);

  const fetchProducts = async () => {
    if (!token) {
      setProducts([]);
      return [];
    }
    setLoadingProducts(true);
    try {
      const response = await productApi.all();
      const nextProducts = response.data.products || [];
      setProducts(nextProducts);
      return nextProducts;
    } catch (error) {
      showToast(error.message, "error");
      return [];
    } finally {
      setLoadingProducts(false);
    }
  };

  const fetchOrders = async () => {
    if (!token) {
      setOrders([]);
      return [];
    }
    try {
      const response = user?.role === "admin" 
        ? await orderApi.adminAll() 
        : await orderApi.all();
        
      const payload = response.data.order;
      const normalized = Array.isArray(payload) ? payload : payload ? [payload] : [];
      setOrders(normalized);
      return normalized;
    } catch (error) {
      if (!error.message.toLowerCase().includes("not found")) {
        showToast(error.message, "error");
      }
      setOrders([]);
      return [];
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    setBusy(true);
    try {
      await orderApi.updateStatus({ orderId, status });
      showToast(`Order marked as ${status}`, "success");
      await fetchOrders();
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setBusy(false);
    }
  };

  const fetchCart = async (productList = products) => {
    if (!token) {
      setCart(storage.get(CART_KEY, []));
      return;
    }

    try {
      const response = await cartApi.all();
      const serverItems = response.data.cart?.items || [];
      const hydrated = serverItems
        .map((entry) => {
          const product = productList.find((item) => item._id === String(entry.productId));
          return product
            ? { product, quantity: entry.quantity || 1 }
            : null;
        })
        .filter(Boolean);

      if (hydrated.length) {
        setCart(hydrated);
      }
    } catch (error) {
      if (!error.message.toLowerCase().includes("not found")) {
        showToast(error.message, "error");
      }
    }
  };

  const deleteUser = async (userId) => {
    setBusy(true);
    try {
      await adminApi.removeUser(userId);
      showToast("User deleted successfully", "success");
      await fetchAdminUsers();
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setBusy(false);
    }
  };

  const updateUserRole = async (userId, role) => {
    setBusy(true);
    try {
      await adminApi.updateRole(userId, role);
      showToast(`User role updated to ${role}`, "success");
      await fetchAdminUsers();
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setBusy(false);
    }
  };

  const fetchAdminUsers = async () => {
    if (!token || user?.role !== "admin") {
      setAdminUsers([]);
      return [];
    }
    try {
      const response = await adminApi.users();
      const nextUsers = response.data.users || [];
      setAdminUsers(nextUsers);
      return nextUsers;
    } catch (error) {
      showToast(error.message, "error");
      return [];
    }
  };

  useEffect(() => {
    if (!token) {
      setProducts([]);
      setOrders([]);
      setAdminUsers([]);
      return;
    }

    fetchProducts().then((items) => fetchCart(items));
    fetchOrders();
    fetchAdminUsers();
  }, [token, user?.role]);

  const addToCart = async (product, quantity = 1) => {
    if (!token) {
      showToast("Please login to add products to cart", "error");
      return;
    }

    const exists = cart.some((item) => item.product._id === product._id);
    if (exists) {
      setCart((current) =>
        current.map((item) =>
          item.product._id === product._id
            ? { ...item, quantity: Math.min(item.quantity + quantity, Number(product.stock) || 10) }
            : item,
        ),
      );
      showToast("Cart quantity updated", "success");
      return;
    }

    try {
      await cartApi.add({ item: { productId: product._id, quantity } });
      setCart((current) => [...current, { product, quantity }]);
      showToast("Added to cart", "success");
    } catch (error) {
      if (error.message.toLowerCase().includes("already")) {
        setCart((current) => [...current, { product, quantity }]);
      }
      showToast(error.message, error.message.toLowerCase().includes("already") ? "info" : "error");
    }
  };

  const updateCartQuantity = (productId, quantity) => {
    setCart((current) =>
      current.map((item) =>
        item.product._id === productId ? { ...item, quantity: Math.max(1, quantity) } : item,
      ),
    );
  };

  const removeFromCart = async (productId) => {
    try {
      if (token) {
        await cartApi.remove(productId);
      }
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setCart((current) => current.filter((item) => item.product._id !== productId));
      showToast("Removed from cart", "success");
    }
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = async (product) => {
    const exists = wishlist.some((item) => item._id === product._id);
    if (exists) {
      setWishlist((current) => current.filter((item) => item._id !== product._id));
      showToast("Removed from wishlist", "success");
      return;
    }

    setWishlist((current) => uniqueById([...current, product]));
    if (token) {
      try {
        await wishlistApi.add({ item: { productId: product._id } });
      } catch (error) {
        showToast(error.message, "error");
      }
    }
    showToast("Saved to wishlist", "success");
  };

  const placeOrder = async (payload) => {
    if (!token) {
      showToast("Login required for checkout", "error");
      return null;
    }

    setBusy(true);
    try {
      const items = cart.map((item) => ({
        productId: item.product._id,
        quantity: item.quantity,
      }));
      const response = await orderApi.create({ ...payload, items });
      const order = response.data.order;
      setOrders((current) => [order, ...current]);
      clearCart();
      showToast("Order placed successfully", "success");
      return order;
    } catch (error) {
      showToast(error.message || "Failed to place order", "error");
      return null;
    } finally {
      setBusy(false);
    }
  };

  const saveProduct = async (payload, productId) => {
    setBusy(true);
    try {
      if (productId) {
        await productApi.update(productId, payload);
        showToast("Product updated", "success");
      } else {
        await productApi.create(payload);
        showToast("Product added", "success");
      }
      await fetchProducts();
    } finally {
      setBusy(false);
    }
  };

  const deleteProduct = async (productId) => {
    setBusy(true);
    try {
      await productApi.remove(productId);
      setProducts((current) => current.filter((item) => item._id !== productId));
      showToast("Product deleted", "success");
    } finally {
      setBusy(false);
    }
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + getDiscountedPrice(item.product) * item.quantity,
    0,
  );

  const value = useMemo(
    () => ({
      products,
      cart,
      wishlist,
      orders,
      adminUsers,
      loadingProducts,
      busy,
      fetchProducts,
      fetchOrders,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      toggleWishlist,
      placeOrder,
      updateOrderStatus,
      saveProduct,
      deleteProduct,
      deleteUser,
      updateUserRole,
      cartTotal,
      cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
      wishlistCount: wishlist.length,
      wishlistIds: wishlist.map((item) => item._id),
    }),
    [products, cart, wishlist, orders, adminUsers, loadingProducts, busy, cartTotal],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};
