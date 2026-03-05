import { Check } from 'lucide-react';
import { cn } from '@/shared/utils/utils';

interface Step {
  id: string;
  label: string;
}

interface ImporterStepperProps {
  steps: Step[];
  currentStep: number;
  maxReachedStep: number;
  completedUpToStep: number;
  onStepClick?: (index: number) => void;
}

export function ImporterStepper({ steps, currentStep, maxReachedStep, completedUpToStep, onStepClick }: ImporterStepperProps) {
  return (
    <div className="flex items-center justify-center w-full">
      {steps.map((step, index) => {
        const isCompleted = index <= completedUpToStep;
        const isCurrent = index === currentStep;
        const isReachable = !isCurrent && index <= maxReachedStep;
        const isClickable = isReachable && !!onStepClick;

        return (
          <div key={step.id} className="flex items-center">
            {/* Step Circle */}
            <div
              className={cn('flex flex-col items-center', isClickable && 'cursor-pointer group')}
              onClick={() => isClickable && onStepClick(index)}
            >
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium border-2 transition-colors',
                  isCompleted && 'bg-blue-600 border-blue-600 text-white',
                  isCompleted && isClickable && 'group-hover:bg-blue-700 group-hover:border-blue-700',
                  isCurrent && 'border-blue-600 text-blue-600 bg-blue-50',
                  isReachable && !isCompleted && 'border-blue-300 text-blue-400 bg-white',
                  isReachable && !isCompleted && isClickable && 'group-hover:border-blue-500 group-hover:text-blue-600',
                  !isReachable && !isCompleted && !isCurrent && 'border-gray-300 text-gray-400 bg-white'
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
                  isCompleted && isClickable && 'group-hover:text-blue-600',
                  isReachable && !isCompleted && 'text-blue-400',
                  isReachable && !isCompleted && isClickable && 'group-hover:text-blue-600',
                  !isReachable && !isCompleted && !isCurrent && 'text-gray-400'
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
                  index <= completedUpToStep ? 'bg-blue-600' :
                  index < maxReachedStep ? 'bg-blue-200' :
                  'bg-gray-300'
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
