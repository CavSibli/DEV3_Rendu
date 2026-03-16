import { useEffect, useState } from "react";
import axios from "axios";

interface DashboardStats {
  totalEvents: number;
  totalUsers: number;
}

export function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get("/api/dashboard/stats", { withCredentials: true });
        setStats(response.data.data as DashboardStats);
      } catch (err: any) {
        setError(
          err?.response?.data?.error?.message ??
            "Erreur lors du chargement des statistiques du dashboard",
        );
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, []);

  return (
    <div className="page-container">
      <h1 className="page-title">Dashboard</h1>
      {loading && <p className="page-status">Chargement...</p>}
      {error && <p className="page-error">{error}</p>}
      {stats && (
        <div className="kpi-grid">
          <div className="kpi-card">
            <h2 className="kpi-card-title">Total événements</h2>
            <p className="kpi-card-value">{stats.totalEvents}</p>
          </div>
          <div className="kpi-card">
            <h2 className="kpi-card-title">Total utilisateurs</h2>
            <p className="kpi-card-value">{stats.totalUsers}</p>
          </div>
        </div>
      )}
    </div>
  );
}

