import React from 'react';

interface StepperProps {
  currentStep: 1 | 2 | 3 | 4;
}

const STEPS = [
  { step: 1, label: '填寫資料' },
  { step: 2, label: '探索你的特質' },
  { step: 3, label: '找到合拍隊友' },
  { step: 4, label: '完成報名' },
];

export default function Stepper({ currentStep }: StepperProps) {
  return (
    <div className="w-full max-w-5xl mx-auto py-8 px-4">
      <div className="flex items-center justify-between">
        {STEPS.map((item, idx) => {
          const isCompletedOrActive = item.step <= currentStep;
          const isCurrent = item.step === currentStep;

          return (
            <React.Fragment key={item.step}>
              <div className="flex items-center gap-3">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition ${
                    isCompletedOrActive
                      ? 'bg-[#634AE2] text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {item.step}
                </div>
                <span
                  className={`text-sm ${
                    isCurrent
                      ? 'font-bold text-gray-900'
                      : isCompletedOrActive
                      ? 'font-medium text-gray-600'
                      : 'text-gray-400'
                  }`}
                >
                  {item.label}
                </span>
              </div>

              {idx < STEPS.length - 1 && (
                <div className="flex-1 h-[1px] bg-gray-200 mx-4 hidden sm:block" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}