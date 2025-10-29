'use client'; // Error components must be Client Components

import { Button } from "@/components/ui/button";

export default function Error({ error, reset }) {
  return (
    <div className="text-center p-8 border rounded-lg border-red-200 bg-red-50">
      <h2 className="text-2xl font-bold text-red-700 mb-4">Something went wrong!</h2>
      <p className="text-red-600 mb-6">{error.message}</p>
      <Button
        onClick={
          // Attempt to recover by trying to re-render the segment
          () => reset()
        }
      >
        Try again
      </Button>
    </div>
  );
}