"use client";

import { useState } from "react";

export default function Contacto() {
    const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Formulario enviado!");
    };

    return (
        <section className="max-w-xl mx-auto">
            <h2 className="text-3xl font-semibold text-blue-600 mb-4">
                Contactame
            </h2>
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow p-6 rounded-lg space-y-4"
            >
                <input
                    type="text"
                    name="nombre"
                    placeholder="Tu nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                />

                <input
                    type="email"
                    name="name"
                    placeholder="Tu correo"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    required
                />

                <textarea
                    name="mensaje"
                    placeholder="Escribe tu mensaje"
                    value={form.mensaje}
                    onChange={handleChange}
                    className="w-full p-2 border rounded"
                    rows={4}
                    required
                />

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Enviar
                </button>
            </form>
        </section>
    );
}