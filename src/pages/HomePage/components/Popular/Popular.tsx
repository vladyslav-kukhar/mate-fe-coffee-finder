import { CafeCard } from "@/features/cafes/components/CafeCard";
import styles from "./Popular.module.scss";
import { Link } from "react-router";
import type { CoffeeShop } from "@/features/cafes/types";
import { ChevronRight } from "lucide-react";

const TEST: CoffeeShop[] = [
  {
    id: 1,
    photo:
      "https://visitkyiv.com/wp-content/uploads/2026/01/svit-kavy-facade.jpg",
    name: "Світ кави",
    district: "Поділ",
    average_check: "1-200",
    closing_time: "20:00",
    features: ["quiet", "wifi", "sockets"],
  },
  {
    id: 2,
    photo:
      "https://visitkyiv.com/wp-content/uploads/2025/11/kashtan-interior.jpg",
    name: "Каштан Coffee",
    district: "Шевченківський",
    average_check: "1-200",
    closing_time: "21:30",
    features: ["quiet", "wifi", "sockets"],
  },
  {
    id: 3,
    photo:
      "https://tomato.ua/image/resize/storage/restaurants/61ae01dc23fea50b8e722c9d/163879406461ae0350b8719_61ae034797f9d9.99367201.jpeg?h=1200&w=1200",
    name: "Samsara",
    district: "Голосіївський",
    average_check: "200-400",
    closing_time: "22:00",
    features: ["quiet", "wifi", "sockets"],
  },
  {
    id: 4,
    photo: "https://images.extract.coffee/c/6468/cover.jpg",
    name: "Blur Coffee",
    district: "Печерський",
    average_check: "200-400",
    closing_time: "21:00",
    features: ["quiet", "wifi", "sockets"],
  },
];

export const Popular = () => {
  const mobileView = TEST.slice(0, 2);
  const [featured, ...others] = TEST;

  if (!featured) return null;

  return (
    <section className={styles.popular}>
      <div className={styles.popular__top}>
        <p className={styles.popular__text}>Популярне зараз</p>
        <Link to="/catalog" className={styles.popular__link}>
          <span className={styles.popular__link_text}>Усі</span>
          <ChevronRight
            size={18}
            strokeWidth="var(--stroke-sm)"
            stroke="var(--color-brand)"
            className={styles.popular__link_icon}
          />
        </Link>
      </div>
      <div className={styles.popular__mobile}>
        {mobileView.map((cafe) => (
          <CafeCard key={cafe.id} variant="mini" cafe={cafe} />
        ))}
      </div>
      <div className={styles.popular__desktop}>
        <div className={styles.popular__featured}>
          <CafeCard variant="large" cafe={featured} />
        </div>

        <div className={styles.popular__galleryList}>
          {others.slice(0, 3).map((cafe) => (
            <CafeCard key={cafe.id} variant="horizontal" cafe={cafe} />
          ))}
        </div>
      </div>
    </section>
  );
};
