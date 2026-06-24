import { create } from "zustand";
import { persist } from "zustand/middleware";

const emptyUser = {
  name: "",
  username: "",
  email: "",
  mobile: ""
};

export const useStore = create(
  persist(
    (set) => ({
      user: emptyUser,
      categories: [],
      notes: "",
      setUser: (userData) => set({ user: userData }),
      setCategories: (categoryArray) => set({ categories: categoryArray }),
      setNotes: (noteText) => set({ notes: noteText }),
      resetStore: () => set({ user: emptyUser, categories: [], notes: "" })
    }),
    {
      name: "super-app-state"
    }
  )
);
