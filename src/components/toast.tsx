import { Toast as BaseToast } from "@base-ui/react";
import { MdOutlineReportGmailerrorred } from "react-icons/md";
import { IoWarningOutline } from "react-icons/io5";
import { FaRegCircleCheck } from "react-icons/fa6";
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
            className="group data-[type=error]:bg-red-50 data-[type=error]:text-red-500 data-[type=success]:bg-green-50 data-[type=success]:text-green-500 data-[type=warning]:bg-orange-50 data-[type=warning]:text-orange-500"
          >
            <BaseToast.Content className="flex items-stretch gap-2 p-3 overflow-hidden transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-behind:opacity-0 data-expanded:opacity-100">
              <span className="shrink-0">
                <MdOutlineReportGmailerrorred
                  size={40}
                  className="hidden group-data-[type=error]:block"
                />
                <IoWarningOutline
                  size={40}
                  className="hidden group-data-[type=warning]:block"
                />
                <FaRegCircleCheck
                  size={30}
                  className="hidden group-data-[type=success]:block"
                />
              </span>
              <div className="flex flex-col flex-1">
                <BaseToast.Title className="font-semibold" />
                <BaseToast.Description className="text-sm font-light" />
              </div>
              <div className="flex items-center">
                <BaseToast.Close className="flex items-center justify-center shrink-0 p-1 rounded-full size-7 bg-red-500/10">
                  <IoMdClose size={12} />
                </BaseToast.Close>
              </div>
            </BaseToast.Content>
          </BaseToast.Root>
        ))}
      </BaseToast.Viewport>
    </BaseToast.Portal>
  );
};

export default Toast;
