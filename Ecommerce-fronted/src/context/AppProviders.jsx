import { useContext } from "react";
import { ToastContext, ToastProvider } from "../components/Toast";
import { AuthContext, AuthProvider } from "./AuthContext";
import { ShopProvider } from "./ShopContext";

const ShopBridge = ({ children }) => {
  const { showToast } = useContext(ToastContext);
  const { token, user } = useContext(AuthContext);

  return (
    <ShopProvider token={token} user={user} showToast={showToast}>
      {children}
    </ShopProvider>
  );
};

const AuthBridge = ({ children }) => {
  const { showToast } = useContext(ToastContext);

  return (
    <AuthProvider showToast={showToast}>
      <ShopBridge>{children}</ShopBridge>
    </AuthProvider>
  );
};

export const AppProviders = ({ children }) => (
  <ToastProvider>
    <AuthBridge>{children}</AuthBridge>
  </ToastProvider>
);
