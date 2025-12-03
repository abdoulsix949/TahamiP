import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';

const Coachees = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Mes Coachés
          </h1>
          <p className="text-gray-600">
            Gérez vos coachés et suivez leur progression
          </p>
        </div>
        <Button variant="primary">
          + Ajouter un coaché
        </Button>
      </div>

      <Card>
        <div className="text-center py-12">
          <div className="text-6xl mb-4">👥</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Aucun coaché pour le moment
          </h3>
          <p className="text-gray-600 mb-6">
            Commencez par ajouter votre premier coaché pour démarrer vos sessions de coaching.
          </p>
          <Button variant="primary">
            + Inviter un coaché
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Coachees;
