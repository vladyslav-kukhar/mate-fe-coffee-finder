import styles from "./Ticket.module.scss";
import { Link } from "react-router";
import { ScanQrCode, ChevronRight } from "lucide-react";
import { Button } from "../../../../components/ui/Button";

const STEPS = [
  {
    id: 1,
    text: "Увійдіть і відкрийте «Мій QR»",
  },
  {
    id: 2,
    text: "Бариста сканує його й вводить суму замовлення",
  },
  {
    id: 3,
    text: "Ви платите на 10% менше — економія потрапляє в історію",
  },
];

export const Ticket = () => {
  return (
    <>
      <section className={styles.ticket}>
        <div className={styles.ticket__info}>
          {/* The number of discounts will vary depending on how many discounts the customer has already used */}
          <p className={styles.ticket__counter}>
            Сьогодні лишилось 2 з 3 знижок
          </p>
          <p className={styles.ticket__desktopCounter}>Партнерська програма</p>
          <h2 className={styles.ticket__title}>−10% на весь чек</h2>
          <h2 className={styles.ticket__desktopTitle}>
            −10% на весь чек у кавʼярнях-партнерах
          </h2>
          <p className={styles.ticket__subtext}>
            Покажіть його бариста перед оплатою
          </p>
          <p className={styles.ticket__desktopSubtext}>
            Раз на день у кожній кавʼярні, до 3 знижок на день. Покажіть QR
            бариста перед оплатою.
          </p>
        </div>
        <Link to="/me/qr" className={styles.ticket__link}>
          <ScanQrCode
            size={28}
            stroke="var(--color-accent)"
            strokeWidth="var(--stroke-lg)"
          />
          <p className={styles.ticket__text}>Відкрити</p>
        </Link>
        <div className={styles.ticket__steps}>
          {STEPS.map((step) => (
            <div key={step.id} className={styles.ticket__step}>
              <span className={styles.ticket__num}>{step.id}</span>
              <p className={styles.ticket__descr}>{step.text}</p>
            </div>
          ))}
          <Button
            variant="accent"
            to="/me/qr"
            icon={
              <ScanQrCode
                size={24}
                stroke="var(--color-brand-strong)"
                strokeWidth="var(--stroke-md)"
              />
            }
            width={210}
          >
            Отримати мій QR
          </Button>
        </div>
      </section>

      {/* The number will vary depending on the number of partner coffee shops */}
      <Link to="/partners" className={styles.partnerLink}>
        <p className={styles.partnerLink__text}>
          23 кавʼярні-партнери дають −10%
        </p>
        <ChevronRight
          size={16}
          stroke="var(--color-brand)"
          strokeWidth="var(--stroke-md)"
        />
      </Link>
    </>
  );
};
