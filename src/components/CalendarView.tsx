import React, { useState } from 'react';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, format, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Opportunity } from '../types';

interface CalendarViewProps {
    events: Opportunity[];
}

const CalendarView: React.FC<CalendarViewProps> = ({ events }) => {
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const dateFormat = "d";
    const days = eachDayOfInterval({ start: startDate, end: endDate });

    const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <div className="card" style={{ padding: '1.5rem' }}>
            <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
                <h2 className="text-xl font-bold">{format(currentMonth, 'MMMM yyyy')}</h2>
                <div className="flex-center" style={{ gap: '0.5rem' }}>
                    <button onClick={prevMonth} className="btn btn-ghost btn-sm"><ChevronLeft size={20} /></button>
                    <button onClick={nextMonth} className="btn btn-ghost btn-sm"><ChevronRight size={20} /></button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: '0.5rem', textAlign: 'center' }}>
                {weekDays.map(day => (
                    <div key={day} className="text-sm font-bold text-muted" style={{ padding: '0.5rem' }}>{day}</div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '1px', backgroundColor: 'var(--color-border)', border: '1px solid var(--color-border)' }}>
                {days.map((day) => {
                    const dayEvents = events.filter(e => isSameDay(new Date(e.date), day));

                    return (
                        <div
                            key={day.toString()}
                            style={{
                                backgroundColor: 'white',
                                minHeight: '100px',
                                padding: '0.5rem',
                                color: !isSameMonth(day, monthStart) ? 'var(--color-text-muted)' : 'inherit',
                                opacity: !isSameMonth(day, monthStart) ? 0.5 : 1
                            }}
                        >
                            <div style={{ textAlign: 'right', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                                <span style={{
                                    fontWeight: isSameDay(day, new Date()) ? 'bold' : 'normal',
                                    backgroundColor: isSameDay(day, new Date()) ? 'var(--color-primary)' : 'transparent',
                                    color: isSameDay(day, new Date()) ? 'white' : 'inherit',
                                    borderRadius: '50%',
                                    width: '24px',
                                    height: '24px',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    {format(day, dateFormat)}
                                </span>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                                {dayEvents.map(event => (
                                    <div
                                        key={event.id}
                                        style={{
                                            fontSize: '0.75rem',
                                            backgroundColor: 'var(--color-info-bg)',
                                            color: 'var(--color-info)',
                                            padding: '0.25rem',
                                            borderRadius: 'var(--radius-sm)',
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            cursor: 'pointer'
                                        }}
                                        title={event.title}
                                    >
                                        {event.title}
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CalendarView;
