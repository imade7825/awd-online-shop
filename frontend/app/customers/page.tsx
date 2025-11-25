'use client'; // // Markiert die Komponente als Client Component für Hooks

import React, { useEffect, useState } from 'react'; // // Importiert React und die Hooks useEffect und useState
import { apiAuthorizedGet, apiAuthorizedPost } from '@/lib/apiClient'; // // Importiert autorisierte GET und POST Funktionen für Requests mit JWT

type Customer = {
  id: number; // // Definiert die ID des Kunden als Zahl
  name: string; // // Definiert den Namen des Kunden als Text
  email: string; // // Definiert die Emailadresse des Kunden als Text
};

export default function CustomersPage() {
  // // Definiert die CustomersPage Komponente als Standardexport

  const [customers, setCustomers] = useState<Customer[]>([]); // // State-Variable für die Liste der Kunden
  const [name, setName] = useState(''); // // State-Variable für das Eingabefeld Name
  const [email, setEmail] = useState(''); // // State-Variable für das Eingabefeld Email
  const [password, setPassword] = useState(''); // // State-Variable für das Eingabefeld Passwort
  const [isLoading, setIsLoading] = useState(false); // // State-Variable für den Ladezustand
  const [errorMessage, setErrorMessage] = useState<string | null>(null); // // State-Variable für Fehlermeldungen
  const [successMessage, setSuccessMessage] = useState<string | null>(null); // // State-Variable für Erfolgsmeldungen

  useEffect(() => {
    // // useEffect Hook, der beim ersten Rendern ausgeführt wird
    void loadCustomers(); // // Ruft die Funktion zum Laden der Kunden auf, ignoriert das Promise
  }, []); // // Leeres Abhängigkeitsarray sorgt dafür, dass der Effekt nur einmal läuft

  async function loadCustomers() {
    // // Asynchrone Funktion, um die Kundenliste vom Backend zu laden
    try {
      setIsLoading(true); // // Setzt den Ladezustand auf true
      setErrorMessage(null); // // Setzt die Fehlermeldung zurück
      const data = (await apiAuthorizedGet('/customers')) as Customer[]; // // Ruft eine geschützte GET Route /customers auf und erwartet eine Liste von Kunden
      setCustomers(data); // // Speichert die geladenen Kunden im State
    } catch (error) {
      // // Falls ein Fehler beim Laden auftritt
      console.error(error); // // Gibt den Fehler in der Konsole aus
      setErrorMessage('Customers could not be loaded. Are you logged in?'); // // Setzt eine Fehlermeldung
    } finally {
      setIsLoading(false); // // Setzt den Ladezustand wieder auf false
    }
  }

  async function handleCreateCustomer(event: React.FormEvent<HTMLFormElement>) {
    // // Asynchrone Funktion, die beim Absenden des Formulars ausgeführt wird
    event.preventDefault(); // // Verhindert das Standardverhalten des Formulars (Seitenreload)
    setErrorMessage(null); // // Löscht eine eventuell vorhandene Fehlermeldung
    setSuccessMessage(null); // // Löscht eine eventuell vorhandene Erfolgsmeldung

    try {
      setIsLoading(true); // // Setzt den Ladezustand auf true
      const createdCustomer = (await apiAuthorizedPost('/customers', {
        // // Ruft eine autorisierte POST Route /customers auf, um einen neuen Kunden anzulegen
        name, // // Übergibt den eingegebenen Namen
        email, // // Übergibt die eingegebene Emailadresse
        password, // // Übergibt das eingegebene Passwort
      })) as Customer; // // Erwartet, dass die Antwort einem Customer Objekt entspricht (ohne Passwort)

      setCustomers((currentCustomers) => [...currentCustomers, createdCustomer]); // // Hängt den neu erstellten Kunden an die vorhandene Liste an
      setSuccessMessage('Customer was created successfully'); // // Setzt eine Erfolgsmeldung
      setName(''); // // Leert das Name Eingabefeld
      setEmail(''); // // Leert das Email Eingabefeld
      setPassword(''); // // Leert das Passwort Eingabefeld
    } catch (error) {
      // // Wird ausgeführt, wenn beim Erstellen ein Fehler auftritt
      console.error(error); // // Gibt den Fehler in der Konsole aus
      setErrorMessage('Customer could not be created'); // // Setzt eine Fehlermeldung
    } finally {
      setIsLoading(false); // // Setzt den Ladezustand wieder auf false
    }
  }

  return (
    <div className="space-y-6">
      {/* // Wrapper div mit vertikalem Abstand zwischen den Sektionen */}

      <h1 className="text-2xl font-bold">Customers</h1>
      {/* // Überschrift für die Kundenseite */}

      <section className="rounded-xl bg-white p-4 shadow">
        {/* // Sektion für das Formular zum Anlegen eines neuen Kunden */}

        <h2 className="mb-3 text-lg font-semibold">Create New Customer</h2>
        {/* // Überschrift für den Formularbereich */}

        {errorMessage && (
          <div className="mb-3 rounded-md bg-red-100 px-3 py-2 text-sm text-red-800">
            {/* // Fehlermeldungsbox mit rotem Hintergrund */}
            {errorMessage}
            {/* // Textinhalt der Fehlermeldung */}
          </div>
        )}

        {successMessage && (
          <div className="mb-3 rounded-md bg-green-100 px-3 py-2 text-sm text-green-800">
            {/* // Erfolgsmeldungsbox mit grünem Hintergrund */}
            {successMessage}
            {/* // Textinhalt der Erfolgsmeldung */}
          </div>
        )}

        <form className="space-y-3" onSubmit={handleCreateCustomer}>
          {/* // Formular, das beim Absenden handleCreateCustomer ausführt */}

          <div className="flex flex-col gap-1">
            {/* // Wrapper für das Name-Eingabefeld */}
            <label htmlFor="name" className="text-sm font-medium">
              {/* // Beschriftung für das Name-Feld */}
              Name
              {/* // Text "Name" */}
            </label>
            <input
              id="name"
              className="rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              // // Textfeld für den Namen mit Tailwind Styles
              value={name}
              // // Wert des Textfelds an die State-Variable name gebunden
              onChange={(event) => setName(event.target.value)}
              // // Aktualisiert die State-Variable name bei jeder Eingabe
              required
              // // Markiert das Feld als Pflichtfeld
            />
          </div>

          <div className="flex flex-col gap-1">
            {/* // Wrapper für das Email-Eingabefeld */}
            <label htmlFor="email" className="text-sm font-medium">
              {/* // Beschriftung für das Email-Feld */}
              Email
              {/* // Text "Email" */}
            </label>
            <input
              id="email"
              type="email"
              className="rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              // // Textfeld für die Emailadresse mit Tailwind Styles
              value={email}
              // // Wert des Textfelds an die State-Variable email gebunden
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
              {/* // Text "Password" */}
            </label>
            <input
              id="password"
              type="password"
              className="rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              // // Textfeld für das Passwort mit Tailwind Styles
              value={password}
              // // Wert des Textfelds an die State-Variable password gebunden
              onChange={(event) => setPassword(event.target.value)}
              // // Aktualisiert die State-Variable password bei jeder Eingabe
              required
              // // Markiert das Feld als Pflichtfeld
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
            // // Button zum Absenden des Formulars, deaktiviert wenn isLoading true ist
          >
            {isLoading ? 'Saving...' : 'Create Customer'}
            {/* // Buttontext abhängig vom Ladezustand */}
          </button>
        </form>
      </section>

      <section className="rounded-xl bg-white p-4 shadow">
        {/* // Sektion für die Liste der Kunden */}

        <div className="mb-3 flex items-center justify-between">
          {/* // Kopfbereich der Sektion mit Titel und Reload Button */}
          <h2 className="text-lg font-semibold">Customer List</h2>
          {/* // Überschrift für die Kundenliste */}
          <button
            type="button"
            onClick={() => void loadCustomers()}
            disabled={isLoading}
            className="text-sm font-medium text-blue-600 hover:text-blue-800 disabled:text-slate-400"
            // // Button zum erneuten Laden der Kundenliste
          >
            Reload
            {/* // Buttonbeschriftung */}
          </button>
        </div>

        {isLoading && (
          <p className="text-sm text-slate-500">Loading...</p>
          // // Zeigt eine Ladeanzeige an, wenn Daten geladen werden
        )}

        {!isLoading && customers.length === 0 && (
          <p className="text-sm text-slate-500">No customers found.</p>
          // // Zeigt eine Nachricht an, wenn keine Kunden vorhanden sind
        )}

        <ul className="divide-y divide-slate-200">
          {/* // Liste der Kunden, getrennt durch horizontale Linien */}
          {customers.map((customer) => (
            <li key={customer.id} className="py-3">
              {/* // Ein Listeneintrag pro Kunde */}
              <div className="text-sm font-semibold">{customer.name}</div>
              {/* // Zeigt den Namen des Kunden fett an */}
              <div className="text-xs text-slate-500">{customer.email}</div>
              {/* // Zeigt die Emailadresse des Kunden in kleiner, grauer Schrift an */}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
