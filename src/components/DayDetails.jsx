import { Check } from "lucide-react";
import { activities } from '../data/activities'

export default function DayDetails({
    month,
    selectedDay,
    completedActivities,
    onToggleActivity
}) {

    const date = new Date(2027, month, selectedDay);

    const formattedDate = date.toLocaleDateString(
        'pt-BR',
        {
            weekday: 'long',
            day: 'numeric',
            month: 'long'
        }
    );

    const progress = Math.round(
        (completedActivities.length / activities.length) * 100
    );

    return (
        <section className="panel day-details">

            <span className="eyebrow">
                MINHA ROTNA
            </span>

            <h2 className="selected-date">
                {formattedDate}
            </h2>

            <p>O que você realizou nesse dia?</p>

            <div className="daily-progress">

                <div className="progress-header">
                    {completedActivities.length} de {activities.length} atividades
                    <span>
                        {progress}
                    </span>
                </div>

                <div className="progress-track">

                    <div className="progress-fill" style={{ width: `${progress}%` }} />

                </div>
            </div>

            <div className="activity-list">


                {activities.map(({
                    id,
                    name,
                    icon: Icon,
                    color
                }) => {
                    const completed = completedActivities.includes(id);

                    return (
                        <button
                            key={id}
                            className={`activity-item ${completed ? 'completed' : ''}`}
                            onClick={() => onToggleActivity(id)}
                            aria-pressed={completed}
                        >

                            <div className={`activity-icon ${color}`}>
                                <Icon size={20} />
                            </div>

                            <span className="activity-name">
                                {name}
                            </span>

                            <div className="activity-checkbox">
                                {completed && <Check size={16} />}
                            </div>

                        </button>
                    )
                })}
            </div>

        </section>
    )
}