// src/Calendar.jsx
import React, { useState, useEffect } from "react";
import { db } from "./firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc
} from "firebase/firestore";

// Couleurs par membre
const members = {
  Mamoon: "pink",
  Maman: "green",
  Kimia: "purple",
  Eli: "yellow"
};

// Génère les jours du mois
function generateMonth(year, month) {
  const firstDay = new Date(year, month, 1).getDay(); // jour de la semaine
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(null); // cases vides
  }

  for (let d = 1; d <= daysInMonth; d++) {
    days.push(d);
  }

  return days;
}

export default function Calendar() {
  const [year, setYear] = useState(2025);
  const [month, setMonth] = useState(8); // Septembre (1 = Janvier, 9 = Septembre)
  const [events, setEvents] = useState([]);
  const [newEvent, setNewEvent] = useState({
    day: "",
    person: "Mamoon",
    text: ""
  });

  const days = generateMonth(year, month);

  // Charger les rendez-vous en direct depuis Firestore
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "events"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setEvents(data);
    });

    return () => unsubscribe();
  }, []);

  // Ajouter un rendez-vous
  const addEvent = async () => {
    if (newEvent.day && newEvent.text) {
      await addDoc(collection(db, "events"), newEvent);
      setNewEvent({ day: "", person: "Mamoon", text: "" });
    }
  };

  // Supprimer un rendez-vous
  const deleteEvent = async (id) => {
    await deleteDoc(doc(db, "events", id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Calendrier familial</h1>

      {/* Formulaire ajout rendez-vous */}
      <div>
        <select
          value={newEvent.day}
          onChange={(e) => setNewEvent({ ...newEvent, day: e.target.value })}
        >
          <option value="">Jour</option>
          {days.map((d, i) =>
            d ? (
              <option key={i} value={d}>
                {d}
              </option>
            ) : null
          )}
        </select>

        <select
          value={newEvent.person}
          onChange={(e) => setNewEvent({ ...newEvent, person: e.target.value })}
        >
          {Object.keys(members).map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Rendez-vous"
          value={newEvent.text}
          onChange={(e) => setNewEvent({ ...newEvent, text: e.target.value })}
        />

        <button onClick={addEvent}>Ajouter</button>
      </div>

      {/* Calendrier */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "5px",
          marginTop: "20px"
        }}
      >
        {days.map((d, i) => (
          <div
            key={i}
            style={{
              border: "1px solid #ccc",
              minHeight: "80px",
              padding: "5px"
            }}
          >
            {d && <strong>{d}</strong>}
            <div>
              {events
                .filter((ev) => ev.day == d)
                .map((ev) => (
                  <div
                    key={ev.id}
                    style={{
                      backgroundColor: members[ev.person],
                      color: "white",
                      margin: "2px",
                      padding: "2px",
                      borderRadius: "4px",
                      fontSize: "12px"
                    }}
                  >
                    {ev.person}: {ev.text}
                    <button
                      onClick={() => deleteEvent(ev.id)}
                      style={{
                        marginLeft: "5px",
                        fontSize: "10px",
                        background: "black",
                        color: "white"
                      }}
                    >
                      X
                    </button>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
