export default function BackgroundStage() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 bg-[#F4F3EF] transition-colors duration-300 dark:bg-[#070709]"
    >
      {/* Subtle architectural dot matrix — placeholder until you add your scrolling background */}
      <div
        className="absolute inset-0 opacity-[0.22] dark:opacity-[0.14]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
          backgroundSize: "34px 34px",
        }}
      />
      <div className="absolute -top-48 start-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-[#3B82F6]/10 blur-[140px] dark:bg-[#3B82F6]/12" />
    </div>
  );
}// src/components/BackgroundStage.jsx
