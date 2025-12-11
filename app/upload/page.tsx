// app/upload/page.tsx
"use client";

import Link from "next/link";
import { useState, FormEvent, ChangeEvent } from "react";

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {};

  const handleSubmit = async (e: FormEvent) => {};

  return (
    <div className="flex min-h-screen flex-col items-center p-8 bg-gray-50">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-800">
        🎥 Secure Video Uploader (Admin View)
      </h1>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg p-6 bg-white shadow-xl rounded-lg border border-gray-200"
      >
        <div className="mb-4">
          <label
            htmlFor="file-upload"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            Select Video File to Upload (Max 100MB for demo)
          </label>
          <input
            id="file-upload"
            type="file"
            accept="video/*"
            onChange={handleFileChange}
            className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            disabled={isUploading}
          />
        </div>

        <button
          type="submit"
          disabled={isUploading || !file}
          className={`w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white 
            ${
              isUploading || !file
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
            }`}
        >
          {isUploading ? "Uploading..." : "Upload & Secure Video"}
        </button>

        {message && (
          <p
            className={`mt-4 p-3 rounded-md text-sm ${
              isError
                ? "bg-red-100 text-red-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {message}
          </p>
        )}
      </form>

      <p className="mt-6 text-gray-500">
        This uploads the file to Cloudinary and sets its access control to
        **private**.
      </p>
      <p className="mt-2 text-blue-500">
        <Link href="/">Go to Video Playback Page</Link>
      </p>
    </div>
  );
}
