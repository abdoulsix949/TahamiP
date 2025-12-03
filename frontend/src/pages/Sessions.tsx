import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';

const Sessions = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Mes Sessions
          </h1>
          <p className="text-gray-600">
            Planifiez et gérez vos sessions de coaching
          </p>
        </div>
        <Button variant="primary">
          + Nouvelle session
        </Button>
      </div>

      <div className="flex gap-4 mb-6">
        <select className="input w-auto">
          <option>Toutes les sessions</option>
          <option>Sessions confirmées</option>
          <option>Sessions en attente</option>
          <option>Sessions terminées</option>
        </select>
        <input
          type="date"
          className="input w-auto"
          placeholder="Date"
        />
      </div>

      <Card>
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📅</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Aucune session programmée
          </h3>
          <p className="text-gray-600 mb-6">
            Créez votre première session de coaching avec vos coachés.
          </p>
          <Button variant="primary">
            + Créer une session
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Sessions;
