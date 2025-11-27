'use client'; // // Markiert die Komponente als Client Component für Hooks

import React, { useEffect, useState } from 'react'; // // Importiert React und die Hooks useEffect und useState
import { apiGet, apiAuthorizedGet, apiAuthorizedPost } from '@/lib/apiClient'; // // Importiert HTTP Hilfsfunktionen für öffentliche und autorisierte Requests

type Product = {
  id: number; // // Definiert die ID eines Produkts als Zahl
  name: string; // // Definiert den Namen eines Produkts als Text
  price: number; // // Definiert den Preis eines Produkts als Zahl
};

type Order = {
  id: number; // // Definiert die ID einer Bestellung als Zahl
  products: Product[]; // // Definiert die Liste der Produkte in der Bestellung als Array von Product Objekten
  totalPrice: number; // // Definiert den Gesamtpreis der Bestellung als Zahl
};

export default function OrdersPage() {
  // // Definiert die OrdersPage Komponente als Standardexport

  const [products, setProducts] = useState<Product[]>([]); // // State-Variable für die Liste der verfügbaren Produkte
  const [orders, setOrders] = useState<Order[]>([]); // // State-Variable für die Liste der Bestellungen des aktuellen Benutzers
  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]); // // State-Variable für die IDs der ausgewählten Produkte im Formular
  const [isLoading, setIsLoading] = useState(false); // // State-Variable für den Ladezustand
  const [errorMessage, setErrorMessage] = useState<string | null>(null); // // State-Variable für Fehlermeldungen
  const [successMessage, setSuccessMessage] = useState<string | null>(null); // // State-Variable für Erfolgsmeldungen

  useEffect(() => {
    // // useEffect Hook, der beim ersten Rendern ausgeführt wird
    void loadProductsAndOrders(); // // Ruft eine Funktion auf, die Produkte und Bestellungen lädt
  }, []); // // Leeres Abhängigkeitsarray bewirkt, dass der Effekt nur einmal läuft

  async function loadProductsAndOrders() {
    // // Asynchrone Funktion, um Produkte und Orders parallel zu laden
    try {
      setIsLoading(true); // // Setzt den Ladezustand auf true
      setErrorMessage(null); // // Löscht eine vorhandene Fehlermeldung

      const [productsData, ordersData] = await Promise.all([
        apiGet('/products'), // // Lädt die Liste aller Produkte öffentlich vom Backend
        apiAuthorizedGet('/orders'), // // Lädt die Liste der eigenen Bestellungen mit Authentifizierung
      ]); // // Wartet, bis beide Requests abgeschlossen sind

      setProducts(productsData as Product[]); // // Speichert die geladenen Produkte im State
      setOrders(ordersData as Order[]); // // Speichert die geladenen Bestellungen im State
    } catch (error) {
      // // Falls beim Laden ein Fehler auftritt
      console.error(error); // // Gibt den Fehler in der Konsole aus
      setErrorMessage('Orders and products could not be loaded. Are you logged in?'); // // Setzt eine Fehlermeldung
    } finally {
      setIsLoading(false); // // Setzt den Ladezustand wieder auf false
    }
  }

  function toggleProductSelection(productId: number) {
    // // Funktion, die eine Produkt-ID zur Auswahl hinzufügt oder entfernt
    setSelectedProductIds((currentIds) => {
      // // Aktualisiert den State basierend auf dem aktuellen Wert
      if (currentIds.includes(productId)) {
        // // Prüft, ob die ID bereits in der Auswahl enthalten ist
        return currentIds.filter((id) => id !== productId); // // Entfernt die ID aus der Auswahl, wenn sie bereits vorhanden ist
      }
      return [...currentIds, productId]; // // Fügt die ID zur Auswahl hinzu, wenn sie noch nicht vorhanden ist
    });
  }

  async function handleCreateOrder(event: React.FormEvent<HTMLFormElement>) {
    // // Asynchrone Funktion, die beim Absenden des Bestellformulars ausgeführt wird
    event.preventDefault(); // // Verhindert den Standardformularsubmit
    setErrorMessage(null); // // Löscht eine vorhandene Fehlermeldung
    setSuccessMessage(null); // // Löscht eine vorhandene Erfolgsmeldung

    if (selectedProductIds.length === 0) {
      // // Prüft, ob überhaupt Produkte ausgewählt wurden
      setErrorMessage('Please select at least one product.'); // // Setzt eine Fehlermeldung, wenn keine Produkte ausgewählt sind
      return; // // Bricht die Funktion ab
    }

    try {
      setIsLoading(true); // // Setzt den Ladezustand auf true
      const createdOrder = (await apiAuthorizedPost('/orders', {
        // // Ruft eine autorisierte POST Route /orders auf, um eine neue Bestellung zu erzeugen
        productIds: selectedProductIds, // // Übergibt die Liste der ausgewählten Produkt-IDs
      })) as Order; // // Erwartet, dass die Antwort eine Order mit totalPrice enthält

      setOrders((currentOrders) => [...currentOrders, createdOrder]); // // Hängt die neue Bestellung an die vorhandene Liste an
      setSelectedProductIds([]); // // Leert die Auswahl der Produkte im Formular
      setSuccessMessage('Order was created successfully'); // // Setzt eine Erfolgsmeldung
    } catch (error) {
      // // Wird ausgeführt, wenn bei der Erstellung ein Fehler auftritt
      console.error(error); // // Gibt den Fehler in der Konsole aus
      setErrorMessage('Order could not be created'); // // Setzt eine Fehlermeldung
    } finally {
      setIsLoading(false); // // Setzt den Ladezustand wieder auf false
    }
  }

  function calculateSelectedProductsTotal(): number {
    // // Funktion, die die Summe der Preise der aktuell ausgewählten Produkte berechnet
    const selectedProducts = products.filter((product) =>
      selectedProductIds.includes(product.id),
    ); // // Filtert die Liste der Produkte auf die, deren ID in der Auswahl enthalten ist
    return selectedProducts.reduce((sum, product) => sum + product.price, 0); // // Addiert alle Preise zu einer Gesamtsumme
  }

  return (
    <div className="space-y-6">
      {/* // Wrapper für die Orders Seite mit vertikalem Abstand zwischen Sektionen */}

      <h1 className="text-2xl font-bold">Orders</h1>
      {/* // Überschrift für die Bestellseite */}

      <section className="rounded-xl bg-white p-4 shadow text-slate-900">
        {/* // Sektion für das Formular zum Anlegen einer neuen Bestellung */}

        <h2 className="mb-3 text-lg font-semibold">Create New Order</h2>
        {/* // Überschrift für den Formularbereich */}

        {errorMessage && (
          <div className="mb-3 rounded-md bg-red-100 px-3 py-2 text-sm text-red-800">
            {/* // Box zur Anzeige von Fehlermeldungen */}
            {errorMessage}
            {/* // Text der Fehlermeldung */}
          </div>
        )}

        {successMessage && (
          <div className="mb-3 rounded-md bg-green-100 px-3 py-2 text-sm text-green-800">
            {/* // Box zur Anzeige von Erfolgsmeldungen */}
            {successMessage}
            {/* // Text der Erfolgsmeldung */}
          </div>
        )}

        <form className="space-y-4" onSubmit={handleCreateOrder}>
          {/* // Formular, das beim Absenden handleCreateOrder ausführt */}

          <div>
            {/* // Wrapper für die Produktliste im Formular */}
            <p className="mb-2 text-sm font-medium text-slate-900">Select Products</p>
            {/* // Beschriftung für den Produkt-Auswahlliste */}
            <div className="max-h-64 space-y-2 overflow-y-auto rounded-md border border-slate-200 p-2">
              {/* // Scrollbare Box mit Rahmen, die alle auswählbaren Produkte enthält */}
              {products.map((product) => (
                <label
                  key={product.id}
                  className="flex cursor-pointer items-center justify-between rounded-md px-2 py-1 text-sm hover:bg-slate-50"
                  // // Ein Label pro Produkt, klickbar und mit Hover Hintergrund
                >
                  <div className="flex items-center gap-2">
                    {/* // Wrapper für Checkbox und Produktname */}
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                      // // Checkbox zur Auswahl oder Abwahl dieses Produkts
                      checked={selectedProductIds.includes(product.id)}
                      // // Geklickt, wenn die Produkt-ID in der Auswahl enthalten ist
                      onChange={() => toggleProductSelection(product.id)}
                      // // Beim Ändern wird die Auswahl über toggleProductSelection aktualisiert
                    />
                    <span className="font-medium">{product.name}</span>
                    {/* // Zeigt den Produktnamen an */}
                  </div>
                  <span className="text-xs text-slate-500">
                    {/* // Zeigt den Produktpreis in kleiner, grauer Schrift */}
                    {product.price.toFixed(2)}
                    {/* // Preis mit zwei Nachkommastellen */}
                  </span>
                </label>
              ))}

              {products.length === 0 && (
                <p className="text-xs text-slate-500">No products available.</p>
                // // Zeigt eine Nachricht an, wenn noch keine Produkte existieren
              )}
            </div>
          </div>

          <div className="text-sm text-slate-700">
            {/* // Abschnitt, der die geschätzte Summe der ausgewählten Produkte anzeigt */}
            Selected products total (client side estimate):{' '}
            {/* // Text vor dem Wert */}
            <span className="font-semibold">
              {/* // Hebt den Betragswert hervor */}
              {calculateSelectedProductsTotal().toFixed(2)}
              {/* // Berechnete Summe mit zwei Nachkommastellen */}
            </span>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
            // // Button zum Absenden des Formulars, deaktiviert wenn isLoading true ist
          >
            {isLoading ? 'Creating...' : 'Create Order'}
            {/* // Buttontext abhängig vom Ladezustand */}
          </button>
        </form>
      </section>

      <section className="rounded-xl bg-white p-4 shadow text-slate-900">
        {/* // Sektion für die Liste der vorhandenen Bestellungen */}

        <div className="mb-3 flex items-center justify-between">
          {/* // Kopfbereich mit Titel und Reload Button */}
          <h2 className="text-lg font-semibold">Order List</h2>
          {/* // Überschrift für die Liste der Bestellungen */}
          <button
            type="button"
            onClick={() => void loadProductsAndOrders()}
            disabled={isLoading}
            className="text-sm font-medium text-blue-600 hover:text-blue-800 disabled:text-slate-400"
            // // Button zum erneuten Laden von Produkten und Bestellungen
          >
            Reload
            {/* // Buttonbeschriftung */}
          </button>
        </div>

        {isLoading && (
          <p className="text-sm text-slate-500">Loading...</p>
          // // Zeigt eine Ladeanzeige an, wenn gerade Daten geladen werden
        )}

        {!isLoading && orders.length === 0 && (
          <p className="text-sm text-slate-500">No orders found.</p>
          // // Zeigt eine Nachricht an, wenn keine Bestellungen vorhanden sind
        )}

        <ul className="space-y-3">
          {/* // Liste der Bestellungen mit vertikalem Abstand */}
          {orders.map((order) => (
            <li key={order.id} className="rounded-md border border-slate-200 p-3">
              {/* // Container für eine einzelne Bestellung mit Rahmen und Innenabstand */}
              <div className="mb-1 text-sm font-semibold">Order #{order.id}</div>
              {/* // Zeigt die Bestell-ID fett an */}
              <div className="mb-1 text-xs text-slate-500">
                {/* // Zeigt den Gesamtpreis in kleiner, grauer Schrift */}
                Total price (server): {order.totalPrice.toFixed(2)}
                {/* // Gesamtpreis, den der Server berechnet hat, mit zwei Nachkommastellen */}
              </div>
              <ul className="ml-4 list-disc text-xs text-slate-700">
                {/* // Aufzählungsliste der Produkte in der Bestellung */}
                {order.products.map((product) => (
                  <li key={product.id}>
                    {/* // Listeneintrag für ein Produkt in der Bestellung */}
                    {product.name} – {product.price.toFixed(2)}
                    {/* // Zeigt den Produktnamen und den Preis */}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
