export interface Project {
  id: number;
  attributes: {
    title: string;
    description: string;
    techStack: string;
    dateCompleted: string;
    image?: {
      data: {
        attributes: { url: string };
      } | null;
    };
  };
}

export interface Skill {
  id: number;
  attributes: {
    name: string;
    proficiency: number;
  };
}

export interface About {
  attributes: {
    bio: string;
    profileImage?: {
      data: {
        attributes: { url: string };
      } | null;
    };
  };
}