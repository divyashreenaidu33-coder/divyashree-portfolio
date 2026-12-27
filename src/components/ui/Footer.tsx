import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="px-6 pb-12 sm:px-10 lg:px-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="hairline" />
        <div className="flex flex-col items-center justify-between gap-4 pt-8 sm:flex-row">
          <p className="font-mono text-xs text-faint">
            {profile.name} · {profile.location}
          </p>
          <p className="font-mono text-xs text-faint">
            Built with Next.js, React Three Fiber and WebGL
          </p>
        </div>
      </div>
    </footer>
  );
}
