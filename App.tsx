import React, { useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

const CalendarPage: React.FC = () => {
  const [events] = useState([
    { id: '1', title: 'Investor Meeting', start: '2026-05-20T10:00:00', backgroundColor: '#3b82f6' },
    { id: '2', title: 'Startup Pitch', start: '2026-05-22T14:30:00', backgroundColor: '#10b981' }
  ]);

  const handleDateSelect = (selectInfo: any) => {
    const title = prompt('Enter Meeting Title:');
    const calendarApi = selectInfo.view.calendar;
    calendarApi.unselect();

    if (title) {
      calendarApi.addEvent({
        id: String(Date.now()),
        title,
        start: selectInfo.startStr,
        end: selectInfo.endStr,
        allDay: selectInfo.allDay
      });
    }
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
      <div className="max-w-full mx-auto bg-white p-4 sm:p-8 rounded-xl shadow-lg">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Meeting Scheduler</h1>
          <p className="text-sm text-gray-500">Milestone 2: Scheduling & Setup</p>
        </div>

        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          headerToolbar={{
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek'
          }}
          initialView="dayGridMonth"
          editable={true}
          selectable={true}
          selectMirror={true}
          dayMaxEvents={true}
          initialEvents={events}
          select={handleDateSelect}
          height="75vh"
        />
      </div>
    </div>
  );
};

export default CalendarPage;