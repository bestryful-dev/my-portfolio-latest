import {
  Cpu,
  Globe,
  Layout,
  PenNib,
  VideoCamera,
} from "@phosphor-icons/react";

export const MARQUEE_TECHS = [
  { name: "Next.js", color: null },
  { name: "React", color: "#61DAFB" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "JavaScript", color: "#F7DF1E" },
  { name: "Tailwind CSS", color: "#06B6D4" },
  { name: "HTML5", color: "#E34F26" },
  { name: "CSS3", color: "#1572B6" },
  { name: "Node.js", color: "#5FA04E" },
  { name: "Express", color: null },
  { name: "PHP", color: "#777BB4" },
  { name: "SQL", color: "#4479A1" },
  { name: "MongoDB", color: "#47A248" },
  { name: "Socket.IO", color: "#25C2A0" },
  { name: "Git", color: "#F05032" },
  { name: "Vercel", color: null },
  { name: "Figma", color: "#F24E1E" },
];

export function TechIcon({ name, className = "h-5 w-5" }) {
  switch (name) {
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm3.8 14.5-5.3-7v5.5H9V7.5h1.6l5.4 7.1V7.5h1.5v9Z" />
        </svg>
      );
    case "React":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M3 3h18v18H3V3Zm10.7 14.7c.4.2 1 .3 1.7.3 1.7 0 2.7-.8 2.7-2 0-1-.6-1.5-1.8-2l-.6-.2c-.6-.2-.9-.4-.9-.8 0-.3.3-.6.9-.6.5 0 1 .1 1.4.3l.4-1.3c-.4-.2-1-.3-1.7-.3-1.5 0-2.5.8-2.5 2s.8 1.5 1.9 1.9l.6.2c.6.2.8.4.8.8 0 .4-.4.7-1.1.7-.6 0-1.2-.2-1.7-.4l-.1 1.4Zm-3.1.2V12h1.9v-1.4H7.1V12h1.9v5.9h1.6Z" />
        </svg>
      );
    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M3 3h18v18H3V3Zm9.5 14.3c0 1.4-.8 2-2 2-.9 0-1.5-.4-1.8-1l1-.6c.2.3.4.5.8.5.4 0 .7-.2.7-.8v-4.2h1.3v4.1Zm5.4-.5c0 1.1-.9 1.9-2.4 1.9-1.1 0-1.9-.5-2.3-1.2l1-.6c.3.4.6.7 1.3.7.6 0 1-.2 1-.6 0-.4-.3-.6-1-.9l-.4-.2c-1-.4-1.6-1-1.6-2 0-1 .8-1.7 2-1.7.9 0 1.5.3 1.9 1l-1 .6c-.2-.4-.5-.5-.9-.5-.4 0-.7.2-.7.5s.2.5.9.8l.4.2c1.1.5 1.8 1 1.8 2.1Z" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.6 7.2 14.5 6 12 6ZM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.6 13.2 9.5 12 7 12Z" />
        </svg>
      );
    case "HTML5":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Zm3.3 4.3.4 4.5h6.7l-.2 2.4-2.2.6-2.2-.6-.1-1.5H7.8l.2 3 4 1.1 4-1.1.5-5.7H9.4l-.2-1.9h7.5l.2-1.8H7.3Z" />
        </svg>
      );
    case "CSS3":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Zm3.4 4.3.2 1.8h7.1l-.2 1.9H8.8l.2 1.8h5.3l-.2 2.4-2.1.6-2.1-.6-.1-1.4H7.9l.2 2.9 3.9 1.1 3.9-1.1.6-9.4H7.4Z" />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2Zm0 2.1 6.7 3.9v7.9L12 19.8l-6.7-3.9V8L12 4.1Zm-2 4.4v7h1.6v-4.2l2.8 4.2H16v-7h-1.6v4.2l-2.8-4.2H10Z" />
        </svg>
      );
    case "Express":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M3 16.5v-9h6.2v1.3H4.5v2.4h4.2v1.3H4.5v2.7h4.8v1.3H3Zm8.5 0 2.8-4.5-2.6-4.5h1.6l1.8 3.3 1.9-3.3h1.5l-2.6 4.4 2.8 4.6h-1.6l-2-3.4-2 3.4h-1.6Z" />
        </svg>
      );
    case "PHP":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10.5" ry="6.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="M6.5 14.2V9.8h2c1 0 1.6.5 1.6 1.4 0 .9-.6 1.4-1.6 1.4H7.7v1.6H6.5Zm1.2-2.6h.7c.4 0 .6-.2.6-.5s-.2-.5-.6-.5h-.7v1Zm2.9 2.6V8.8h1.1v1.7c.3-.4.7-.6 1.2-.6.9 0 1.4.6 1.4 1.6v2.7h-1.1v-2.4c0-.5-.2-.8-.7-.8-.4 0-.8.3-.8.9v2.3h-1.1Zm4.4 0V9.8h2c1 0 1.6.5 1.6 1.4 0 .9-.6 1.4-1.6 1.4h-.8v1.6H15Zm1.2-2.6h.7c.4 0 .6-.2.6-.5s-.2-.5-.6-.5h-.7v1Z" />
        </svg>
      );
    case "SQL":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" />
          <path d="M4.5 6v6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6" />
          <path d="M4.5 12v6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-6" />
        </svg>
      );
    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12.5 2.5C12.5 2.5 7 7.6 7 13.2c0 3.7 2.2 6.2 4.6 7.3v2h1v-2c2.4-1.1 4.4-3.6 4.4-7.3 0-5.6-4.5-10.7-4.5-10.7Zm-.4 16.3V8.2c.6 1.8.8 4.4.8 7.2 0 1.4-.3 2.5-.8 3.4Z" />
        </svg>
      );
    case "Socket.IO":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8Zm.7-12.5L8.2 13h3.4l-.8 3.5L15.8 11h-3.4l.3-3.5Z" />
        </svg>
      );
    case "Git":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M21.4 11.1 12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.3 4.4l2.2 2.2a1.5 1.5 0 0 1 1.9 1.9l2.1 2.1a1.5 1.5 0 1 1-.9.9l-2-2v5.2a1.5 1.5 0 1 1-1.2 0V9.4a1.5 1.5 0 0 1-.8-2L8.4 5.2l-5.8 5.9a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.5a1.3 1.3 0 0 0 0-1.8Z" />
        </svg>
      );
    case "Vercel":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path d="M12 4 21.5 20h-19L12 4Z" />
        </svg>
      );
    case "Figma":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M9 3h3v6H9a3 3 0 0 1 0-6Zm3 0h3a3 3 0 0 1 0 6h-3V3ZM9 9h3v6H9a3 3 0 0 1 0-6Zm0 6h3v3a3 3 0 1 1-3-3Zm3-3a3 3 0 1 1 6 0 3 3 0 0 1-6 0Z" />
        </svg>
      );
    case "Software Infrastructure":
      return <Cpu className={className} weight="regular" />;
    case "Web Engineering":
      return <Globe className={className} weight="regular" />;
    case "Software Design":
      return <PenNib className={className} weight="regular" />;
    case "Web Design":
      return <Layout className={className} weight="regular" />;
    case "Video Production":
      return <VideoCamera className={className} weight="regular" />;
    default:
      return <Globe className={className} weight="regular" />;
  }
}