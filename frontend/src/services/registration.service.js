const API_URL = import.meta.env.VITE_API_URL;

// Get all registrations
export const getRegistrations = async () => {
  const response = await fetch(`${API_URL}/registrations`);

  if (!response.ok) {
    throw new Error("Failed to fetch registrations");
  }

  return response.json();
};

// Register a student
export const registerStudent = async (studentData) => {
  const response = await fetch(`${API_URL}/registrations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(studentData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }

  return data;
};
