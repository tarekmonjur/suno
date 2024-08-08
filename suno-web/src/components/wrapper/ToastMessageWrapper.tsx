import { toast } from 'react-toastify';

interface IToastMessage {
  type?: string;
  title?: string;
  message?: string;
  options?: any;
  className?: any;
}

export const ToastMessageWrapper = ({
  type,
  title,
  message,
  className,
}: IToastMessage) => {
  const titleClass = 'text-gray-700 text-md';
  let messageTextClass = 'text-sm';

  switch (type) {
    case 'success':
      messageTextClass = messageTextClass + ' text-green-500';
      break;
    case 'error':
      messageTextClass = messageTextClass + ' text-red-500';
      break;
    case 'warning':
      messageTextClass = messageTextClass + ' text-yellow-500';
      break;
    default:
      messageTextClass = messageTextClass + ' text-gray-800';
  }

  return (
    <div className={className}>
      {title && <h5 className={` ${titleClass}`}>{title}</h5>}
      {message && <p className={messageTextClass}>{message}</p>}
    </div>
  );
};

export const ToastSuccessMessage = ({
  title,
  message,
  options,
}: IToastMessage) => {
  toast.success(
    <ToastMessageWrapper type="success" title={title} message={message} />,
    options,
  );
};

export const ToastErrorMessage = ({
  title,
  message,
  options,
}: IToastMessage) => {
  toast.error(
    <ToastMessageWrapper type="error" title={title} message={message} />,
    options,
  );
};

export const ToastWarningMessage = ({
  title,
  message,
  options,
}: IToastMessage) => {
  toast.warning(
    <ToastMessageWrapper type="warning" title={title} message={message} />,
    options,
  );
};

export const ToastMessage = ({
  type,
  title,
  message,
  options,
}: IToastMessage) => {
  switch (type) {
    case 'success':
      ToastSuccessMessage({ title, message, options });
      break;
    case 'error':
      ToastErrorMessage({ title, message, options });
      break;
    case 'warning':
      ToastWarningMessage({ title, message, options });
      break;
    default:
      toast(<ToastMessageWrapper title={title} message={message} />, {
        type,
        position: 'top-center',
        ...options,
      });
  }
};
