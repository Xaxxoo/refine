import type { User } from "./types";

export const currentUser: User = {
  id: "u-ife",
  firstName: "Ife",
  age: 34,
  location: "Lekki, Lagos",
  bio: "Creative director who loves worship nights, Afrobeats playlists, and long conversations over pepper soup. I know what I want and I am not afraid to say it. Looking for my person -- the one God has already written into my story.",
  monogram: "IF",
  photos: [
    {
      id: "p-ife-1",
      url: "/photos/ife-1.jpg",
      alt: "Ife smiling in a sunlit studio",
      order: 0,
      status: "approved",
    },
    {
      id: "p-ife-2",
      url: "/photos/ife-2.jpg",
      alt: "Ife at a beach in Lagos",
      order: 1,
      status: "approved",
    },
    {
      id: "p-ife-3",
      url: "/photos/ife-3.jpg",
      alt: "Ife dressed up for a friend's wedding",
      order: 2,
      status: "approved",
    },
  ],
};
