import { Input } from "@/components/ui/Input";
import styles from "./Hero.module.scss";
import { Search } from "lucide-react";
import Banner from "@/assets/images/hero/banner.webp";
import { Button } from "@/components/ui/Button";

export const Hero = () => {
  return (
    <section className={styles.hero}>
      {/* The number will vary depending on the number of coffee shops */}
      <p className={styles.hero__eyebrow}>Київ, 88 кавʼярень</p>
      <div className={styles.hero__wrapper}>
        <h1 className={styles.hero__title}>
          Кавʼярні Києва{" "}
          <span className={styles.hero__highlighted}>за настроєм</span>, а не за
          рекламою
        </h1>
        <p className={styles.hero__text}>
          Тихі куточки для роботи, гучні — для друзів. Кавʼярні-партнери дають
          −10% з вашим QR.
        </p>
      </div>
      <img className={styles.hero__image} src={Banner} alt="Banner" />
      <div className={styles.hero__search}>
        <Input
          placeholder="Назва або адреса"
          icon={<Search size={20} strokeWidth="var(--stroke-sm)" />}
        />
        <div className={styles.hero__btn}>
          <Button variant="primary" width={190} height={50}>
            Показати кавʼярні
          </Button>
        </div>
      </div>
    </section>
  );
};
