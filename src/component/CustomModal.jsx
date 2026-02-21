import React, { useState } from "react";

export default function CustomModal({
  modalType,
  onClose,
  onSubmit,
  response,
}) {
  const [formData, setFormData] = useState({});
  const [inputValue, setInputValue] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...formData, inputValue });
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      
      {/* Modal Card */}
      <div className="w-full max-w-lg bg-white rounded-xl shadow-xl border border-gray-200 p-6 space-y-6">

        {/* Header */}
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800 capitalize">
            {modalType.replace(/([A-Z])/g, " $1")}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-sm"
          >
            ✕
          </button>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200"></div>

        {/* Content */}
        {!response ? (
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Generic Input */}
            {modalType !== "addProduct" && (
              <input
                type="text"
                placeholder="Enter value"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            )}

            {/* Add Product Fields */}
            {modalType === "addProduct" && (
              <>
                {["name", "price", "stock", "categoryId", "imageUrl"].map(
                  (field) => (
                    <input
                      key={field}
                      name={field}
                      placeholder={field}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                  )
                )}

                <textarea
                  name="description"
                  placeholder="Description"
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </>
            )}

            {/* Buttons */}
            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition"
              >
                Submit
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">

            {/* Success / Response Section */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-2 text-sm">
              <pre className="whitespace-pre-wrap text-gray-700">
                {JSON.stringify(response, null, 2)}
              </pre>
            </div>

            <div className="flex justify-end">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}