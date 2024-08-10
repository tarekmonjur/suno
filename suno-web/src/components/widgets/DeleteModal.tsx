import React from 'react';

interface IDeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  itemName: string;
  isLoading?: boolean;
}

const DeleteConfirmationModal: React.FC<IDeleteConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  itemName,
  isLoading,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
        <h2 className="text-lg font-semibold text-gray-900">
          Trash Confirmation
        </h2>
        <p className="mt-4 text-gray-700">
          Are you sure you want move to trash{' '}
          <span className="font-bold">{itemName}</span>?
        </p>
        <div className="mt-6 flex justify-end space-x-4">
          <button
            onClick={onClose}
            className="rounded-md bg-gray-300 px-4 py-2 text-gray-800 hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="rounded-md bg-red-500 px-4 py-2 text-white hover:bg-red-600"
          >
            {!isLoading ? 'Move to Trash' : 'Moving...'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
