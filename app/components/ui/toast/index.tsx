"use client";

type ToastProps = {
    message: string;
    onClose: () => void;
};

export default function Toast({ message, onClose }: ToastProps) {
    return (
        <div className="toast fixed right-5 bottom-5 flex items-center gap-4 rounded-lg bg-green-600 px-5 py-3 text-white shadow-lg">
            <div className="toast-confetti" aria-hidden="true">
                {Array.from({ length: 12 }, (_, index) => (
                    <span key={index} />
                ))}
            </div>
            <span>{message}</span>
            <button type="button" onClick={onClose} className="underline">
                Luk
            </button>
        </div>
    );
}
