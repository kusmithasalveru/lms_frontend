import React from 'react';

const Modal = ({ isOpen, onClose, title, children, footer }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40" onClick={onClose} />
            <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-lg mx-4">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                </div>
                <div className="px-6 py-4">
                    {children}
                </div>
                <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end space-x-3">
                    {footer || (
                        <button
                            className="px-4 py-2 rounded-2xl bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                            onClick={onClose}
                        >
                            Close
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Modal;







