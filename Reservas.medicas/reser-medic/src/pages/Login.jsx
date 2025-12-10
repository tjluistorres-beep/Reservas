import React, { useState } from "react";
import "../styles/login.css";
import doctorImg from "../assets/doctor-login.jpg";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("cabril3009@gmail.com");
  const [password, setPassword] = useState("123456");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === "cabril3009@gmail.com" && password === "123456") {
      onLogin("fake_token_123", { name: "Usuario Hospital", email });
    } else {
      alert("Credenciales incorrectas");
    }
  };

  return (
    <div className="login-container">

      {/* TÍTULO ANIMADO CON DEGRADADO */}
      <h1 className="login-title">Reservas Médicas</h1>

      <div className="login-card">

        {/* Imagen izquierda */}
        <div className="login-image">
          <img src={doctorImg} alt="Doctor login" />
        </div>

        {/* Formulario */}
        <div className="login-form">
          <h2 className="form-title">Iniciar sesión</h2>

          <form onSubmit={handleSubmit}>
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit" className="btn-login">Ingresar</button>
          </form>

          <p className="demo">
            Credenciales:  
            <strong> cabril3009@gmail.com / 123456</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
