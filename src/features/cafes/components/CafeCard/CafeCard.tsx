import type { CoffeeShop } from "../../types";
import styles from "./CafeCard.module.scss";
import { Percent, Heart } from "lucide-react";
import { Tag } from "./components/Tag/Tag";
import { Link } from "react-router";

type CafeCardVariant = "default" | "mini" | "horizontal" | "large";

type Props = {
  variant: CafeCardVariant;
  cafe: CoffeeShop;
};

export const CafeCard: React.FC<Props> = ({ variant, cafe }) => {
  return (
    <article className={styles.card} data-variant={variant}>
      <div className={styles.card__media}>
        <Link to="/cafe/:cafeId">
          <img
            className={styles.card__image}
            src={cafe.photo}
            alt={cafe.name}
          />
        </Link>
        <div className={styles.card__badge}>
          <Percent
            size="var(--icon-xs)"
            strokeWidth="var(--stroke-sm)"
            stroke="var(--color-brand-strong)"
          />
          <span className={styles.card__badge_text}>
            {variant === "mini" ? "−10%" : "Партнер −10%"}
          </span>
        </div>
        {/* <span className={styles.card__noDiscount}>Без знижки</span> */}
        <button
          type="button"
          className={styles.card__favorite}
          aria-label="Додати в улюблені"
        >
          <Heart
            size="var(--icon-sm)"
            strokeWidth="var(--stroke-sm)"
            stroke="var(--color-text)"
          />
        </button>
      </div>
      <div className={styles.card__info}>
        <Link to="/cafe/:cafeId">
          <p className={styles.card__name}>{cafe.name}</p>
        </Link>
        <ul className={styles.card__list}>
          <li className={styles.card__feature}>
            <Tag type="district" label={cafe.district} />
          </li>
          <li className={styles.card__feature}>
            <Tag type="averageCheck" label={`${cafe.average_check} ₴`} />
          </li>
          <li className={styles.card__feature}>
            <Tag type="hours" label={`до ${cafe.closing_time}`} />
          </li>
        </ul>
        <ul className={styles.card__list}>
          {cafe.features.map((feature) => (
            <li key={feature} className={styles.card__feature}>
              <Tag type="feature" feature={feature} />
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};
