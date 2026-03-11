import { HeartStraight } from "@phosphor-icons/react/dist/ssr";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gray-500 text-sm flex items-center justify-center gap-1.5">
          &copy; {new Date().getFullYear()} Amanda Devyana Putri. Made with
          <HeartStraight weight="fill" className="text-neon-pink inline animate-pulse" />
          & AI
        </p>
      </div>
    </footer>
  );
}
