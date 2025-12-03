import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';

const Contents = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Mes Contenus
          </h1>
          <p className="text-gray-600">
            Créez et gérez vos contenus pédagogiques
          </p>
        </div>
        <Button variant="primary">
          + Créer un contenu
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
        <button className="px-4 py-2 rounded-lg bg-primary text-white font-medium">
          Tous (0)
        </button>
        <button className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50">
          Documents (0)
        </button>
        <button className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50">
          Vidéos (0)
        </button>
        <button className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50">
          Articles (0)
        </button>
        <button className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50">
          Exercices (0)
        </button>
      </div>

      <Card>
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Aucun contenu créé
          </h3>
          <p className="text-gray-600 mb-6">
            Créez des contenus (documents, vidéos, articles, exercices) pour enrichir votre coaching.
          </p>
          <Button variant="primary">
            + Créer votre premier contenu
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Contents;
