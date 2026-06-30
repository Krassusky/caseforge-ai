import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppContext } from './context/AppContext';
import Landing from './pages/Landing';
import Generate from './pages/Generate';
import Loading from './pages/Loading';
import Result from './pages/Result';
import {
  INITIAL_FORM_DATA,
  STORAGE_KEYS,
  loadStoredFormData,
  type BusinessCase,
  type FormData,
} from './types';

export default function App() {
  const [formData, setFormData] = useState<FormData>(loadStoredFormData);
  const [businessCase, setBusinessCase] = useState<BusinessCase | null>(null);

  const resetAll = () => {
    setFormData(INITIAL_FORM_DATA);
    setBusinessCase(null);
    sessionStorage.removeItem(STORAGE_KEYS.formData);
    sessionStorage.removeItem(STORAGE_KEYS.formStep);
    sessionStorage.removeItem(STORAGE_KEYS.businessCase);
    sessionStorage.removeItem(STORAGE_KEYS.clientName);
  };

  return (
    <AppContext.Provider
      value={{ formData, setFormData, businessCase, setBusinessCase, resetAll }}
    >
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/generate" element={<Generate />} />
          <Route path="/loading" element={<Loading />} />
          <Route path="/result" element={<Result />} />
        </Routes>
      </BrowserRouter>
    </AppContext.Provider>
  );
}
