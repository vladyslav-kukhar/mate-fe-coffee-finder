import { DistrictTile } from "@/components/ui/DistrictTile";
import styles from "./Districts.module.scss";

export const Districts = () => {
  return (
    <section className={styles.districts}>
      <p className={styles.districts__title}>Райони</p>
      <div className={styles.districts__wrapper}>
        {/* The number of coffee shops in each district will vary */}
        <DistrictTile
          name="Печерський"
          cafeCount={24}
          to="/districts/pecherskyi"
        />
        <DistrictTile
          name="Подільський"
          cafeCount={31}
          to="/districts/podil"
        />
        <DistrictTile
          name="Голосіївський"
          cafeCount={18}
          to="/districts/holosiivskiy"
        />
        <DistrictTile
          name="Шевченківський"
          cafeCount={15}
          to="/districts/shevchenkivskiy"
        />
      </div>
    </section>
  );
};
