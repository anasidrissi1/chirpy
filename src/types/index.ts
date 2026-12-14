export interface User {
    id: string;
    username: string;
    displayName: string;
    avatarUrl: string; // chaîne vide = pas d'image
    bio: string;
  }
  
  export interface Post {
    id: string;
    author: User;
    content: string;
    createdAt: string; // date ISO 8601
    likes: number;
    comments: number;
  }