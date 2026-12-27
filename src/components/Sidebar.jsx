import {
    Sprout,
    LayoutDashboard,
    CalendarDays,
    Target,
    BookOpen,
    Settings
} from 'lucide-react';

export default function Sidebar({ activePage, setActivePage }) {

    const menuItems = [
        { id: 'dashboard', label: 'Visão geral', icon: LayoutDashboard },
        { id: 'calendar', label: 'Calendário', icon: CalendarDays },
        { id: 'goals', label: 'Metas e objetivos', icon: Target },
        { id: 'books', label: 'Biblioteca', icon: BookOpen },
        { id: 'settings', label: 'Configurações', icon: Settings }
    ];

    return (
        <aside className="sidebar">

            <div className="brand">
                <div className="brand-icon">
                    <Sprout size={27} />
                </div>

                <div>
                    <h2>evolve<span>.</span></h2>
                    <small>MEU ANO • 2027</small>
                </div>
            </div>

            <span className="menu-title">PLANEJAMENTO</span>

            <nav className="sidebar-menu">
                {menuItems.map(({ id, label, icon: Icon }) => (
                    <button
                        key={id}
                        className={`menu-item ${activePage === id ? 'active' : ''}`}
                        onClick={() => setActivePage(id)}
                    >
                        <Icon size={20} />
                        <span>{label}</span>
                    </button>
                ))}
            </nav>

            <div className="sidebar-footer">
                <strong>Jornada de 2027</strong>
                <p>Um dia de cada vez.</p>
            </div>

        </aside>
    );
}