"use client";

import { useEffect } from "react";
import { CheckCircle, X } from "lucide-react";

interface ThankYouModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  buttonText?: string;
}

export default function ThankYouModal({
  isOpen,
  onClose,
  title = "Thank You!",
  message = "Your submission has been received successfully.",
  buttonText = "Close",
}: ThankYouModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thank-you-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white p-8 text-center text-gray-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 focus:outline-none"
          aria-label="Close popup"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>

        <h2
          id="thank-you-modal-title"
          className="mb-2 text-2xl font-bold text-[#00418d]"
        >
          {title}
        </h2>
        <p className="mb-6 text-sm text-gray-600">{message}</p>

        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-lg bg-[#00418d] px-6 py-2.5 font-medium text-white transition-colors hover:bg-[#042578]"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
