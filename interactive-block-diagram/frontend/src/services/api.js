const API_BASE_URL = 'http://127.0.0.1:8000';

export const generateDiagram = async (description) => {
  const response = await fetch(`${API_BASE_URL}/generate-diagram`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ description }),
  });

  if (!response.ok) {
    throw new Error('Failed to generate diagram');
  }

  return response.json();
};
