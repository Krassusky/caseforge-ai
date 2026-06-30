import type { BusinessCase, FormData } from './types';

const API_URL = 'http://localhost:3001/api/generate';

export async function generateBusinessCase(formData: FormData): Promise<BusinessCase> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(error.error || 'Failed to generate business case');
  }

  return response.json();
}
