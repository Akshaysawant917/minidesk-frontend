// The same app window as the landing page demo. The side panel only
// illustrates what the form already says, so screen readers skip it.
export default function AuthWindow({ aside, children }) {
  return (
    <div className="mx-auto grid w-full max-w-md overflow-hidden rounded-3xl border border-night bg-night text-mist [color-scheme:dark] lg:max-w-5xl lg:grid-cols-[1fr_25rem]">
      <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:min-h-[36rem] lg:px-16 lg:py-14">
        {children}
      </div>
      <div
        aria-hidden="true"
        className="hidden border-l border-white/10 bg-white/[0.03] p-8 lg:flex lg:flex-col lg:justify-center"
      >
        {aside}
      </div>
    </div>
  );
}
