const API_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL;

export async function getProjects() {
  try {
    const res = await fetch(`${API_URL}/api/projects?populate=image`, {
      cache: 'no-store', // always fresh data during dev
    });
    if (!res.ok) throw new Error('Failed to fetch projects');
    const { data } = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
}

export async function getSkills() {
  try {
    const res = await fetch(`${API_URL}/api/skills`, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to fetch skills');
    const { data } = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching skills:', error);
    return [];
  }
}

export async function getAbout() {
  try {
    const res = await fetch(`${API_URL}/api/about?populate=profileImage`, {
      cache: 'no-store',
    });
    if (!res.ok) throw new Error('Failed to fetch about');
    const { data } = await res.json();
    return data;
  } catch (error) {
    console.error('Error fetching about:', error);
    return null;
  }
}