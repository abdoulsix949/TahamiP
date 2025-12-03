import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { coachService } from '../services/coach.service';
import { Button } from '../components/common/Button';
import { Card } from '../components/common/Card';

const Onboarding = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);

  const completeMutation = useMutation({
    mutationFn: coachService.completeOnboarding,
    onSuccess: () => {
      navigate('/dashboard');
    },
  });

  const handleComplete = () => {
    completeMutation.mutate();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Bienvenue sur Tahami ! 🎉
        </h1>
        <p className="text-gray-600">
          Complétez votre profil pour commencer à coacher
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Étape {currentStep}/7</span>
          <span className="text-sm font-medium text-gray-700">{Math.round((currentStep / 7) * 100)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / 7) * 100}%` }}
          ></div>
        </div>
      </div>

      <Card>
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🚀</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Configuration de votre espace coach
          </h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            L'onboarding complet avec 7 étapes (informations personnelles, professionnelles, certifications, expériences, tarification, disponibilités et modalités) sera implémenté ici.
          </p>
          <p className="text-sm text-gray-500 mb-8">
            Pour cette démo, nous allons directement activer votre compte.
          </p>
          <Button
            onClick={handleComplete}
            isLoading={completeMutation.isPending}
            size="lg"
          >
            Activer mon compte coach
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Onboarding;
