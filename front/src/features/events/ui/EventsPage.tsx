import { useEffect, useState } from "react";
import axios from "axios";

interface EventItem {
  id: string;
  title: string;
  description: string;
  startDate: string;
}

interface PaginatedResponse {
  items: EventItem[];
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
}

export function EventsPage() {
  const [data, setData] = useState<PaginatedResponse | null>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPage = async (pageToLoad: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get("/api/events", {
        params: { page: pageToLoad, limit: 5 },
        withCredentials: true,
      });
      setData(response.data.data as PaginatedResponse);
      setPage(pageToLoad);
    } catch (err: any) {
      setError(err?.response?.data?.error?.message ?? "Erreur lors du chargement des événements");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchPage(1);
  }, []);

  const canGoPrev = data ? data.page > 1 : false;
  const canGoNext = data ? data.page < data.totalPages : false;

  return (
    <div className="page-container">
      <h1 className="page-title">Événements</h1>
      {loading && <p className="page-status">Chargement...</p>}
      {error && <p className="page-error">{error}</p>}
      {data && (
        <>
          <ul className="events-list">
            {data.items.map((event) => (
              <li key={event.id} className="event-card">
                <h3>{event.title}</h3>
                <p>{event.description}</p>
                <p>
                  Début : {new Date(event.startDate).toLocaleString("fr-FR", { dateStyle: "short" })}
                </p>
              </li>
            ))}
          </ul>
          <div className="events-pagination">
            <button
              className="button"
              disabled={!canGoPrev || loading}
              onClick={() => void fetchPage(page - 1)}
            >
              Précédent
            </button>
            <span>
              Page {data.page} / {data.totalPages}
            </span>
            <button
              className="button"
              disabled={!canGoNext || loading}
              onClick={() => void fetchPage(page + 1)}
            >
              Suivant
            </button>
          </div>
        </>
      )}
    </div>
  );
}

