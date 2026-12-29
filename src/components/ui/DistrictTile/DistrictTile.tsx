import { MapPin, ChevronRight } from "lucide-react";
import { Link, type To } from "react-router";
import styles from "./DistrictTile.module.scss";

interface DistrictTileProps {
  name: string;
  cafeCount: number;
  to: To;
  selected?: boolean;
}

function getCafeLabel(count: number) {
  const mod10 = count % 10;
  const mod100 = count % 100;

  if (mod100 >= 11 && mod100 <= 14) return "кав’ярень";
  if (mod10 === 1) return "кав’ярня";
  if (mod10 >= 2 && mod10 <= 4) return "кав’ярні";
  return "кав’ярень";
}

export function DistrictTile({
  name,
  cafeCount,
  to,
  selected = false,
}: DistrictTileProps) {
  return (
    <Link
      to={to}
      className={`${styles.tile} ${selected ? styles.selected : ""}`}
      aria-current={selected ? "page" : undefined}
    >
      <div className={styles.main}>
        <MapPin className={styles.pin} aria-hidden="true" />
        <span className={styles.name}>{name}</span>
      </div>

      <div className={styles.details}>
        <span className={styles.count}>
          {cafeCount} {getCafeLabel(cafeCount)}
        </span>
        <ChevronRight className={styles.arrow} aria-hidden="true" />
      </div>
    </Link>
  );
}