'use client'; // // Markiert diese Datei als Client Component, damit React Hooks verwendet werden können

import React, { useState } from 'react'; // // Importiert React und den useState Hook
import { useRouter } from 'next/navigation'; // // Importiert den Next.js Router Hook, um Seitenwechsel auszulösen
import { apiPost } from '@/lib/apiClient'; // // Importiert die Hilfsfunktion, um HTTP POST Requests an das Backend zu schicken

type LoginResponse = {
  // // Definiert den Typ für die Antwort des Login Endpoints
  accessToken: string; // // Erwartet ein Feld accessToken, das den JWT Token enthält
};

export default function LoginPage() {
  // // Definiert die LoginPage Komponente als Standardexport

  const router = useRouter(); // // Initialisiert den Router, um nach erfolgreichem Login zu navigieren

  const [loginEmail, setLoginEmail] = useState(''); // // State-Variable für das Email-Feld im Login-Formular
  const [loginPassword, setLoginPassword] = useState(''); // // State-Variable für das Passwort-Feld im Login-Formular
  const [isLoginLoading, setIsLoginLoading] = useState(false); // // State-Variable für den Ladezustand beim Login
  const [loginErrorMessage, setLoginErrorMessage] = useState<string | null>(null); // // State-Variable für Fehlermeldungen beim Login

  const [registerName, setRegisterName] = useState(''); // // State-Variable für das Name-Feld im Registrierungsformular
  const [registerEmail, setRegisterEmail] = useState(''); // // State-Variable für das Email-Feld im Registrierungsformular
  const [registerPassword, setRegisterPassword] = useState(''); // // State-Variable für das Passwort-Feld im Registrierungsformular
  const [isRegisterLoading, setIsRegisterLoading] = useState(false); // // State-Variable für den Ladezustand bei der Registrierung
  const [registerErrorMessage, setRegisterErrorMessage] = useState<string | null>(null); // // State-Variable für Fehlermeldungen bei der Registrierung
  const [registerSuccessMessage, setRegisterSuccessMessage] = useState<string | null>(null); // // State-Variable für Erfolgsmeldungen nach erfolgreicher Registrierung

  async function handleLogin(event: React.FormEvent<HTMLFormElement>) {
    // // Definiert eine asynchrone Funktion, die beim Absenden des Login-Formulars ausgeführt wird
    event.preventDefault(); // // Verhindert den Standard-Submit des Browsers, der die Seite neu laden würde
    setLoginErrorMessage(null); // // Löscht eine eventuell vorhandene Fehlermeldung vom vorherigen Versuch
    setIsLoginLoading(true); // // Setzt den Ladezustand auf true, damit z. B. der Button deaktiviert werden kann

    try {
      const data = (await apiPost('/auth/login', {
        // // Sendet einen POST Request an den Login-Endpunkt des Backends
        email: loginEmail, // // Übergibt die im Formular eingegebene Email
        password: loginPassword, // // Übergibt das im Formular eingegebene Passwort
      })) as LoginResponse; // // Erwartet eine Antwort, die dem Typ LoginResponse entspricht

      localStorage.setItem('accessToken', data.accessToken); // // Speichert den erhaltenen JWT Token im localStorage des Browsers

      router.push('/products'); // // Navigiert nach erfolgreichem Login auf die Produktseite
    } catch (error) {
      // // Wird ausgeführt, wenn beim Login ein Fehler auftritt
      console.error(error); // // Gibt den Fehler zur Diagnose in der Browserkonsole aus
      setLoginErrorMessage('Login failed. Please check your email and password.'); // // Setzt eine verständliche Fehlermeldung für den Benutzer
    } finally {
      setIsLoginLoading(false); // // Setzt den Ladezustand am Ende wieder auf false, egal ob Erfolg oder Fehler
    }
  }

  async function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    // // Definiert eine asynchrone Funktion, die beim Absenden des Registrierungsformulars ausgeführt wird
    event.preventDefault(); // // Verhindert den Standardformularsubmit
    setRegisterErrorMessage(null); // // Löscht eine eventuell vorhandene Fehlermeldung
    setRegisterSuccessMessage(null); // // Löscht eine eventuell vorhandene Erfolgsmeldung
    setIsRegisterLoading(true); // // Setzt den Ladezustand für die Registrierung auf true

    try {
      await apiPost('/customers', {
        // // Sendet einen POST Request an den Kunden-Endpunkt, um einen neuen Benutzer zu registrieren
        name: registerName, // // Übergibt den im Formular eingegebenen Namen
        email: registerEmail, // // Übergibt die im Formular eingegebene Email
        password: registerPassword, // // Übergibt das im Formular eingegebene Passwort
      }); // // Erwartet, dass das Backend den neuen Kunden erstellt

      setRegisterSuccessMessage(
        'Account was created successfully. You can now log in with your email and password.',
      ); // // Setzt eine Erfolgsmeldung, um den Benutzer zu informieren

      setRegisterPassword(''); // // Leert das Passwortfeld aus Sicherheitsgründen
      // // Name und Email lassen wir stehen, damit der Benutzer sie beim Login leicht übernehmen kann
    } catch (error) {
      // // Wird ausgeführt, wenn bei der Registrierung ein Fehler auftritt
      console.error(error); // // Gibt den Fehler in der Konsole aus
      setRegisterErrorMessage('Registration failed. Maybe the email is already used.'); // // Setzt eine Fehlermeldung für den Benutzer
    } finally {
      setIsRegisterLoading(false); // // Setzt den Ladezustand wieder auf false
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-4 py-8">
      {/* // Äußerer Container, der die Seite zentriert und einen schwarzen Hintergrund setzt */}
      <div className="grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
        {/* // Grid-Layout, das auf kleinen Bildschirmen eine Spalte und auf mittleren zwei Spalten verwendet */}

        <div className="rounded-xl bg-white p-6 shadow">
          {/* // Linke Karte für das Login-Formular mit weißem Hintergrund und Schatten */}
          <h1 className="mb-4 text-2xl font-bold text-slate-900">
            {/* // Überschrift für den Login-Bereich mit dunkler Schrift */}
            Login
            {/* // Text der Überschrift */}
          </h1>

          {loginErrorMessage && (
            <div className="mb-4 rounded-md bg-red-100 px-3 py-2 text-sm text-red-800">
              {/* // Box zur Anzeige einer Fehlermeldung beim Login */}
              {loginErrorMessage}
              {/* // Textinhalt der Fehlermeldung */}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleLogin}>
            {/* // Formular für den Login, das beim Absenden handleLogin aufruft */}

            <div className="flex flex-col gap-1">
              {/* // Wrapper für das Email-Eingabefeld */}
              <label htmlFor="login-email" className="text-sm font-medium text-slate-800">
                {/* // Label für das Email-Feld mit dunkler Schrift */}
                Email
                {/* // Beschriftungstext */}
              </label>
              <input
                id="login-email"
                type="email"
                className="rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                // // Eingabefeld für die Login-Email mit hellem Hintergrund und dunkler Schrift
                value={loginEmail}
                // // Bindet den Feldwert an die State-Variable loginEmail
                onChange={(event) => setLoginEmail(event.target.value)}
                // // Aktualisiert loginEmail bei jeder Benutzereingabe
                required
                // // Markiert das Feld als Pflichtfeld
              />
            </div>

            <div className="flex flex-col gap-1">
              {/* // Wrapper für das Passwort-Eingabefeld */}
              <label htmlFor="login-password" className="text-sm font-medium text-slate-800">
                {/* // Label für das Passwortfeld */}
                Password
                {/* // Beschriftungstext */}
              </label>
              <input
                id="login-password"
                type="password"
                className="rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                // // Eingabefeld für das Login-Passwort mit hellem Hintergrund und dunkler Schrift
                value={loginPassword}
                // // Bindet den Feldwert an die State-Variable loginPassword
                onChange={(event) => setLoginPassword(event.target.value)}
                // // Aktualisiert loginPassword bei jeder Eingabe
                required
                // // Markiert das Feld als Pflichtfeld
              />
            </div>

            <button
              type="submit"
              disabled={isLoginLoading}
              className="inline-flex w-full items-center justify-center rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
              // // Button zum Absenden des Login-Formulars, deaktiviert während des Ladezustands
            >
              {isLoginLoading ? 'Logging in...' : 'Login'}
              {/* // Ändert den Buttontext abhängig vom Ladezustand */}
            </button>
          </form>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          {/* // Rechte Karte für die Registrierung mit weißem Hintergrund und Schatten */}
          <h2 className="mb-2 text-xl font-bold text-slate-900">
            {/* // Überschrift für den Registrierungsbereich */}
            New here?
            {/* // Text "New here?" */}
          </h2>
          <p className="mb-4 text-sm text-slate-600">
            {/* // Kurzer Erklärungstext unter der Überschrift */}
            Create a new account to manage your products, customers and orders.
            {/* // Beschreibung, wofür der Account gedacht ist */}
          </p>

          {registerErrorMessage && (
            <div className="mb-3 rounded-md bg-red-100 px-3 py-2 text-sm text-red-800">
              {/* // Box zur Anzeige von Fehlermeldungen bei der Registrierung */}
              {registerErrorMessage}
              {/* // Textinhalt der Fehlermeldung */}
            </div>
          )}

          {registerSuccessMessage && (
            <div className="mb-3 rounded-md bg-green-100 px-3 py-2 text-sm text-green-800">
              {/* // Box zur Anzeige einer Erfolgsmeldung nach erfolgreicher Registrierung */}
              {registerSuccessMessage}
              {/* // Textinhalt der Erfolgsmeldung */}
            </div>
          )}

          <form className="space-y-3" onSubmit={handleRegister}>
            {/* // Formular für die Registrierung, das beim Absenden handleRegister aufruft */}

            <div className="flex flex-col gap-1">
              {/* // Wrapper für das Name-Eingabefeld */}
              <label htmlFor="register-name" className="text-sm font-medium text-slate-800">
                {/* // Label für das Name-Feld */}
                Name
                {/* // Beschriftungstext */}
              </label>
              <input
                id="register-name"
                className="rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                // // Eingabefeld für den Namen mit hellem Hintergrund und dunkler Schrift
                value={registerName}
                // // Bindet den Feldwert an die State-Variable registerName
                onChange={(event) => setRegisterName(event.target.value)}
                // // Aktualisiert registerName bei jeder Eingabe
                required
                // // Markiert das Feld als Pflichtfeld
              />
            </div>

            <div className="flex flex-col gap-1">
              {/* // Wrapper für das Email-Eingabefeld der Registrierung */}
              <label htmlFor="register-email" className="text-sm font-medium text-slate-800">
                {/* // Label für das Registrierungs-Email-Feld */}
                Email
                {/* // Beschriftungstext */}
              </label>
              <input
                id="register-email"
                type="email"
                className="rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                // // Eingabefeld für die Registrierungs-Email mit hellem Hintergrund und dunkler Schrift
                value={registerEmail}
                // // Bindet den Feldwert an die State-Variable registerEmail
                onChange={(event) => setRegisterEmail(event.target.value)}
                // // Aktualisiert registerEmail bei jeder Eingabe
                required
                // // Markiert das Feld als Pflichtfeld
              />
            </div>

            <div className="flex flex-col gap-1">
              {/* // Wrapper für das Passwort-Eingabefeld der Registrierung */}
              <label
                htmlFor="register-password"
                className="text-sm font-medium text-slate-800"
              >
                {/* // Label für das Registrierungs-Passwortfeld */}
                Password
                {/* // Beschriftungstext */}
              </label>
              <input
                id="register-password"
                type="password"
                className="rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                // // Eingabefeld für das Registrierungs-Passwort mit hellem Hintergrund und dunkler Schrift
                value={registerPassword}
                // // Bindet den Feldwert an die State-Variable registerPassword
                onChange={(event) => setRegisterPassword(event.target.value)}
                // // Aktualisiert registerPassword bei jeder Eingabe
                required
                // // Markiert das Feld als Pflichtfeld
              />
            </div>

            <button
              type="submit"
              disabled={isRegisterLoading}
              className="inline-flex w-full items-center justify-center rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-300"
              // // Button zum Absenden des Registrierungsformulars, deaktiviert während des Ladezustands
            >
              {isRegisterLoading ? 'Creating account...' : 'Create Account'}
              {/* // Ändert den Buttontext abhängig vom Ladezustand */}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
