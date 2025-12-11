// app/page.tsx
import PremiumVideoPlayer from "./components/PremiumVideoPlayer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-8 bg-gray-50">
      <h1 className="text-4xl font-extrabold mb-10 text-gray-800">
        Gated Content Portal
      </h1>

      {/* The component that handles the secure video fetching */}
      <PremiumVideoPlayer />

      <div className="mt-10 p-4 bg-gray-100 rounded-lg max-w-4xl w-full">
        <h3 className="font-semibold text-xl mb-2 text-gray-700">
          Testing Guide
        </h3>
        <p className="text-sm text-gray-600">
          To simulate a **successful** subscription, set
          `MOCK_USER_IS_SUBSCRIBER=true` in `.env.local`.
          <br />
          To simulate a **blocked** user, set `MOCK_USER_IS_SUBSCRIBER=false` in
          `.env.local` and restart the server.
        </p>
      </div>
    </main>
  );
}
