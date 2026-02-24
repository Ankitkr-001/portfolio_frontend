export const getResume = async () => {
    const response = await fetch('http://localhost:8000/api/resume');
    if (!response.ok) throw new Error('Failed to fetch resume');
    return response.json();
};
