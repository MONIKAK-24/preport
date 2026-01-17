// src/api.js
// src/api.js

export async function generateStudyPlan(data) {
  const response = await fetch('http://localhost:5000/generate-plan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      subjects: data.subjects,
      dailyHours: data.dailyHours,
      examDate: data.examDate,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error);
  }

  return await response.json(); // response.plan will exist
}
