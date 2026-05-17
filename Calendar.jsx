import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid"; // Milestone 2: Availability slots ke liye
import interactionPlugin from "@fullcalendar/interaction";

export default function Calendar({ events }) {
  return (
    <div className="calendar-container">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        
        // Header Setup (Milestone 2: Navigation)
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay"
        }}

        // Features (Milestone 2)
        events={events}           // Confirmed meetings display karega
        editable={true}           // Slots modify karne ke liye
        selectable={true}         // New availability select karne ke liye
        
        // Styling (Milestone 1: Consistent UI)
        eventColor="#2563eb"      // Nexus Theme Blue
        height="650px"
        eventTimeFormat={{
          hour: 'numeric',
          minute: '2-numeric',
          meridiem: 'short'
        }}
      />
    </div>
  );
}