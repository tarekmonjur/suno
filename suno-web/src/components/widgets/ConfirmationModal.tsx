import React from 'react';
import { Loading } from '@/components/common';

interface IConfirmationModal {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  itemName?: string;
  title?: string;
  description?: string;
  confirmBtnText?: string;
  cancelBtnText?: string;
  isLoading?: boolean;
  classNameConfirmBtn?: string;
  classNameCancelBtn?: () => void;
  classNameModal?: () => void;
  classNameModalTitle?: () => void;
  classNameModalBody?: () => void;
}

const ConfirmationModal: React.FC<IConfirmationModal> = ({
  isOpen,
  onClose,
  onConfirm,
  itemName,
  isLoading,
  confirmBtnText,
  cancelBtnText,
  title,
  description,
  classNameConfirmBtn,
  classNameCancelBtn,
  classNameModal,
  classNameModalTitle,
  classNameModalBody,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div
        className={`w-full max-w-md rounded-lg bg-white p-6 shadow-lg ${classNameModal ?? ''}`}
      >
        <h2
          className={`text-lg font-semibold text-gray-900 ${classNameModalTitle ?? ''}`}
        >
          {title ?? 'Confirmation'}
        </h2>
        <p className={`mt-4 text-gray-700 ${classNameModalBody ?? ''}`}>
          {description ?? 'Are you sure you want move to trash'}{' '}
          {itemName ? <span className="font-bold">{itemName}?</span> : null}
        </p>
        <div className="mt-6 flex justify-end space-x-4">
          <button
            onClick={onClose}
            className={`rounded-md bg-yellow-500 px-4 py-2 text-white hover:bg-yellow-600 ${classNameCancelBtn ?? ''}`}
          >
            {cancelBtnText ?? 'Cancel'}
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className={`rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600 ${classNameConfirmBtn ?? ''}`}
          >
            {!isLoading ? (
              (confirmBtnText ?? 'Go')
            ) : (
              <>
                <Loading type="btn" /> {confirmBtnText ?? 'Go'}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;
