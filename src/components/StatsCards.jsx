import {
    Flame,
    CheckCircle2,
    BookOpen,
    ChartNoAxesColumnIncreasing
} from 'lucide-react'

export default function StatsCarts({ daysInMonth }) {

    const stats = [
        {
            title: 'Dias ativos',
            value: `0 / ${daysInMonth}`,
            description: 'Neste mês',
            icon: Flame,
            color: 'orange'
        },
        {
            title: 'Atividades feitas',
            value: 0,
            description: 'Neste mês',
            icon: CheckCircle2,
            color: 'green'
        },
        {
            title: 'Livros concluídos',
            value: 0,
            description: 'Em 2027',
            icon: BookOpen,
            color: 'purple'
        },
        {
            title: 'Páginas lidas',
            value: 0,
            description: 'Em 2027',
            icon: ChartNoAxesColumnIncreasing,
            color: 'blue'
        }
    ];

    return (
        <div className='stats-grid'>
            
            {stats.map(({ title, value, description, icon: Icon, color }) => (
                <div className={`stat-card ${color}`} key={title}>

                    <div className="stat-top">

                        <span>
                            {title}
                        </span>

                        <div className={`stat-icon ${color}`}>
                            <Icon size={22} />
                        </div>
                    </div>

                    <h2>
                        {value}
                    </h2>

                    <small>
                        {description}
                    </small>
                </div>
            ))}
        </div>
    )
}