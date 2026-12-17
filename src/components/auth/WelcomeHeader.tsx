export function WelcomeHeader() {
  return (
    <>
      {/* Avatar placeholder (transparent checkerboard) */}
      <div
        className="mx-auto h-[72px] w-[72px] rounded-full bg-[#f4f4f4]"
        style={{
          backgroundImage:
            "conic-gradient(#ebebeb 25%, transparent 0 50%, #ebebeb 0 75%, transparent 0)",
          backgroundSize: "12px 12px",
        }}
        aria-hidden="true"
      />
      <h2
        id="signin-title"
        className="mt-6 text-center text-[20px] font-semibold leading-7 tracking-[-0.02em] text-[#2b2b33]"
      >
        Welcome to Creators.app
      </h2>
      <p className="mt-[6px] text-center text-[14px] leading-5 text-[#666]">
        Please sign in or sign up below.
      </p>
    </>
  );
}
