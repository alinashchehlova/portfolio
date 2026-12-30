import { Toast as BaseToast } from "@base-ui/react";
import { IoMdClose } from "react-icons/io";

const Toast = () => {
  const { toasts } = BaseToast.useToastManager();

  return (
    <BaseToast.Portal>
      <BaseToast.Viewport className="fixed top-5 right-5 bottom-auto left-0 z-1 w-[calc(100vw-2rem)] ml-auto max-w-90">
        {toasts.map((toast) => (
          <BaseToast.Root
            toast={toast}
            swipeDirection="right"
            className="bg-white"
          >
            <BaseToast.Content className="flex items-center gap-4 p-3 overflow-hidden transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-behind:opacity-0 data-expanded:opacity-100">
              <BaseToast.Title />
              <BaseToast.Description />
              <BaseToast.Close>
                <IoMdClose size={20} />
              </BaseToast.Close>
            </BaseToast.Content>
          </BaseToast.Root>
        ))}
      </BaseToast.Viewport>
    </BaseToast.Portal>
  );
};

export default Toast;
