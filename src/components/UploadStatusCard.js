'use client'
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation'

export default function UploadStatusCard({ messages, uploading, error }) {
  const [score, setScore] = useState(0);
  const [targetLeft, setTargetLeft] = useState(50);
  const [targetTop, setTargetTop] = useState(50);

  const router = useRouter();

  useEffect(() => {
    if (!uploading && !error) {
      // Navigate home after 2.5s
      setTimeout(() => {
        router.push('/');
      }, 2500);
    }
  }, [uploading, error]);

  const moveTarget = () => {
    const left = Math.floor(Math.random() * 90);
    const top = Math.floor(Math.random() * 60);
    setTargetLeft(left);
    setTargetTop(top);
    setScore((s) => s + 1);
  };

  return (
    <div className="bg-white shadow-xl p-6 rounded-lg max-w-xl mx-auto mt-12 relative min-h-[300px]">
      <h2 className="text-xl font-bold mb-3 text-center">Upload Status</h2>

      <div className="space-y-2 mb-4">
        {messages.map((msg, i) => (
          <p key={i} className={`text-sm ${msg.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>
            {msg.text}
          </p>
        ))}
      </div>

      {uploading && !error && (
        <>
          <p className="text-center text-blue-600 animate-pulse font-semibold mb-4">Uploading, please wait...</p>

          {/* Mini Game */}
          <div className="border border-gray-300 rounded-md p-4 relative h-[150px] bg-blue-50 overflow-hidden">
            <p className="text-sm text-gray-600 mb-1">🎯 Tap the blue square while uploading!</p>
            <p className="text-sm font-bold">Score: {score}</p>
            <div
              onClick={moveTarget}
              style={{
                position: 'absolute',
                top: `${targetTop}%`,
                left: `${targetLeft}%`,
              }}
              className="w-6 h-6 bg-blue-600 rounded-full cursor-pointer transition-all duration-300"
            />
          </div>
        </>
      )}

      {!uploading && !error && (
        <div className="text-center mt-4">
          <p className="text-green-600 font-semibold">Upload complete!</p>
          <p className="text-sm mt-1 text-gray-700">
            Your listing will be reviewed in 24 hours and approved if all checks out.
          </p>
        </div>
      )}

      {error && (
        <div className="text-center mt-4">
          <p className="text-red-600 font-semibold">Upload failed. Please fix the issues above.</p>
        </div>
      )}
    </div>
  );
}
