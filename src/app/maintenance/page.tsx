import Logo from "@/components/Logo";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Under maintenance | Balazsi Gallery",
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  const returnDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth() + 1,
    1,
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className={styles.screen}>
      <Logo className={styles.logo} aria-label="Balazsi Gallery" />
      <p className={styles.title}>Website under maintenance.</p>
      <p className={styles.subtitle}>Visit again on {returnDate}.</p>
    </main>
  );
}
