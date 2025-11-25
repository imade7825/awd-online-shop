// // Liest die URL des Backends aus der Environment Variable oder verwendet einen Standardwert
const backendBaseUrl =
  process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:3001";

// // Hilfsfunktion, um den Access Token aus dem localStorage zu lesen
export function getAccessTokenFromLocalStorage(): string | null {
  // // Prüft, ob der Code im Browser läuft (und nicht auf dem Server)
  if (typeof window === "undefined") {
    // // Wenn kein Browser vorhanden ist, wird null zurückgegeben
    return null;
  }
  // // Gibt den gespeicherten Access Token oder null zurück
  return localStorage.getItem("accessToken");
}

// // Führt einen öffentlichen GET Request gegen das Backend aus
export async function apiGet(path: string) {
  // // Sendet einen HTTP GET Request an die gegebene Pfad-URL des Backends
  const response = await fetch(`${backendBaseUrl}${path}`, {
    method: "GET", // // Verwendet die GET Methode
    headers: {
      "Content-Type": "application/json", // // Setzt den Content-Type Header auf JSON
    },
    cache: "no-store", // // Verhindert das Caching, damit immer aktuelle Daten geladen werden
  });

  // // Prüft, ob die Antwort vom Server einen Erfolgsstatus hat
  if (!response.ok) {
    // // Wenn nicht, wird ein Fehler mit dem HTTP Status geworfen
    throw new Error(`Request failed with status ${response.status}`);
  }

  // // Gibt den JSON-kodierten Antwortkörper zurück
  return response.json();
}

// // Führt einen öffentlichen POST Request gegen das Backend aus (ohne Authentifizierung)
export async function apiPost(path: string, body: unknown) {
  // // Sendet einen HTTP POST Request an die gegebene Pfad-URL des Backends
  const response = await fetch(`${backendBaseUrl}${path}`, {
    method: "POST", // // Verwendet die POST Methode
    headers: {
      "Content-Type": "application/json", // // Setzt den Content-Type Header auf JSON
    },
    body: JSON.stringify(body), // // Wandelt das Request Body Objekt in einen JSON-String um
  });

  // // Prüft, ob die Antwort vom Server einen Erfolgsstatus hat
  if (!response.ok) {
    // // Wenn nicht, wird ein Fehler mit dem HTTP Status geworfen
    throw new Error(`Request failed with status ${response.status}`);
  }

  // // Gibt den JSON-kodierten Antwortkörper zurück
  return response.json();
}

// // Führt einen GET Request mit Authorization Header (JWT) aus
export async function apiAuthorizedGet(path: string) {
  // // Liest den Access Token aus dem localStorage
  const token = getAccessTokenFromLocalStorage();
  // // Sendet einen HTTP GET Request an die gegebene Pfad-URL des Backends
  const response = await fetch(`${backendBaseUrl}${path}`, {
    method: "GET", // // Verwendet die GET Methode
    headers: {
      "Content-Type": "application/json", // // Setzt den Content-Type Header auf JSON
      ...(token ? { Authorization: `Bearer ${token}` } : {}), // // Fügt den Authorization Header hinzu, falls ein Token vorhanden ist
    },
    cache: "no-store", // // Verhindert Caching, damit aktuelle Daten geladen werden
  });

  // // Prüft, ob die Antwort vom Server einen Erfolgsstatus hat
  if (!response.ok) {
    // // Wenn nicht, wird ein Fehler mit dem HTTP Status geworfen
    throw new Error(`Request failed with status ${response.status}`);
  }

  // // Gibt den JSON-kodierten Antwortkörper zurück
  return response.json();
}

// // Führt einen POST Request mit Authorization Header (JWT) aus
export async function apiAuthorizedPost(path: string, body: unknown) {
  // // Liest den Access Token aus dem localStorage
  const token = getAccessTokenFromLocalStorage();
  // // Sendet einen HTTP POST Request an die Pfad-URL des Backends
  const response = await fetch(`${backendBaseUrl}${path}`, {
    method: "POST", // // Verwendet die POST Methode
    headers: {
      "Content-Type": "application/json", // // Setzt den Content-Type Header auf JSON
      ...(token ? { Authorization: `Bearer ${token}` } : {}), // // Fügt den Authorization Header hinzu, falls ein Token vorhanden ist
    },
    body: JSON.stringify(body), // // Wandelt das Request Body Objekt in einen JSON-String um
  });

  // // Prüft, ob die Antwort vom Server einen Erfolgsstatus hat
  if (!response.ok) {
    // // Wenn nicht, wird ein Fehler mit dem HTTP Status geworfen
    throw new Error(`Request failed with status ${response.status}`);
  }

  // // Gibt den JSON-kodierten Antwortkörper zurück
  return response.json();
}

// // Führt einen PUT Request mit Authorization Header (JWT) aus
export async function apiAuthorizedPut(path: string, body: unknown) {
  // // Liest den Access Token aus dem localStorage
  const token = getAccessTokenFromLocalStorage();
  // // Sendet einen HTTP PUT Request an die Pfad-URL des Backends
  const response = await fetch(`${backendBaseUrl}${path}`, {
    method: "PUT", // // Verwendet die PUT Methode
    headers: {
      "Content-Type": "application/json", // // Setzt den Content-Type Header auf JSON
      ...(token ? { Authorization: `Bearer ${token}` } : {}), // // Fügt den Authorization Header hinzu, falls ein Token vorhanden ist
    },
    body: JSON.stringify(body), // // Wandelt das Request Body Objekt in einen JSON-String um
  });

  // // Prüft, ob die Antwort vom Server einen Erfolgsstatus hat
  if (!response.ok) {
    // // Wenn nicht, wird ein Fehler mit dem HTTP Status geworfen
    throw new Error(`Request failed with status ${response.status}`);
  }

  // // Gibt den JSON-kodierten Antwortkörper zurück
  return response.json();
}

// // Führt einen DELETE Request mit Authorization Header (JWT) aus
export async function apiAuthorizedDelete(path: string) {
  // // Liest den Access Token aus dem localStorage
  const token = getAccessTokenFromLocalStorage();
  // // Sendet einen HTTP DELETE Request an die Pfad-URL des Backends
  const response = await fetch(`${backendBaseUrl}${path}`, {
    method: "DELETE", // // Verwendet die DELETE Methode
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}), // // Fügt den Authorization Header hinzu, falls ein Token vorhanden ist
    },
  });

  // // Prüft, ob die Antwort vom Server einen Erfolgsstatus hat
  if (!response.ok) {
    // // Wenn nicht, wird ein Fehler mit dem HTTP Status geworfen
    throw new Error(`Request failed with status ${response.status}`);
  }

  // // Gibt den JSON-kodierten Antwortkörper zurück (oder ein leeres Objekt, wenn keins vorhanden ist)
  return response.json();
}
