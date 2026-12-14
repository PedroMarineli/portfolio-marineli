import { Html, useProgress } from "@react-three/drei";

const Loader = () => {
  const { progress } = useProgress();
  const ratio = Math.min(Math.max(progress / 100, 0), 1);

  return (
    <Html center>
      <div className="flex flex-col items-center gap-2 select-none pointer-events-none">
        <div className="w-16 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full w-full bg-[#d2ff00] origin-left transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${ratio})` }}
          />
        </div>
        <span className="font-mono text-[11px] text-slate-400 tabular-nums tracking-widest">
          {Math.round(progress)}%
        </span>
      </div>
    </Html>
  );
};

export default Loader;
