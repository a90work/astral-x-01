import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { LogoMark } from "./Logo";

function Chapter({ align = "left", children, tag }: { align?: "left" | "right" | "center"; children: ReactNode; tag?: string }) {
  const pos = align === "left" ? "items-start text-left md:pr-[44%]" : align === "right" ? "items-end text-right md:pl-[44%]" : "items-center text-center";
  return (
    <section className="chapter relative flex h-screen items-end pb-[14vh] md:items-center md:pb-0" data-tag={tag}>
      <div className={`chapter-copy container-x flex w-full flex-col ${pos}`}>{children}</div>
    </section>
  );
}

const Eyebrow = ({ n, children }: { n?: string; children: ReactNode }) => (
  <div className="t-eyebrow mb-5 flex items-center gap-3">
    {n && <span className="text-[#a9eaff]">{n}</span>}
    <span className="h-px w-8 bg-[#b7c4d0]/30" />
    {children}
  </div>
);

const Spec = ({ k, v }: { k: string; v: string }) => (
  <div className="flex items-baseline justify-between gap-8 border-b hairline py-3 font-mono text-[11px] uppercase tracking-[0.18em]">
    <span className="text-[#8997a5]">{k}</span>
    <span className="text-[#e8eef3]">{v}</span>
  </div>
);

export function StoryChapters({ onNext }: { onNext: () => void }) {
  return (
    <>
      {/* 0 — hero */}
      <Chapter align="center">
        <LogoMark className="mb-8 h-12 w-12 text-[#e8eef3]" />
        <div className="t-eyebrow mb-6">ASTRAL X-01 · Concept 2089</div>
        <h1 className="t-display t-huge text-[#f1f5f8]">
          Beyond the
          <br />
          <span className="outline-text">horizon.</span>
        </h1>
        <p className="mt-8 max-w-xl font-mono text-[11px] uppercase leading-[2] tracking-[0.26em] text-[#b7c4d0] md:text-[12px]">
          A machine shaped by the unknown.
          <br />
          An entirely new definition of performance.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link to="/machine" className="btn btn-solid">
            Explore the machine <ArrowRight size={14} />
          </Link>
          <button className="btn" onClick={onNext}>
            Begin the story
          </button>
        </div>
      </Chapter>

      {/* 1 — awakening */}
      <Chapter align="left">
        <Eyebrow n="01">The Awakening</Eyebrow>
        <h2 className="t-display t-xl text-[#e8eef3]">
          Out of the dark,
          <br />a silhouette.
        </h2>
        <p className="t-body mt-6 max-w-md">The X-01 does not arrive. It emerges — light finding the edge of a body drawn by wind tunnels that do not exist yet.</p>
      </Chapter>

      {/* 2 — reveal */}
      <Chapter align="right">
        <Eyebrow n="02">The Reveal</Eyebrow>
        <h2 className="t-display t-xl text-[#e8eef3]">
          Light, folded
          <br />
          into <span className="t-ice">metal.</span>
        </h2>
        <p className="t-body mt-6 max-w-md">A graphite titanium-composite skin carries a single unbroken reflection from nose to tail. Headlight blades are cut into the surface, not attached to it.</p>
      </Chapter>

      {/* 3 */}
      <Chapter align="left">
        <Eyebrow n="02">Every angle</Eyebrow>
        <h2 className="t-display t-xl text-[#e8eef3]">
          Every surface
          <br />
          argues with <span className="outline-text">the wind.</span>
        </h2>
        <p className="t-body mt-6 max-w-md">Walk the car from flank to tail: a lower shell, a floating roof and a single-blade rear light signature, each resolving into the next.</p>
      </Chapter>

      {/* 4 — exploded */}
      <Chapter align="right">
        <Eyebrow n="03">Exploded view</Eyebrow>
        <h2 className="t-display t-xl text-[#e8eef3]">
          Taken apart.
          <br />
          <span className="t-ice">Exactly.</span>
        </h2>
        <p className="t-body mt-6 max-w-md">Hood, doors, glass, wheels, interior and mechanical parts lift away on their own paths — every one of them a real, separate component of the model.</p>
      </Chapter>

      {/* 5 — engineering A */}
      <Chapter align="left">
        <Eyebrow n="04">Engineering · Powertrain</Eyebrow>
        <h2 className="t-display t-lg text-[#e8eef3]">The Quantum Drive</h2>
        <p className="t-body mt-5 max-w-md">At the nose, the powertrain module — in ASTRAL lore, a tri-motor Quantum Drive concept. Fictional figures, real intent.</p>
        <div className="mt-7 w-full max-w-md">
          <Spec k="Concept output" v="1,340 kW" />
          <Spec k="Architecture" v="Tri-motor / solid-state" />
          <Spec k="Status" v="Brand-world fiction" />
        </div>
      </Chapter>

      {/* 6 — engineering B */}
      <Chapter align="right">
        <Eyebrow n="04">Engineering · Running gear</Eyebrow>
        <h2 className="t-display t-lg text-[#e8eef3]">Four contact patches</h2>
        <p className="t-body mt-5 max-w-md">Each wheel assembly separates into rim, tire, brake disc and pad, hung from an axle line that the chassis alone anchors.</p>
        <div className="mt-7 w-full max-w-md">
          <Spec k="Suspension" v="Active double-wishbone" />
          <Spec k="Wheel assembly" v="4 parts × 4 corners" />
          <Spec k="Status" v="Concept" />
        </div>
      </Chapter>

      {/* 7 — reassembly */}
      <Chapter align="left">
        <Eyebrow n="05">Reassembly</Eyebrow>
        <h2 className="t-display t-xl text-[#e8eef3]">
          Whole
          <br />
          <span className="t-ice">again.</span>
        </h2>
        <p className="t-body mt-6 max-w-md">The same paths, in reverse. Every part returns to its exact origin — scroll back and the sequence replays frame for frame.</p>
      </Chapter>

      {/* 8 — beyond */}
      <Chapter align="right">
        <Eyebrow n="06">Beyond</Eyebrow>
        <h2 className="t-display t-xl text-[#e8eef3]">
          Past the
          <br />
          <span className="outline-text">atmosphere.</span>
        </h2>
        <p className="t-body mt-6 max-w-md">Where the road ends, the horizon begins. The X-01 was drawn for a world that has not been built.</p>
      </Chapter>

      {/* 9 — final */}
      <Chapter align="center">
        <div className="t-eyebrow mb-6">ASTRAL · 2089</div>
        <h2 className="t-display t-xl text-[#f1f5f8]">
          Engineering the
          <br />
          <span className="t-ice">impossible.</span>
        </h2>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link to="/machine" className="btn btn-solid">
            Enter the machine <ArrowRight size={14} />
          </Link>
          <Link to="/engineering" className="btn">
            Read the engineering
          </Link>
        </div>
      </Chapter>
    </>
  );
}
