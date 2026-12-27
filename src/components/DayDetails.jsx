import { ClipboardList } from "lucide-react";

export default function DayDetails({ month, selectedDay }) {

    const date = new Date(2027, month, selectedDay);

    const formattedDate = date.toLocaleDateString(
        'pt-BR',
        {
            weekday: 'long',
            day: 'numeric',
            month: 'long'
        }
    );

    return (
        <section className="panel day-details">

            <span className="eyebrow">
                MINHA ROTNA
            </span>

            <h2 className="selected-date">
                {formattedDate}
            </h2>

            <p>O que você realizou nesse dia!</p>

            <div className="daily-progress">

                <div className="progress-header">
                    <strong>Atividades concluídas</strong>
                    <span>0%</span>
                </div>

                <div className="progress-track">

                    <div className="progress-fill" style={{ width: '0%' }} />
            
                </div>
            </div>

            <div className="empty-activities">
                <ClipboardList size={36} />

                <h3>Nenhum atividade registrada</h3>

                <p>Suas atividades diárias aparecerão aqui.</p>
            </div>

        </section>
    )
}