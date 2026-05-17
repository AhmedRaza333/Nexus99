import React, { useState } from 'react';

interface EventItem {
  id: number;
  status: string;
}

export default function Dashboard() {
  const [events, setEvents] = useState<EventItem[]>([]);

  const handleAddSlot = () => {
    const newEvent: EventItem = {
      id: Date.now(),
      status: "pending",
    };

    setEvents((prev) => [...prev, newEvent]);
  };

  const updateStatus = (id: number, newStatus: string) => {
    const updatedEvents = events.map((item: EventItem) => {
      if (item.id === id) {
        return {
          ...item,
          status: newStatus,
        };
      }
      return item;
    });

    setEvents(updatedEvents);
  };

  const pendingRequests = events.filter((item: EventItem) => item.status === "pending");
  const approvedEvents = events.filter((item: EventItem) => item.status === "approved");

  return (
    <div>
      {/* Return logic here */}
    </div>
  );
}