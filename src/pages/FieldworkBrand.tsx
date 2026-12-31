import { GwgLogo } from "@/components/gwg/bits";

export function Brand({ size = 32 }: { size?: number }) {
  return (
    <div className="fw-brand">
      <GwgLogo size={size} />
      <span className="fw-brand__type">
        <span className="fw-brand__name">Pyxis</span>
        <span className="fw-brand__descriptor">Workforce development infrastructure</span>
      </span>
    </div>
  );
}
