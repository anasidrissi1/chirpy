import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  bio: "Dev front-end.",
  createdAt: "2026-01-15T10:00:00Z",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  bio: "Data engineer, café serré.",
  createdAt: "2026-01-15T10:00:00Z",
};

const carla: User = {
  id: "u-3",
  username: "carla",
  displayName: "Carla Benali",
  bio: "Designer UI, fan de typographie.",
  createdAt: "2026-01-15T10:00:00Z",
};

export const users: User[] = [alice, bob, carla];

// Utilisateur connecté (en dur jusqu'au jour 4)
export const currentUser: User = alice;

export const posts: Post[] = [
  {
    id: "p-1",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    likedByMe: true,
    bookmarkedByMe: false,
  },
  {
    id: "p-2",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    likedByMe: false,
    bookmarkedByMe: false,
  },
  {
    id: "p-3",
    author: carla,
    content: "Une maquette bien espacée, et tout le monde respire mieux.",
    createdAt: "2026-12-13T18:00:00Z",
    likes: 15,
    likedByMe: false,
    bookmarkedByMe: false,
  },
  {
    id: "p-4",
    author: alice,
    content: "Les props, c'est la façon dont un composant reçoit ses données.",
    createdAt: "2026-12-12T10:00:00Z",
    likes: 5,
    likedByMe: false,
    bookmarkedByMe: false,
  },
  {
    id: "p-5",
    author: bob,
    content: "Le café de 16h, c'est un composant avec un état : on le remplit.",
    createdAt: "2026-12-11T16:45:00Z",
    likes: 3,
    likedByMe: false,
    bookmarkedByMe: false,
  },
  {
    id: "p-6",
    author: carla,
    content: "Mon bureau minimaliste pour coder tranquille ce matin.",
    createdAt: "2026-12-14T11:15:00Z",
    likes: 24,
    likedByMe: true,
    bookmarkedByMe: false,
  },
];