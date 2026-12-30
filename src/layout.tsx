import { Outlet } from "react-router";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { Toast as BaseToast } from "@base-ui/react";
import Toast from "./components/toast";

export const toast = BaseToast.createToastManager();

export function Component() {
  return (
    <BaseToast.Provider toastManager={toast}>
      <Header />
      <Outlet />
      <Footer />
      <Toast />
    </BaseToast.Provider>
  );
}
