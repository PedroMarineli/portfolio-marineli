import { Html, useProgress } from "@react-three/drei";

const Loader = () => {
  const { progress } = useProgress();
  return (
    <Html center>
      <span className="loading loading-spinner loading-lg"></span>
      <p className="text-lg mt-2">{progress.toFixed(2)}%</p>
    </Html>
  );
};

export default Loader;
