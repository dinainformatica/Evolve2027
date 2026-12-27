import { useState } from "react";

import SideBar from './components/Sidebar';
import Header from './components/Header'
import Dashboard from './pages/Dashboard'

export default function App() {

  const [activePage, setActivePage] = useState('dashboard');

  const pageTitles = {
    dashboard: 'Visão geral',
    calendar: 'Calendário',
    goals: 'Metas e objetivos',
    books: 'Biblioteca',
    settings: 'Configurações'
  };

  return (
    <div className="app">

      <SideBar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        <Header title={pageTitles[activePage]} />

        <div className="page-content">

          {activePage === 'dashboard' ? (
            <Dashboard />
          ) : (
            <h1>
              {pageTitles[activePage]}
            </h1>
          )}
        </div>
      </main>
    </div>
  )
}