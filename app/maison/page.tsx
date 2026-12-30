import type { Metadata } from "next";
import MaisonStorefront from "./MaisonStorefront";
import styles from "./maison.module.css";

export const metadata: Metadata = {
  title: "Maison — Storefront Prototype",
  description: "An independent fashion storefront preview.",
};

export default function MaisonPage() {
  return (
    <div className={styles.storefront} lang="en">
      <MaisonStorefront />
    </div>
  );
}
