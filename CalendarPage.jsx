

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";

export default function CalendarPage() {

  const events = [
    {
      title: "Investor Meeting",
      date: "2026-05-20",
    },
    {
      title: "Startup Pitch",
      date: "2026-05-22",
    },
  ];

  return (
    <div className="p-5">

      <h1 className="text-2xl font-bold mb-4">
        Meeting Calendar
      </h1>

      <FullCalendar
        plugins={[
          dayGridPlugin,
          timeGridPlugin,
          interactionPlugin,
        ]}

        initialView="dayGridMonth"

        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}

        events={events}

        editable={true}
        selectable={true}

        eventColor="#2563eb"

        height="650px"

        eventTimeFormat={{
          hour: "numeric",
          minute: "2-digit",
          meridiem: "short",
        }}
      />

    </div>
  );
}