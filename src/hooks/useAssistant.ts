import { useState, useCallback } from 'react';
import { simulateAssistantActivation } from '../utils/assistant';

export const useAssistant = () => {
  const [isActive, setIsActive] = useState(false);

  const activateAssistant = useCallback(async () => {
    setIsActive(true);
    await simulateAssistantActivation();
    setIsActive(false);
  }, []);

  return {
    isActive,
    activateAssistant,
  };
};
