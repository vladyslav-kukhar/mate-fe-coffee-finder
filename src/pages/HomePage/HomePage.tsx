import { Districts } from './components/Districts';
import { Hero } from './components/Hero';
import { Popular } from './components/Popular';
import { Ticket } from './components/Ticket';
import styles from './HomePage.module.scss';

export const HomePage = () => {
  return (
    <div className={styles.homePage}>
      <Hero />
      <Districts />
      <Ticket />
      <Popular />
    </div>
  );
}
