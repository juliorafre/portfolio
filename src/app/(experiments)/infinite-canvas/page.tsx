import ErrorBoundary from "@/components/common/error-boundary";
import InfiniteCanvas from "@/components/infinite-canvas/infinite-canvas";

const InfiniteCanvasPage = () => {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 md:px-10">
      <ErrorBoundary>
        <InfiniteCanvas />
      </ErrorBoundary>
    </div>
  );
};

export default InfiniteCanvasPage;
