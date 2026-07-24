import Modal from "./Modal";
import { AlertTriangle } from "lucide-react";

function ConfirmDialog({ isOpen, onClose, onConfirm, title, description, isConfirming, confirmLabel = "Delete" }) {
    return (
        <Modal isOpen={isOpen} onClose={onClose} title={title}>
            <div className="flex gap-3">
                <div className="shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-red-100">
                    <AlertTriangle size={20} className="text-red-600" />
                </div>
                <p className="text-sm text-gray-600 pt-2">{description}</p>
            </div>

            <div className="flex justify-end gap-2 mt-6">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-100 transition-colors cursor-pointer">
                    Cancel
                </button>
                <button
                    type="button"
                    onClick={onConfirm}
                    disabled={isConfirming}
                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors disabled:opacity-50 cursor-pointer">
                    {isConfirming ? "Please Wait..." : confirmLabel}
                </button>
            </div>
        </Modal>
    );
}

export default ConfirmDialog;