import { useState } from "react";

import StatsCards from '../components/StatsCards';
import Calendar from '../components/Calendar'
import DayDetails from '../components/DayDetails'

const months = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
]

export default function Dashboard() {
    const [month, setMonth] = useState(0);
    const [selectedDay, setSelectedDay] = useState(1);

    const daysInMonth = new Date(2027, month + 1, 0).getDate();

    return (
        <section className="dashboard">
           <div className="dashboard-heading">
             <div className="welcome">

                <span className="eyebrow">
                    MEU ANO, MINHAS ESCOLHAS
                </span>

                <h1>
                    Planeje, Pratique.
                    <span>Evolua</span>
                </h1>

                <p>Acompanhe sua rotina, cultive bons hábitos e avance rumo aos seus objetivos.</p>
            </div>

            <div className="period-filter">
                <label htmlFor="month">PERÍODO</label>

                <select 
                    id="month"
                    value={month}
                    onChange={event => {
                        setMonth(Number(event.target.value));
                        setSelectedDay(1)
                    }}
                >
                    {months.map((name, index) => (
                        <option key={index} value={index}>
                            {name} de 2027
                        </option>
                    ))}
                </select>
            </div>
           </div>

           <StatsCards daysInMonth={daysInMonth} />

           <div className="dashboard-grid">

          <Calendar
            month={month}
            setMonth={setMonth}
            selectedDay={selectedDay}
            setSelectedDay={setSelectedDay}
          />

          <DayDetails
            month={month}
            selectedDay={selectedDay}
          />
           </div>
        </section>
    )
}