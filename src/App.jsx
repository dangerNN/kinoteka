import React from 'react'
import {Header} from './components/Header/Header.jsx'
import {Footer} from './components/Footer/Footer.jsx'
import styles from './App.module.css';

function App() {

  return (
    <div className={styles.layout}>
      <Header author="Кінотека Ghibli" />
      <main className={styles.main}>
        <h1 className={styles.heading}>Фільми студії Ghibli</h1>
      </main>
      <Footer author="Данііл Свєчкарьов" />
    </div>
  )
}

export default App