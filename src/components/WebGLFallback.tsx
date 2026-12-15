import { Link } from "react-router-dom";
export function WebGLFallback({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex ${compact ? "h-full min-h-[280px]" : "min-h-[60vh]"} w-full items-center justify-center bg-[radial-gradient(ellipse_at_center,#0f1824,#05070b_70%)] p-8 text-center`}>
      <div className="max-w-md">
        <div className="t-eyebrow mb-4">WebGL unavailable</div>
        <p className="t-display t-lg text-[#e8eef3]">The X-01 needs a GPU to appear.</p>
        <p className="t-body mt-4">Your browser could not start a WebGL context, so the interactive 3D vehicle is disabled. The rest of the site works normally — browse the gallery for stills of the car.</p>
        <Link to="/gallery" className="btn mt-8">View gallery</Link>
      </div>
    </div>
  );
}
