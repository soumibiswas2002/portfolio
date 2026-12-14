/** Small green dot with a ping, for "live" / "current" states. The ping stops under reduced motion. */
export default function LiveDot() {
  return (
    <span className="relative flex h-2 w-2" aria-hidden="true">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-moss opacity-60 motion-reduce:hidden" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-moss" />
    </span>
  );
}
