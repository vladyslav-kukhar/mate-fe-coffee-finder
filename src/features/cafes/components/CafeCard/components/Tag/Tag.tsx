import {
  MapPin,
  Receipt,
  Coffee,
  Clock,
  Wifi,
  Plug,
  VolumeX,
  PawPrint,
  Baby,
  Armchair,
  Car,
  Truck,
  Leaf,
  type LucideIcon,
} from "lucide-react";
import styles from "./Tag.module.scss";

const features = {
  wifi: { label: "Wi-Fi", icon: Wifi },
  sockets: { label: "Розетки", icon: Plug },
  quiet: { label: "Тихо", icon: VolumeX },
  petFriendly: { label: "Можна з тваринами", icon: PawPrint },
  kidsFriendly: { label: "Можна з дітьми", icon: Baby },
  outdoor: { label: "Літній майданчик", icon: Armchair },
  parking: { label: "Парковка", icon: Car },
  delivery: { label: "Доставка", icon: Truck },
  vegan: { label: "Веганські страви", icon: Leaf },
} satisfies Record<string, { label: string; icon: LucideIcon }>;

const categoryIcons = {
  district: MapPin,
  averageCheck: Receipt,
  coffeeType: Coffee,
  hours: Clock,
} satisfies Record<string, LucideIcon>;

type Feature = keyof typeof features;
type Category = keyof typeof categoryIcons;

export type TagProps =
  | {
      type: "feature";
      feature: Feature;
      label?: string;
      className?: string;
    }
  | {
      type: Category;
      label: string;
      className?: string;
    };

export function Tag(props: TagProps) {
  const { type, className = "" } = props;

  const Icon =
    type === "feature"
      ? features[props.feature].icon
      : categoryIcons[type];

  const label =
    type === "feature"
      ? props.label ?? features[props.feature].label
      : props.label;

  return (
    <span className={`${styles.tag} ${className}`}>
      <Icon
        className={styles.icon}
        size="var(--icon-xs)"
        strokeWidth="var(--stroke-sm)"
        stroke="var(--color-text-muted)"
        aria-hidden="true"
      />
      <span className={styles.tag__label}>{label}</span>
    </span>
  );
}