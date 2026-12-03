import { Outlet } from 'react-router';
import { Header } from '../Header/Header.jsx';
import { Footer } from '../Footer/Footer.jsx';
import styles from './MainLayout.module.css';

export function MainLayout() {
  return (
    <div className={styles.layout}>
      <Header title="Кінотека Ghibli" />
      <main className={styles.main}>
        <Outlet />
      </main>
      <Footer author="Данііл Свєчкарьов" />
    </div>
  );
}