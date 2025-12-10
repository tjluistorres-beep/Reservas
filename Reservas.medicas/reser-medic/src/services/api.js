// src/services/api.js
// Mock integrado para que la aplicación funcione sin backend.
// Mantén las mismas funciones que usa el frontend: login, getAppointments, create/update/delete.

let nextId = 100;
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

function delay(ms = 300) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export const api = {
  // Login mock: acepta user@demo.com / demo123
  login: async (email, password) => {
    await delay();
    if (email === "user@demo.com" && password === "demo123") {
      return {
        token: "fake-token-123",
        user: { name: "Usuario Demo", email }
      };
    }
    // mismo formato de error que el frontend espera
    throw { error: "Credenciales incorrectas" };
  },

  // Obtener citas
  getAppointments: async () => {
    await delay();
    // Devuelve copia para evitar mutaciones fuera
    return appointments.map(a => ({ ...a }));
  },

  // Crear cita
  createAppointment: async (payload) => {
    await delay();
    const newAppt = {
      id: `a${nextId++}`,
      patient: payload.patient || 'Sin nombre',
      date: payload.date || '',
      time: payload.time || '',
      doctor: payload.doctor || '',
      notes: payload.notes || ''
    };
    appointments.push(newAppt);
    return newAppt;
  },

  // Editar cita
  updateAppointment: async (id, payload) => {
    await delay();
    const idx = appointments.findIndex(a => a.id === id);
    if (idx === -1) throw { error: 'Cita no encontrada' };
    appointments[idx] = { ...appointments[idx], ...payload };
    return { ...appointments[idx] };
  },

  // Eliminar cita
  deleteAppointment: async (id) => {
    await delay();
    const idx = appointments.findIndex(a => a.id === id);
    if (idx === -1) throw { error: 'Cita no encontrada' };
    const removed = appointments.splice(idx, 1);
    return { success: true, removed: removed[0] };
  }
};


