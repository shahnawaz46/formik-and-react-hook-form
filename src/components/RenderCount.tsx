import { useRef } from "react";

const RenderCounter = ({ name }: { name: string }) => {
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
      <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
      {name} rendered: {renderCount.current} times
    </div>
  );
};

export default RenderCounter;
