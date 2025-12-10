// src/components/AppointmentForm.jsx
import React, { useState, useEffect } from 'react';

export default function AppointmentForm({ initial = {}, onCancel, onSave }) {
  const [patient, setPatient] = useState(initial.patient || '');
  const [date, setDate] = useState(initial.date || '');
  const [time, setTime] = useState(initial.time || '');
  const [doctor, setDoctor] = useState(initial.doctor || '');
  const [notes, setNotes] = useState(initial.notes || '');
  const [error, setError] = useState('');

  useEffect(() => {
    setPatient(initial.patient || '');
    setDate(initial.date || '');
    setTime(initial.time || '');
    setDoctor(initial.doctor || '');
    setNotes(initial.notes || '');
  }, [initial]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!patient || !date || !time) {
      setError('Paciente, fecha y hora son obligatorios');
      return;
    }
    onSave({ patient, date, time, doctor, notes });
  }

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #eee', padding: 12, borderRadius: 6 }}>
      <div>
        <label>Paciente</label><br />
        <input value={patient} onChange={e=>setPatient(e.target.value)} />
      </div>
      <div>
        <label>Fecha</label><br />
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
      </div>
      <div>
        <label>Hora</label><br />
        <input type="time" value={time} onChange={e=>setTime(e.target.value)} />
      </div>
      <div>
        <label>Médico</label><br />
        <input value={doctor} onChange={e=>setDoctor(e.target.value)} />
      </div>
      <div>
        <label>Notas</label><br />
        <textarea value={notes} onChange={e=>setNotes(e.target.value)} />
      </div>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <div style={{ marginTop: 8 }}>
        <button type="submit">Guardar</button>{' '}
        <button type="button" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
}
