'use client';

import React, { useState } from 'react';

export interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [captchaVerified, setCaptchaVerified] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!captchaVerified) {
      alert('Please complete the reCAPTCHA verification.');
      return;
    }
    // Handle form submission logic
    console.log('Submitted contact form:', formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-lg rounded-2xl bg-neutral-900 border border-neutral-800 p-6 shadow-2xl text-white">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          ?
        </button>
        <h2 className="text-2xl font-bold mb-4">Contact HIM Robotics</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-1">Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full rounded-lg bg-neutral-800 border border-neutral-700 px-3 py-2 text-white outline-none focus:border-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-1">Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full rounded-lg bg-neutral-800 border border-neutral-700 px-3 py-2 text-white outline-none focus:border-orange-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-1">Message</label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full rounded-lg bg-neutral-800 border border-neutral-700 px-3 py-2 text-white outline-none focus:border-orange-500 resize-none"
            />
          </div>

          {/* reCAPTCHA UI Container */}
          <div className="p-3 bg-neutral-950/60 rounded-xl border border-neutral-800/80 flex items-center justify-between">
            <label className="flex items-center gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={captchaVerified}
                onChange={(e) => setCaptchaVerified(e.target.checked)}
                className="w-5 h-5 accent-orange-500 rounded cursor-pointer"
              />
              <span className="text-sm text-neutral-300 font-medium">I am not a robot</span>
            </label>
            <div className="flex flex-col items-end text-[10px] text-neutral-500">
              <span className="font-semibold text-neutral-400">reCAPTCHA</span>
              <span>Privacy - Terms</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-2 rounded-xl bg-orange-600 hover:bg-orange-500 py-3 font-semibold text-white transition-all shadow-lg"
          >
            Send Inquiry
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactModal;
