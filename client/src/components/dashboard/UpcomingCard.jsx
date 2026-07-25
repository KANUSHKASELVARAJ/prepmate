import { useEffect, useState } from "react";
import {
  FaCalendarAlt,
  FaBriefcase,
  FaBookOpen,
  FaTrash,
  FaPlus,
} from "react-icons/fa";

import {
  getEvents,
  addEvent,
  deleteEvent,
} from "../../services/eventService";

function UpcomingCard() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    title: "",
    date: "",
    type: "Reminder",
  });

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await getEvents();
      setEvents(res.data.events);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async () => {
    if (!formData.title || !formData.date) return;

    try {
      await addEvent(formData);

      setFormData({
        title: "",
        date: "",
        type: "Reminder",
      });

      fetchEvents();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteEvent(id);
      fetchEvents();
    } catch (err) {
      console.error(err);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case "Contest":
        return <FaCalendarAlt />;
      case "Interview":
        return <FaBriefcase />;
      case "Revision":
        return <FaBookOpen />;
      default:
        return <FaCalendarAlt />;
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="text-2xl font-bold text-white">
        Upcoming Schedule
      </h2>

      <p className="mt-2 text-gray-400">
        Manage your upcoming preparation.
      </p>

      {/* Add Event */}

      <div className="mt-6 space-y-3">

        <input
          type="text"
          placeholder="Event Title"
          value={formData.title}
          onChange={(e) =>
            setFormData({
              ...formData,
              title: e.target.value,
            })
          }
          className="w-full rounded-xl bg-white/10 p-3 text-white outline-none"
        />

        <input
          type="date"
          value={formData.date}
          onChange={(e) =>
            setFormData({
              ...formData,
              date: e.target.value,
            })
          }
          className="w-full rounded-xl bg-white/10 p-3 text-white outline-none"
        />

        <select
          value={formData.type}
          onChange={(e) =>
            setFormData({
              ...formData,
              type: e.target.value,
            })
          }
          className="w-full rounded-xl bg-white/10 p-3 text-white outline-none"
        >
          <option className="text-black">Reminder</option>
          <option className="text-black">Contest</option>
          <option className="text-black">Interview</option>
          <option className="text-black">Revision</option>
        </select>

        <button
          onClick={handleAdd}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-pink-500 py-3 font-semibold text-white hover:bg-pink-600"
        >
          <FaPlus />
          Add Event
        </button>

      </div>

      {/* Events */}

      <div className="mt-8 space-y-4">

        {loading ? (
          <p className="text-gray-400">
            Loading...
          </p>
        ) : events.length === 0 ? (
          <p className="text-gray-400">
            No upcoming events.
          </p>
        ) : (
          events.map((event) => (
            <div
              key={event._id}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4"
            >
              <div className="flex items-center gap-4">

                <div className="rounded-xl bg-white/10 p-3 text-pink-400 text-xl">
                  {getIcon(event.type)}
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    {event.title}
                  </h3>

                  <p className="text-sm text-gray-400">
                    {new Date(event.date).toLocaleDateString()}
                  </p>

                  <p className="text-xs text-pink-300">
                    {event.type}
                  </p>
                </div>

              </div>

              <button
                onClick={() => handleDelete(event._id)}
                className="text-red-400 hover:text-red-500"
              >
                <FaTrash />
              </button>

            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default UpcomingCard;