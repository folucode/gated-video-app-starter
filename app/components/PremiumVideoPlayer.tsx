// app/components/PremiumVideoPlayer.tsx
"use client";

import { useState, useEffect } from "react";

type VideoAccessResponse = {
  videoUrl: string;
  expiresAt: number;
};

export default function PremiumVideoPlayer() {
  const [access, setAccess] = useState<VideoAccessResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="text-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-4 text-gray-600">
          Checking subscription and securing video link...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4"
        role="alert"
      >
        <p className="font-bold">Access Blocked!</p>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-4 bg-white shadow-xl rounded-lg">
      <h2 className="text-2xl font-bold mb-4 text-blue-700">
        🔒 Premium Lesson: Cloud Security Deep Dive
      </h2>
      <div className="aspect-video bg-black rounded overflow-hidden">
        {/*
          The video is streamed directly from the signed Cloudinary URL.
          The browser will receive a 403 Forbidden response once the URL's expiry time is reached.
        */}
        <video
          width="100%"
          height="100%"
          controls
          autoPlay={false}
          src={access?.videoUrl}
          className="w-full h-full object-contain"
        >
          Your browser does not support the video tag.
        </video>
      </div>
      <p className="mt-4 text-sm text-gray-500">
        Access is authenticated and the current link expires in ~10 minutes. If
        your video stops, please refresh the page to obtain a new temporary
        token.
      </p>
    </div>
  );
}
