"use client"; // // Markiert diese Komponente als Client Component, damit Hooks wie useState und useRouter verwendet werden können

import React, { useState } from "react"; // // Importiert React sowie den useState Hook
import { useRouter } from "next/navigation"; // // Importiert den useRouter Hook aus Next, um Navigation auszulösen
import { apiPost } from "@/lib/apiClient"; // // Importiert die öffentliche POST Funktion, um den Login Request zu senden

type LoginResponse = {
  accessToken: string; // // Beschreibt den erwarteten Antworttyp vom Backend mit einem accessToken Feld
};

export default function LoginPage() {
  // // Definiert die LoginPage Komponente als Standardexport

  const router = useRouter(); // // Initialisiert den Router, um nach erfolgreichem Login zu navigieren

  const [email, setEmail] = useState(""); // // State-Variable für das Eingabefeld Email
  const [password, setPassword] = useState(""); // // State-Variable für das Eingabefeld Passwort
  const [isLoading, setIsLoading] = useState(false); // // State-Variable, um den Ladezustand während des Logins zu verfolgen
  const [errorMessage, setErrorMessage] = useState<string | null>(null); // // State-Variable für Fehlermeldungen

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    // // Definiert eine asynchrone Funktion, die beim Absenden des Formulars ausgeführt wird
    event.preventDefault(); // // Verhindert den Standard-Submit, der die Seite neu laden würde
    setErrorMessage(null); // // Löscht eine eventuell vorhandene Fehlermeldung
    setIsLoading(true); // // Setzt den Ladezustand auf true, um beispielsweise Buttons zu deaktivieren

    try {
      const data = (await apiPost("/auth/login", {
        // // Sendet einen POST Request an die Login Route des Backends
        email, // // Übergibt die eingegebene Emailadresse
        password, // // Übergibt das eingegebene Passwort
      })) as LoginResponse; // // Erwartet, dass die Antwort dem Typ LoginResponse entspricht

      localStorage.setItem("accessToken", data.accessToken); // // Speichert den erhaltenen Access Token im localStorage

      router.push("/products"); // // Leitet den Benutzer nach erfolgreichem Login auf die Produktliste weiter
    } catch (error) {
      // // Falls ein Fehler während des Requests auftritt
      console.error(error); // // Gibt den Fehler zur Diagnose in der Browserkonsole aus
      setErrorMessage("Login failed. Please check your email and password."); // // Setzt eine verständliche Fehlermeldung für den Benutzer
    } finally {
      setIsLoading(false); // // Setzt den Ladezustand am Ende wieder auf false, egal ob Erfolg oder Fehler
    }
  }

  return (
    <div className="mx-auto mt-10 max-w-md rounded-xl bg-white p-6 shadow">
      {/* // Container mit maximaler Breite, zentriert, weißem Hintergrund und Schatten */}

      <h1 className="mb-4 text-2xl font-bold">Login</h1>
      {/* // Überschrift für die Login-Seite */}

      {errorMessage && (
        <div className="mb-4 rounded-md bg-red-100 px-3 py-2 text-sm text-red-800">
          {/* // Meldungsbox für Fehlermeldungen mit rotem Hintergrund */}
          {errorMessage}
          {/* // Textinhalt der Fehlermeldung */}
        </div>
      )}

      <form className="space-y-4" onSubmit={handleLogin}>
        {/* // Formular, das die handleLogin Funktion beim Absenden aufruft */}

        <div className="flex flex-col gap-1">
          {/* // Wrapper für das Email-Eingabefeld */}
          <label htmlFor="email" className="text-sm font-medium">
            {/* // Beschriftung für das Email-Feld */}
            Email
            {/* // Beschriftungstext */}
          </label>
          <input
            id="email"
            type="email"
            className="rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            // // Eingabefeld für die Emailadresse mit Tailwind Styles
            value={email}
            // // Wert dieses Feldes wird an die State-Variable email gebunden
            onChange={(event) => setEmail(event.target.value)}
            // // Aktualisiert die State-Variable email bei jeder Eingabe
            required
            // // Markiert das Feld als Pflichtfeld
          />
        </div>

        <div className="flex flex-col gap-1">
          {/* // Wrapper für das Passwort-Eingabefeld */}
          <label htmlFor="password" className="text-sm font-medium">
            {/* // Beschriftung für das Passwortfeld */}
            Password
            {/* // Beschriftungstext */}
          </label>
          <input
            id="password"
            type="password"
            className="rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            // // Eingabefeld für das Passwort mit Tailwind Styles
            value={password}
            // // Wert dieses Feldes wird an die State-Variable password gebunden
            onChange={(event) => setPassword(event.target.value)}
            // // Aktualisiert die State-Variable password bei jeder Eingabe
            required
            // // Markiert das Feld als Pflichtfeld
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex w-full items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          // // Button zum Absenden des Formulars mit Tailwind Styles; deaktiviert während des Ladens
        >
          {isLoading ? "Logging in..." : "Login"}
          {/* // Buttontext ändert sich abhängig vom Ladezustand */}
        </button>
      </form>
    </div>
  );
}
