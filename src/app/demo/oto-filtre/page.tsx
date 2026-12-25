import { DataShowcaseClient } from "@/components/demo/b2b/data-showcase-client";
import {
  getB2BCatalogStats,
  getB2BProducts,
  getB2BVehiclesIndex,
} from "@/lib/wunder-demo";

export default function OtoFiltreDataShowcasePage() {
  const products = getB2BProducts(24);
  const { makes } = getB2BVehiclesIndex();
  const stats = getB2BCatalogStats();

  return (
    <DataShowcaseClient
      initialProducts={products}
      vehicleMakes={makes}
      stats={stats}
    />
  );
}
