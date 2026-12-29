import { Link } from "react-router";
import styles from "./Footer.module.scss";
import logoLight from "@/assets/images/logo/logo-light.svg";
import { useId } from "react";

type FooterLink =
  | { label: string; to: string }
  | { label: string; href: string; external?: boolean };

interface FooterGroup {
  title: string;
  links: FooterLink[];
}

const NAV_GROUPS: FooterGroup[] = [
  {
    title: "Відвідувачам",
    links: [
      { to: "/catalog", label: "Каталог" },
      { to: "/partners", label: "Кав'ярні-партнери" },
      { to: "/me/qr", label: "Мій QR" },
    ],
  },
  {
    title: "Власникам",
    links: [
      { to: "/owner/join", label: "Додати кав'ярню" },
      { to: "/owner/partnership", label: "Партнерство" },
      { to: "/owner/dashboard", label: "Кабінет власника" },
    ],
  },
  {
    title: "Контакти",
    links: [
      { href: "mailto:hello@coffeefinder.ua", label: "hello@coffeefinder.ua" },
      {
        href: "https://instagram.com",
        label: "Instagram",
        external: true,
      },
      { href: "https://t.me", label: "Telegram", external: true },
    ],
  },
];

export const Footer = () => {
  const baseId = useId();

  return (
    <footer className={styles.footer}>
      <div className={styles.footer__content}>
        <div className={styles.footer__top}>
          <div className={styles.footer__brand}>
            <Link to="/" className={styles.footer__logo}>
              <img
                className={styles.footer__logo_icon}
                src={logoLight}
                alt="Coffee Finder Logo"
              ></img>
              <span className={styles.footer__logo_text}>Coffee Finder</span>
            </Link>
            <p className={styles.footer__text}>
              Кавʼярні Києва за настроєм, рівнем шуму й ціною. −10% у партнерів
              з вашим QR.
            </p>
          </div>
          <div className={styles.footer__navGroups}>
            {NAV_GROUPS.map((group, index) => {
              const titleId = `${baseId}-${index}`;
              return (
                <nav
                  key={group.title}
                  aria-labelledby={titleId}
                  className={styles.footer__nav}
                >
                  <h3 id={titleId} className={styles.footer__navTitle}>
                    {group.title}
                  </h3>
                  <ul className={styles.footer__navList}>
                    {group.links.map((link) => (
                      <li key={link.label}>
                        {"to" in link ? (
                          <Link to={link.to} className={styles.footer__navLink}>
                            {link.label}
                          </Link>
                        ) : (
                          <a
                            href={link.href}
                            className={styles.footer__navLink}
                            {...(link.external && {
                              target: "_blank",
                              rel: "noopener noreferrer",
                            })}
                          >
                            {link.label}
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </nav>
              );
            })}
          </div>
        </div>
        <div className={styles.footer__bottom}>
          <p className={styles.footer__copyright}>
            © {new Date().getFullYear()} Coffee Finder, Київ
          </p>
          <div className={styles.footer__legalWrapper}>
            <Link to="/privacy" className={styles.footer__legalLink}>
              Політика конфіденційності
            </Link>
            <Link to="/terms" className={styles.footer__legalLink}>
              Умови використання
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
