import type { Post, User } from "../types";

const alice: User = {
  id: "u-1",
  username: "alice",
  displayName: "Alice Martin",
  avatarUrl: "",
  bio: "Dev front-end.",
};

const bob: User = {
  id: "u-2",
  username: "bob",
  displayName: "Bob Diallo",
  avatarUrl: "",
  bio: "Data engineer, café serré.",
};

const carla: User = {
  id: "u-3",
  username: "carla",
  displayName: "Carla Benali",
  avatarUrl: "",
  bio: "Designer UI, fan de typographie.",
};

export const users: User[] = [alice, bob, carla];

// Utilisateur connecté (en dur jusqu'au jour 4)
export const currentUser: User = alice;

export const posts: Post[] = [
  {
    id: "p-1",
    kind: "text",
    author: alice,
    content: "Premier post sur Chirpy !",
    createdAt: "2026-12-14T08:30:00Z",
    likes: 42,
    comments: 3,
    likedByMe: true,
  },
  {
    id: "p-2",
    kind: "text",
    author: bob,
    content: "JSX, c'est juste du JavaScript.",
    createdAt: "2026-12-14T09:10:00Z",
    likes: 7,
    comments: 0,
    likedByMe: false,
  },
  {
    id: "p-3",
    kind: "text",
    author: carla,
    content: "Une maquette bien espacée, et tout le monde respire mieux.",
    createdAt: "2026-12-13T18:00:00Z",
    likes: 15,
    comments: 2,
    likedByMe: false,
  },
  {
    id: "p-4",
    kind: "text",
    author: alice,
    content: "Les props, c'est la façon dont un composant reçoit ses données.",
    createdAt: "2026-12-12T10:00:00Z",
    likes: 5,
    comments: 1,
    likedByMe: false,
  },
  {
    id: "p-5",
    kind: "text",
    author: bob,
    content: "Le café de 16h, c'est un composant avec un état : on le remplit.",
    createdAt: "2026-12-11T16:45:00Z",
    likes: 3,
    comments: 0,
    likedByMe: false,
  },
  {
    id: "p-6",
    kind: "image",
    author: carla,
    content: "Mon bureau minimaliste pour coder tranquille ce matin.",
    imageUrl: "https://picsum.photos/seed/bureau/600/400",
    createdAt: "2026-12-14T11:15:00Z",
    likes: 24,
    comments: 4,
    likedByMe: true,
  },
];