import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Step {
  id: string;
  label: string;
}

interface ImporterStepperProps {
  steps: Step[];
  currentStep: number;
}

export function ImporterStepper({ steps, currentStep }: ImporterStepperProps) {
  return (
    <div className="flex items-center justify-center w-full">
      {steps.map((step, index) => {
        const isCompleted = index < currentStep;
        const isCurrent = index === currentStep;

        return (
          <div key={step.id} className="flex items-center">
            {/* Step Circle */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium border-2 transition-colors',
                  isCompleted && 'bg-blue-600 border-blue-600 text-white',
                  isCurrent && 'border-blue-600 text-blue-600 bg-blue-50',
                  !isCompleted && !isCurrent && 'border-gray-300 text-gray-400 bg-white'
                )}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span>{index + 1}</span>
                )}
              </div>
              <span
                className={cn(
                  'mt-2 text-sm font-medium',
                  isCurrent && 'text-blue-600',
                  isCompleted && 'text-gray-700',
                  !isCompleted && !isCurrent && 'text-gray-400'
                )}
              >
                {step.label}
              </span>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={cn(
                  'w-24 h-0.5 mx-4 mb-6',
                  index < currentStep ? 'bg-blue-600' : 'bg-gray-300'
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
