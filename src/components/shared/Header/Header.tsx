import styles from "./Header.module.scss";
import { Link } from "react-router";
import { Heart, User } from "lucide-react";
import { Button } from "../../ui/Button";
import logoDark from "@/assets/images/logo/logo-dark.svg";

export const Header = () => {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.header__logo}>
        <img
          className={styles.header__logo_icon}
          src={logoDark}
          alt="Coffee Finder Logo"
        ></img>
        <span className={styles.header__logo_text}>Coffee Finder</span>
      </Link>
      <nav className={styles.header__nav}>
        <ul className={styles.header__list}>
          <li className={styles.header__item}>
            <Link to="catalog" className={styles.header__link}>
              Каталог
            </Link>
          </li>
          <li className={styles.header__item}>
            <Link to="partners" className={styles.header__link}>
              Кавʼярні-партнери
            </Link>
          </li>
          <li className={styles.header__item}>
            <Link to="owners-info" className={styles.header__link}>
              Власникам кавʼярень
            </Link>
          </li>
        </ul>
      </nav>
      <div className={styles.header__desktop}>
        <Button variant="ghost" width={96} height={50} to={"log-in"}>
          Увійти
        </Button>
        <Button variant="primary" width={177} height={50} to={"sign-up"}>
          Зареєструватися
        </Button>
      </div>
      <div className={styles.header__mobile}>
        <Link to="/favourites" className={styles.header__mobile_fav}>
          <Heart strokeWidth="var(--stroke-md)" />
        </Link>
        <Link to="/account" className={styles.header__mobile_account}>
          <User strokeWidth="var(--stroke-md)" />
        </Link>
      </div>
    </header>
  );
};
