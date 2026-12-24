"use client";
export default function Error({ reset }: { reset: () => void }) {
  return <div className="card p-8"><h1 className="display text-3xl">This screen could not load</h1><p className="mt-2 text-muted">Check your connection and try again.</p><button onClick={reset} className="btn btn-primary mt-5">Try again</button></div>;
}
