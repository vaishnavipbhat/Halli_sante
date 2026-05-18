export const generateProductDescription = async (name: string, category: string): Promise<string> => {
  const response = await fetch("/api/generate-description", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, category }),
  });
  
  if (!response.ok) {
    throw new Error("Failed to generate description");
  }
  
  const data = await response.json();
  return data.description;
};
