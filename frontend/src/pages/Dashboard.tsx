import { useQuery } from '@tanstack/react-query';
import { coachService } from '../services/coach.service';
import { Card } from '../components/common/Card';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

const Dashboard = () => {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: coachService.getDashboardStats,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement du tableau de bord...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Tableau de bord
        </h1>
        <p className="text-gray-600">
          Vue d'ensemble de votre activité de coaching
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Revenus du mois</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats?.revenue.current.toLocaleString()} FCFA
              </p>
              <p className={`text-sm mt-1 ${stats?.revenue.change && stats.revenue.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {stats?.revenue.change && stats.revenue.change >= 0 ? '↑' : '↓'} {Math.abs(stats?.revenue.change || 0)}%
              </p>
            </div>
            <div className="text-4xl">💰</div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Sessions du mois</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats?.sessions.total || 0}
              </p>
              <p className={`text-sm mt-1 ${stats?.sessions.change && stats.sessions.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {stats?.sessions.change && stats.sessions.change >= 0 ? '↑' : '↓'} {Math.abs(stats?.sessions.change || 0)}%
              </p>
            </div>
            <div className="text-4xl">📅</div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Coachés actifs</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats?.coachees.active || 0}
              </p>
              <p className="text-sm text-green-600 mt-1">
                +{stats?.coachees.new || 0} ce mois
              </p>
            </div>
            <div className="text-4xl">👥</div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Satisfaction</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats?.satisfaction.average.toFixed(1) || 0}/5
              </p>
              <p className="text-sm text-gray-600 mt-1">
                {stats?.satisfaction.count || 0} avis
              </p>
            </div>
            <div className="text-4xl">⭐</div>
          </div>
        </Card>
      </div>

      {/* Today's Sessions */}
      <Card title="Sessions d'aujourd'hui" subtitle={`${stats?.todaySessions?.length || 0} session(s) prévue(s)`}>
        {stats?.todaySessions && stats.todaySessions.length > 0 ? (
          <div className="space-y-4">
            {stats.todaySessions.map((session) => (
              <div
                key={session.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary font-semibold">
                    {session.coachee?.firstName?.[0]}{session.coachee?.lastName?.[0]}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      {session.coachee?.firstName} {session.coachee?.lastName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {format(new Date(session.scheduledAt), 'HH:mm', { locale: fr })} • {session.duration} min • {
                        session.type === 'DISCOVERY' ? 'Découverte' :
                        session.type === 'INDIVIDUAL' ? 'Individuelle' :
                        session.type === 'FOLLOWUP' ? 'Suivi' :
                        session.type === 'EVALUATION' ? 'Évaluation' : 'Groupe'
                      }
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`badge ${
                    session.status === 'CONFIRMED' ? 'badge-success' :
                    session.status === 'SCHEDULED' ? 'badge-warning' :
                    'badge-info'
                  }`}>
                    {
                      session.status === 'CONFIRMED' ? 'Confirmée' :
                      session.status === 'SCHEDULED' ? 'Programmée' :
                      session.status === 'IN_PROGRESS' ? 'En cours' :
                      session.status === 'COMPLETED' ? 'Terminée' : 'Annulée'
                    }
                  </span>
                  <button className="btn-primary btn text-sm">
                    Voir détails
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p className="text-4xl mb-2">📭</p>
            <p>Aucune session prévue aujourd'hui</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default Dashboard;
