import { CalendarDays, ChevronRight } from "lucide-react";


export default function Header({ title }) {
    return (
       <header className="header">
        <div className="breadcrumb">
            <span>Meu planejamento</span>
            <ChevronRight size={16} />

            <strong>
                {title}
            </strong>
        </div>

        <div className="year-badge">
            <CalendarDays size={18} />
            2027
        </div>
       </header>
    )
}

