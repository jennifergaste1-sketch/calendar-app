import React, { useState, useEffect } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

// Couleurs par personne
const people = {
  Mamoon: "bg-cyan-300",
  Maman: "bg-green-300",
  Kimia: "bg-purple-300",
  Eli: "bg-yellow-300",
};

// Générer les jours d’un mois
const generateDays = (year, month) => {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];

  for (let i = 0; i < (firstDay === 0 ? 6 : firstDay - 1); i++) {
    days.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(d);
  }
  return days;
};

const App = () => {
  const [events, setEvents] = useState([]);
  const [selectedDay, setSelectedDay] = useState(null);
  const [form, setForm] = useState({ person: "Mamoon", text: "" });
  const [editingEvent, setEditingEvent] = useState(null);

  const year = 2025;
  const month = 9; // septembre
  const days = generateDays(year, month);

  const eventsRef = collection(db, "events");

  // Charger les rendez-vous depuis Firestore
  useEffect(() => {
    const fetchEvents = async () => {
      const snapshot = await getDocs(eventsRef);
      const loaded = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setEvents(loaded);
    };
    fetchEvents();
  }, []);

  // Ajouter
  const addEvent = async () => {
    if (!form.text || !selectedDay) return;
    const newEvent = { ...form, day: selectedDay };
    const docRef = await addDoc(eventsRef, newEvent);
    setEvents([...events, { id: docRef.id, ...newEvent }]);
    setForm({ person: "Mamoon", text: "" });
    setSelectedDay(null);
  };

  // Supprimer
  const deleteEvent = async (id) => {
    await deleteDoc(doc(db, "events", id));
    setEvents(events.filter((ev) => ev.id !== id));
    setEditingEvent(null);
  };

  // Modifier
  const saveEdit = async () => {
    if (!editingEvent) return;
    const updated = { ...editingEvent, person: form.person, text: form.text };
    await updateDoc(doc(db, "events", editingEvent.id), updated);
    setEvents(events.map((ev) => (ev.id === editingEvent.id ? updated : ev)));
    setEditingEvent(null);
    setForm({ person: "Mamoon", text: "" });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">
        📅 Calendrier familial - Septembre 2025
      </h1>

      <div className="grid grid-cols-7 gap-2 mb-6">
        {["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dima"].map((d) => (
          <div key={d} className="font-semibold text-center">{d}</div>
        ))}
        {days.map((day, i) => (
          <div
            key={i}
            className="border rounded-lg min-h-[80px] p-1 flex flex-col"
            onClick={() => day && setSelectedDay(day)}
          >
            {day && <span className="font-bold text-sm">{day}</span>}
            {events
              .filter((ev) => ev.day === day)
              .map((ev) => (
                <div
                  key={ev.id}
                  className={`${people[ev.person]} text-xs rounded p-1 mt-1 cursor-pointer`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditingEvent(ev);
                    setForm({ person: ev.person, text: ev.text });
                  }}
                >
                  {ev.person}: {ev.text}
                </div>
              ))}
          </div>
        ))}
      </div>

      {selectedDay && !editingEvent && (
        <div className="p-4 border rounded-lg shadow-md">
          <h2 className="text-lg font-bold mb-2">
            Ajouter un rendez-vous le {selectedDay} septembre
          </h2>
          <select
            className="border p-2 mr-2"
            value={form.person}
            onChange={(e) => setForm({ ...form, person: e.target.value })}
          >
            {Object.keys(people).map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Rendez-vous"
            className="border p-2 mr-2"
            value={form.text}
            onChange={(e) => setForm({ ...form, text: e.target.value })}
          />
          <button onClick={addEvent} className="bg-blue-500 text-white px-3 py-2 rounded">
            + Ajouter
          </button>
        </div>
      )}

      {editingEvent && (
        <div className="p-4 border rounded-lg shadow-md">
          <h2 className="text-lg font-bold mb-2">
            Modifier le rendez-vous du {editingEvent.day} septembre
          </h2>
          <select
            className="border p-2 mr-2"
            value={form.person}
            onChange={(e) => setForm({ ...form, person: e.target.value })}
          >
            {Object.keys(people).map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Rendez-vous"
            className="border p-2 mr-2"
            value={form.text}
            onChange={(e) => setForm({ ...form, text: e.target.value })}
          />
          <button onClick={saveEdit} className="bg-green-500 text-white px-3 py-2 rounded mr-2">
            💾 Sauvegarder
          </button>
          <button onClick={() => deleteEvent(editingEvent.id)} className="bg-red-500 text-white px-3 py-2 rounded">
            🗑 Supprimer
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
