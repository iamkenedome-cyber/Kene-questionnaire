// Save as: components/Notice.tsx (new file, used by the auth pages)
export function Notice({ error, message }: { error?: string; message?: string }) {
  const text = error ?? message;
  if (!text) return null;
  return (
    <p
      role={error ? "alert" : "status"}
      className={`mb-5 rounded-xl px-4 py-3 text-sm ${
        error ? "bg-red-500/15 text-red-300" : "bg-emerald-500/15 text-emerald-300"
      }`}
    >
      {text}
    </p>
  );
}
