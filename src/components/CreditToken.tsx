export function CreditToken({ className = "size-6" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 32 32" fill="none">
      <path d="M16 1.5 28.5 8v13.5L16 30.5l-12.5-9V8L16 1.5Z" fill="#493495" stroke="#20164d" />
      <path d="M16 2 28 8l-3 3-9-4.7-9 4.7-3-3 12-6Z" fill="#d3b5ff" />
      <path d="m4 8 3 3v9l9 6.4v4L4 21.5V8Z" fill="#9869ee" />
      <path d="m28 8-3 3v9l-9 6.4v4l12-8.9V8Z" fill="#5d42bc" />
      <path
        d="M12 22V10h5a3.8 3.8 0 1 1 0 7.6h-2V22h-3Zm3-9.2v2h2a1 1 0 1 0 0-2h-2Z"
        fill="#fff6bc"
      />
      <path d="m22.6 5.4 1.3 1.5-1.3 1.5-1.3-1.5 1.3-1.5Z" fill="#fff" />
    </svg>
  );
}
