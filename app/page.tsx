import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <main className="flex min-h-screen w-full max-w-md flex-col items-center justify-center px-6">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl">🎁</h1>
            <h1 className="text-4xl font-bold text-gray-800">
              TON Red Packet
            </h1>
            <p className="text-lg text-gray-600">
              Create beautiful digital gift envelopes
            </p>
          </div>
          
          <Link
            href="/create"
            className="inline-block px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
          >
            Create Envelope
          </Link>
        </div>
      </main>
    </div>
  );
}
