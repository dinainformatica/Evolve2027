import {
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    Section
} from 'lucide-react';

import { activities } from '../data/activities'

const months = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Jullho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

const weekdays = [
    'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'
];

export default function Calendar({
    month,
    setMonth,
    selectedDay,
    setSelectedDay,
    records = {}
}) {

    const year = 2027;

    const firstDay = (new Date(year, month, 1).getDay() + 6) % 7;

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const totalCells = Math.ceil((firstDay + daysInMonth) / 7) * 7;

    const calendarDays = Array.from(
        { length: totalCells },
        (_, index) => index - firstDay + 1
    );

    function changeMonth(direction) {
        const nextMonth = month + direction;

        if(nextMonth >= 0 && nextMonth <= 11) {
            setMonth(nextMonth);
            setSelectedDay(1);
        }
    }

    return (
        <section className='panel calendar-panel'>

            <div className="calendar-header">

                <div>
                    <h2>
                        <CalendarDays size={21} />
                        Calendário
                    </h2>

                    <p>Selecione um dia para visualizar sua rotina.</p>
            
                </div>

                <div className="month-controls">

                    <button
                        onClick={() => changeMonth(-1)}
                        disabled={month === 0}
                        aria-label='Mês anterior'
                    >
                        <ChevronLeft size={20} />
                    </button>

                    <strong>
                        {months[month]} {year}
                    </strong>

                    <button
                        onClick={() => changeMonth(1)}
                        disabled={month === 11}
                        aria-label='Próximo mês'
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div className="calendar-grid">
                {weekdays.map(day => (
                    <div className="weekday" key={day}>
                        {day}
                    </div>
                ))}

                {calendarDays.map((day, index) => {
                    if(day < 1 || day > daysInMonth) {
                        return (
                            <div className='calendar-day empty' key={index} />
                        );
                    }

                    const dateKey = `2027-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

                    const dayActivities = records[dateKey] || [];

                    const isActive = dayActivities.length > 0;

                    return (
                        <button
                            key={index}
                            className={`calendar-day ${
                                selectedDay ===  day ? 'selected' : ''}
                                ${isActive ? 'has-activity' : ''}
                            `}
                            onClick={() => setSelectedDay(day)}
                        >
                            <div className="calendar-day-header">

                                <span>
                                {day}
                            </span>

                            {isActive && <div className='active-dot' />}

                            </div>

                            <div className="calendar-activities">

                                {activities.filter(activity => dayActivities.includes(activity.id))
                                .map(({id, icon: Icon, color, name }) => (

                                    <div
                                        key={id}
                                        className={`calendar-activity-icon ${color}`}
                                        title={name}
                                    >
                                        <Icon size={14} />
                                    </div>
                                ))}
                                
                            </div>
                        </button>
                    )
                })}
            </div>

            <div className="calendar-legend">

                <span>
                    <i className='legend-color active'></i>
                    Dia ativo
                </span>

                <span>
                    <i className="legend-color inactive"></i>
                    Sem registro
                </span>

                <span>
                    <i className="legend-color selected"></i>
                    Selecionado
                </span>
            </div>
        </section>
    )
}