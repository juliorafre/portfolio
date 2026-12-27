import { experimentMetadata } from "@/lib/seo";
import HeatmapStudio from "@/modules/thermal-heatmap/studio";

export const metadata = experimentMetadata("/thermal-heatmap");

export default function ThermalHeatmapPage() {
  return <HeatmapStudio />;
}
