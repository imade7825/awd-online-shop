"use client"; // // Markiert diese Datei als Client Component, damit Hooks wie useState benutzt werden können

import React, { useEffect, useState } from "react"; // // Importiert React und die Hooks useEffect und useState
import {
  apiGet,
  apiAuthorizedPost,
  apiAuthorizedDelete,
} from "@/lib/apiClient"; // // Importiert Hilfsfunktionen für HTTP Requests zum Backend

type Product = {
  id: number; // // Definiert die ID des Produkts als Zahl
  name: string; // // Definiert den Namen des Produkts als Text
  description: string | null; // // Definiert die Beschreibung des Produkts, sie kann auch null sein
  price: number; // // Definiert den Preis des Produkts als Zahl
};

export default function ProductsPage() {
  // // Definiert die Hauptkomponente für die Produktseite

  const [products, setProducts] = useState<Product[]>([]); // // State für die Liste der Produkte
  const [name, setName] = useState(""); // // State für das Eingabefeld Name
  const [description, setDescription] = useState(""); // // State für das Eingabefeld Beschreibung
  const [price, setPrice] = useState(""); // // State für das Eingabefeld Preis (als String für das Formular)
  const [isLoading, setIsLoading] = useState(false); // // State, um zu zeigen, ob gerade geladen wird
  const [errorMessage, setErrorMessage] = useState<string | null>(null); // // State, um Fehlermeldungen anzuzeigen
  const [successMessage, setSuccessMessage] = useState<string | null>(null); // // State, um Erfolgsmeldungen anzuzeigen

  useEffect(() => {
    // // useEffect Hook, der beim ersten Rendern die Produkte lädt
    void loadProducts(); // // Ruft die Funktion loadProducts auf und sorgt dafür, dass Promise ignoriert wird (ohne Fehlermeldung)
  }, []); // // Leeres Array bedeutet, dass dieser Effekt nur einmal nach dem ersten Rendern ausgeführt wird

  async function loadProducts() {
    // // Asynchrone Funktion, um die Produkte vom Backend zu laden
    try {
      setIsLoading(true); // // Setzt den Ladezustand auf true
      setErrorMessage(null); // // Setzt die Fehlermeldung zurück
      const data: Product[] = await apiGet("/products"); // // Ruft die GET Route /products am Backend auf
      setProducts(data); // // Speichert die geladenen Produkte in den State
    } catch (error) {
      // // Falls ein Fehler auftritt, wird dieser Block ausgeführt
      console.error(error); // // Gibt den Fehler in der Konsole aus (für Entwickler)
      setErrorMessage("Products could not be loaded"); // // Setzt eine Fehlermeldung für den Benutzer
    } finally {
      setIsLoading(false); // // Setzt den Ladezustand wieder auf false
    }
  }

  async function handleCreateProduct(event: React.FormEvent<HTMLFormElement>) {
    // // Asynchrone Funktion, die beim Absenden des Formulars aufgerufen wird
    event.preventDefault(); // // Verhindert das Standardverhalten des Formulars (Seitenneuladen)
    setErrorMessage(null); // // Setzt die Fehlermeldung zurück
    setSuccessMessage(null); // // Setzt die Erfolgsmeldung zurück

    const parsedPrice = Number(price); // // Wandelt die Preis-Eingabe von String zu Zahl um
    if (Number.isNaN(parsedPrice)) {
      // // Prüft, ob die Umwandlung fehlgeschlagen ist
      setErrorMessage("Price must be a valid number"); // // Setzt eine Fehlermeldung, wenn der Preis ungültig ist
      return; // // Bricht die Funktion ab
    }

    try {
      setIsLoading(true); // // Setzt den Ladezustand auf true
      const createdProduct = await apiAuthorizedPost("/products", {
        // // Ruft die POST Route /products am Backend auf, gesichert mit JWT
        name, // // Übergibt den Namen des Produkts
        description, // // Übergibt die Beschreibung des Produkts
        price: parsedPrice, // // Übergibt den konvertierten Preis als Zahl
      });

      setSuccessMessage("Product was created successfully"); // // Setzt eine Erfolgsmeldung
      setName(""); // // Leert das Eingabefeld Name
      setDescription(""); // // Leert das Eingabefeld Beschreibung
      setPrice(""); // // Leert das Eingabefeld Preis
      setProducts((currentProducts) => [...currentProducts, createdProduct]); // // Fügt das neue Produkt an die Liste der Produkte an
    } catch (error) {
      // // Wenn ein Fehler beim Erstellen auftritt
      console.error(error); // // Gibt den Fehler in der Konsole aus
      setErrorMessage("Product could not be created. Are you logged in?"); // // Setzt eine Fehlermeldung (Hinweis auf Login)
    } finally {
      setIsLoading(false); // // Setzt den Ladezustand wieder auf false
    }
  }

  async function handleDeleteProduct(productId: number) {
    // // Asynchrone Funktion, um ein Produkt zu löschen
    try {
      setIsLoading(true); // // Setzt den Ladezustand auf true
      setErrorMessage(null); // // Setzt die Fehlermeldung zurück
      setSuccessMessage(null); // // Setzt die Erfolgsmeldung zurück
      await apiAuthorizedDelete(`/products/${productId}`); // // Ruft die DELETE Route /products/:id am Backend auf
      setProducts((currentProducts) =>
        currentProducts.filter((product) => product.id !== productId)
      ); // // Entfernt das gelöschte Produkt aus der Liste im State
      setSuccessMessage("Product was deleted successfully"); // // Setzt eine Erfolgsmeldung
    } catch (error) {
      // // Wird ausgeführt, wenn ein Fehler beim Löschen auftritt
      console.error(error); // // Gibt den Fehler in der Konsole aus
      setErrorMessage("Product could not be deleted"); // // Setzt eine Fehlermeldung
    } finally {
      setIsLoading(false); // // Setzt den Ladezustand wieder auf false
    }
  }

  return (
    <div className="space-y-6 ">
      {/* // Wrapper div mit Abstand zwischen den Elementen */}

      <h1 className="text-2xl font-bold">Products</h1>
      {/* // Überschrift für die Seite */}

      <section className="rounded-xl bg-white p-4 shadow text-slate-900">
        {/* // Sektion für das Formular, mit weißem Hintergrund, abgerundeten Ecken und Schatten */}

        <h2 className="mb-3 text-lg font-semibold text-slate-900">Create New Product</h2>
        {/* // Überschrift für den Formularbereich */}

        {errorMessage && (
          <div className="mb-3 rounded-md bg-red-100 px-3 py-2 text-sm text-red-800">
            {/* // Box für Fehlermeldung mit roter Hintergrundfarbe */}
            {errorMessage}
            {/* // Textinhalt der Fehlermeldung */}
          </div>
        )}

        {successMessage && (
          <div className="mb-3 rounded-md bg-green-100 px-3 py-2 text-sm text-green-800">
            {/* // Box für Erfolgsmeldung mit grüner Hintergrundfarbe */}
            {successMessage}
            {/* // Textinhalt der Erfolgsmeldung */}
          </div>
        )}

        <form className="space-y-3" onSubmit={handleCreateProduct}>
          {/* // Formular für das Erstellen eines neuen Produkts, ruft handleCreateProduct beim Absenden auf */}

          <div className="flex flex-col gap-1">
            {/* // Wrapper für das Name-Eingabefeld */}
            <label className="text-sm font-medium" htmlFor="name">
              {/* // Beschriftung für das Eingabefeld, verbunden mit id name */}
              Name
              {/* // Text "Name" */}
            </label>
            <input
              id="name"
              className="rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              // // Textfeld für den Produktnamen mit Tailwind Styles
              value={name}
              // // Wert des Eingabefelds an den State name gebunden
              onChange={(event) => setName(event.target.value)}
              // // Aktualisiert den State name bei jeder Eingabe
              required
              // // Markiert das Feld als Pflichtfeld
            />
          </div>

          <div className="flex flex-col gap-1">
            {/* // Wrapper für das Beschreibung-Eingabefeld */}
            <label className="text-sm font-medium" htmlFor="description">
              {/* // Beschriftung für das Eingabefeld, verbunden mit id description */}
              Description
              {/* // Text "Description" */}
            </label>
            <textarea
              id="description"
              className="min-h-[80px] rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              // // Textarea-Feld für die Produktbeschreibung mit Tailwind Styles
              value={description}
              // // Wert des Textfelds an den State description gebunden
              onChange={(event) => setDescription(event.target.value)}
              // // Aktualisiert den State description bei jeder Eingabe
            />
          </div>

          <div className="flex flex-col gap-1">
            {/* // Wrapper für das Preis-Eingabefeld */}
            <label className="text-sm font-medium" htmlFor="price">
              {/* // Beschriftung für das Eingabefeld, verbunden mit id price */}
              Price
              {/* // Text "Price" */}
            </label>
            <input
              id="price"
              type="number"
              step="0.01"
              className="rounded-md border border-slate-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              // // Zahleneingabefeld für den Preis mit Tailwind Styles
              value={price}
              // // Wert des Felds an den State price gebunden
              onChange={(event) => setPrice(event.target.value)}
              // // Aktualisiert den State price bei jeder Eingabe
              required
              // // Markiert das Feld als Pflichtfeld
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
            // // Button zum Absenden des Formulars mit Tailwind Styles, deaktiviert während des Ladens
          >
            {isLoading ? "Saving..." : "Create Product"}
            {/* // Buttontext abhängig vom Ladezustand */}
          </button>
        </form>
      </section>

      <section className="rounded-xl bg-white p-4 shadow text-slate-900">
        {/* // Sektion für die Liste der Produkte mit weißem Hintergrund und Schatten */}
        <div className="mb-3 flex items-center justify-between">
          {/* // Kopfzeile der Sektion mit Titel und Reload Button */}
          <h2 className="text-lg font-semibold">Product List</h2>
          {/* // Überschrift für die Produktliste */}
          <button
            type="button"
            onClick={() => void loadProducts()}
            disabled={isLoading}
            className="text-sm font-medium text-blue-600 hover:text-blue-800 disabled:text-slate-400"
            // // Button zum erneuten Laden der Produkte
          >
            Reload
            {/* // Text "Reload" */}
          </button>
        </div>

        {isLoading && (
          <p className="text-sm text-slate-500">Loading...</p>
          // // Zeigt einen einfachen Ladehinweis an, während Daten geladen werden
        )}

        {!isLoading && products.length === 0 && (
          <p className="text-sm text-slate-500">No products found.</p>
          // // Zeigt eine Nachricht an, wenn keine Produkte vorhanden sind
        )}

        <ul className="divide-y divide-slate-200">
          {/* // Liste der Produkte mit Trennlinien zwischen den Einträgen */}
          {products.map((product) => (
            <li
              key={product.id}
              className="flex items-center justify-between py-3"
            >
              {/* // Ein Listeneintrag pro Produkt, mit flex Layout */}
              <div>
                {/* // Wrapper für Textinformationen des Produkts */}
                <div className="text-sm font-semibold">{product.name}</div>
                {/* // Name des Produkts in fetter, kleiner Schrift */}
                <div className="text-xs text-slate-500">
                  {/* // Zeile für Beschreibung und Preis in grauer, kleiner Schrift */}
                  {product.description || "No description"} · Price:{" "}
                  {product.price.toFixed(2)}
                  {/* // Zeigt die Beschreibung oder "No description" und den Preis mit zwei Nachkommastellen */}
                </div>
              </div>
              <button
                type="button"
                onClick={() => void handleDeleteProduct(product.id)}
                disabled={isLoading}
                className="rounded-md bg-red-100 px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-200 disabled:bg-slate-200 disabled:text-slate-500"
                // // Button zum Löschen des Produkts mit rotem Stil
              >
                Delete
                {/* // Text "Delete" */}
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
