// server/index.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { nanoid } = require('nanoid');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(bodyParser.json());

// Datos en memoria (demo)
let appointments = [
  {
    id: 'a1',
    patient: 'María Pérez',
    date: '2025-12-15',
    time: '10:00',
    doctor: 'Dr. Gómez',
    notes: 'Consulta general'
  },
  {
    id: 'a2',
    patient: 'Juan López',
    date: '2025-12-20',
    time: '14:30',
    doctor: 'Dra. Ramírez',
    notes: 'Control'
  }
];

// Login simple (demo)
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  // credenciales demo
  if (email === 'user@demo.com' && password === 'demo123') {
    return res.json({ token: 'demo-token-123', user: { name: 'Usuario Demo', email } });
  }
  return res.status(401).json({ error: 'Credenciales inválidas' });
});

// Obtener citas
app.get('/api/appointments', (req, res) => {
  res.json(appointments);
});

// Crear cita
app.post('/api/appointments', (req, res) => {
  const { patient, date, time, doctor, notes } = req.body;
  if (!patient || !date || !time) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }
  const newAppt = { id: nanoid(8), patient, date, time, doctor: doctor || '', notes: notes || '' };
  appointments.push(newAppt);
  res.status(201).json(newAppt);
});

// Editar cita
app.put('/api/appointments/:id', (req, res) => {
  const { id } = req.params;
  const idx = appointments.findIndex(a => a.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Cita no encontrada' });
  const { patient, date, time, doctor, notes } = req.body;
  appointments[idx] = { ...appointments[idx], patient, date, time, doctor, notes };
  res.json(appointments[idx]);
});

// Eliminar cita
app.delete('/api/appointments/:id', (req, res) => {
  const { id } = req.params;
  const idx = appointments.findIndex(a => a.id === id);
  if (idx === -1) return res.status(404).json({ error: 'Cita no encontrada' });
  const removed = appointments.splice(idx, 1);
  res.json({ success: true, removed: removed[0] });
});

app.listen(PORT, () => {
  console.log(`Mock API server running on http://localhost:${PORT}`);
});
