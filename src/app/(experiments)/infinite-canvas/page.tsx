import ErrorBoundary from "@/components/common/error-boundary";
import InfiniteCanvas from "@/components/infinite-canvas/infinite-canvas";

const InfiniteCanvasPage = () => {
  return (
    <ErrorBoundary>
      <InfiniteCanvas />
    </ErrorBoundary>
  );
};

export default InfiniteCanvasPage;
