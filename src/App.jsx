import React from "react";

export default function App() {
  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200">
      <form className="text-[#000000] w-[400px] max-h-[700px] pt-[50px] pb-[50px] flex flex-col justify-center items-center bg-white rounded-2xl shadow-lg border-black border-1">
        <h2 className="text-2xl font-bold text-center mb-1">Customer Registration</h2>
        <p className="text-gray-500 text-center mb-6">Please fill in the details below</p>

        {/* //name */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm mb-1">Name *</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-yellow-500">
              {/* //user */}
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="4" fill="#fbbf24"/>
                <path d="M4 20c0-2.2 3.6-4 8-4s8 1.8 8 4" fill="#fbbf24"/>
              </svg>
            </span>
            <input
              type="text"
              required
              className="w-[300px] pl-10 pr-3 py-2 rounded-md border-1 border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* //age */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm mb-1">Age *</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-yellow-500">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <rect x="3" y="5" width="18" height="14" rx="2" fill="#fbbf24"/>
                <path d="M8 3v4M16 3v4" stroke="#fff" strokeWidth="2"/>
              </svg>
            </span>
            <input
              type="number"
              required
              className="w-[300px] pl-10 pr-3 py-2 border-1 border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>
        </div>

      
        <div className="mb-4">
          <label className="block text-gray-700 text-sm mb-1">Customer Type *</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-yellow-500">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <circle cx="8" cy="8" r="3" fill="#fbbf24"/>
                <circle cx="16" cy="8" r="3" fill="#fbbf24"/>
                <ellipse cx="12" cy="16" rx="8" ry="4" fill="#fbbf24"/>
              </svg>
            </span>
            <select
              required
              className="pl-10 pr-3 py-2 border-1 border-blue-200 rounded-md w-[300px] focus:outline-none focus:ring-2 focus:ring-blue-200 appearance-none">
              <option value="">Select type</option>
              <option>Regular</option>
              <option>Premium</option>
              <option>VIP</option>
            </select>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <svg width="16" height="16" fill="none" viewBox="0 0 20 20">
                <path d="M6 8l4 4 4-4" stroke="#cbd5e1" strokeWidth="2" />
              </svg>
            </span>
          </div>
        </div>

        
        <div className="mb-6">
          <label className="block text-gray-700 text-sm mb-1">Notes</label>
          <div className="relative">
            <span className="absolute left-3 top-3 text-yellow-500">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24">
                <rect x="3" y="5" width="18" height="14" rx="2" fill="#fbbf24"/>
                <path d="M7 9h10M7 13h7" stroke="#fff" strokeWidth="2"/>
              </svg>
            </span>
            <textarea
              rows="2"
              className="w-[300px] pl-10 pr-3 py-2 border-1 border-blue-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-200 resize-none"
              placeholder="Enter additional information"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-[300px] bg-green-400 hover:bg-green-500 text-white font-semibold py-2 rounded-md transition">
          REGISTER
        </button>
      </form>
    </div>
  );
}