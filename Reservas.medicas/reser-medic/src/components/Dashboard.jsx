// src/components/Dashboard.jsx
import React, { useState, useEffect } from "react";
import "../index.css";

export default function Dashboard({ user, onLogout }) {
  const [citas, setCitas] = useState([
    {
      id: 1,
      paciente: "María Pérez",
      fecha: "2025-12-15",
      hora: "10:00",
      medico: "Dr. Gómez",
      notas: "Consulta general",
    },
    {
      id: 2,
      paciente: "Juan López",
      fecha: "2025-12-20",
      hora: "14:30",
      medico: "Dra. Ramírez",
      notas: "Control",
    },
  ]);

  const [formData, setFormData] = useState({
    paciente: "",
    fecha: "",
    hora: "",
    medico: "",
    notas: "",
  });

  const [editId, setEditId] = useState(null);

  // -----------------------
  // Manejo de formulario
  // -----------------------

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setCitas(
        citas.map((c) => (c.id === editId ? { id: editId, ...formData } : c))
      );
      setEditId(null);
    } else {
      const newCita = { id: Date.now(), ...formData };
      setCitas([...citas, newCita]);
    }

    setFormData({
      paciente: "",
      fecha: "",
      hora: "",
      medico: "",
      notas: "",
    });
  };

  const handleEdit = (cita) => {
    setEditId(cita.id);
    setFormData({ ...cita });
  };

  const handleDelete = (id) => {
    setCitas(citas.filter((c) => c.id !== id));
  };

  // -----------------------
  // Render
  // -----------------------

  return (
    <div className="container">
      {/* ENCABEZADO */}
      <div className="header">
        <div className="user">Panel de usuario - Reservas médicas</div>

        {/* Botón de cerrar sesión FUNCIONAL */}
        <button className="btn btn-secondary" onClick={onLogout}>
          Cerrar sesión
        </button>
      </div>

      {/* FORMULARIO */}
      <h2>Nueva cita</h2>
      <form onSubmit={handleSubmit}>
        <label>Paciente</label>
        <input
          type="text"
          name="paciente"
          value={formData.paciente}
          onChange={handleChange}
          required
        />

        <label>Fecha</label>
        <input
          type="date"
          name="fecha"
          value={formData.fecha}
          onChange={handleChange}
          required
        />

        <label>Hora</label>
        <input
          type="time"
          name="hora"
          value={formData.hora}
          onChange={handleChange}
          required
        />

        <label>Médico</label>
        <input
          type="text"
          name="medico"
          value={formData.medico}
          onChange={handleChange}
          required
        />

        <label>Notas</label>
        <textarea
          name="notas"
          value={formData.notas}
          onChange={handleChange}
        ></textarea>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ marginRight: "10px" }}
        >
          {editId ? "Actualizar" : "Guardar"}
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setEditId(null);
            setFormData({
              paciente: "",
              fecha: "",
              hora: "",
              medico: "",
              notas: "",
            });
          }}
        >
          Cancelar
        </button>
      </form>

      {/* LISTADO */}
      <h2 style={{ marginTop: "35px" }}>Mis citas</h2>

      <table>
        <thead>
          <tr>
            <th>Paciente</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Médico</th>
            <th>Notas</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {citas.map((cita) => (
            <tr key={cita.id}>
              <td>{cita.paciente}</td>
              <td>{cita.fecha}</td>
              <td>{cita.hora}</td>
              <td>{cita.medico}</td>
              <td>{cita.notas}</td>
              <td>
                <button
                  className="btn btn-warning"
                  onClick={() => handleEdit(cita)}
                  style={{ marginRight: "8px" }}
                >
                  Editar
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => handleDelete(cita.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

