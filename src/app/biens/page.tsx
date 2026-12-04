import type { Metadata } from "next";
import { Explorer } from "@/components/Explorer";
export const metadata: Metadata = { title: "Les biens" };
export default function Biens() {
  return (
    <div className="wrap" style={{ paddingBlock: "8rem 6rem" }}>
      <h1 className="display-l" data-reveal="up" style={{ marginBottom: "4rem" }}>Les biens</h1>
      <Explorer />
    </div>
  );
}
