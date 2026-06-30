import { createContext, useContext } from 'react';
import type { BusinessCase, FormData } from '../types';
import { INITIAL_FORM_DATA } from '../types';

interface AppContextValue {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  businessCase: BusinessCase | null;
  setBusinessCase: React.Dispatch<React.SetStateAction<BusinessCase | null>>;
  resetAll: () => void;
}

export const AppContext = createContext<AppContextValue>({
  formData: INITIAL_FORM_DATA,
  setFormData: () => {},
  businessCase: null,
  setBusinessCase: () => {},
  resetAll: () => {},
});

export function useAppContext() {
  return useContext(AppContext);
}
