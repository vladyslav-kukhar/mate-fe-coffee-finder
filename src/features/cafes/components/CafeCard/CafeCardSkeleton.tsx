import styles from "./CafeCardSkeleton.module.scss";

export function CafeCardSkeleton() {
  return (
    <div
      className={styles.skeleton}
      aria-hidden="true"
    >
      <div className={styles.skeleton__image} />

      <div className={styles.skeleton__info}>
        <div className={styles.skeleton__title} />

        <div className={styles.skeleton__list}>
          <span className={styles.skeleton__tag} />
          <span className={styles.skeleton__tag} />
          <span className={styles.skeleton__tag} />
        </div>

        <div className={styles.skeleton__list}>
          <span className={styles.skeleton__tag} />
          <span className={styles.skeleton__tag} />
          <span className={styles.skeleton__tag} />
        </div>
      </div>
    </div>
  );
}