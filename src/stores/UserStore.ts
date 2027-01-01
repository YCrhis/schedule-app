
import { UserI, UserRoleI } from "@/types/user";
import { createStore } from "zustand/vanilla";
import { persist, createJSONStorage } from "zustand/middleware";

export type UserActions = {
  login: (user: UserI) => void;
  logout: () => void;
  markHydrated: () => void;
};

export type UserStore = UserI & UserActions & {
  isHydrated: boolean;
};

export const defaultInitState: UserI = {
  email: "",
  name: "",
  _id: "",
  isActive: false,
  role: UserRoleI.normal,
};

export const createUserStore = (
  initState: UserI = defaultInitState
) => {
  const store = createStore<UserStore>()(
    persist(
      (set) => ({
        ...initState,
        isHydrated: false,

        login: (user) =>
          set({
            name: user.name,
            email: user.email,
            isActive: user.isActive,
            role: user.role,
            _id: user._id,
          }),

        logout: () =>
          set({
            name: "",
            email: "",
            _id: "",
            isActive: false,
          }),

        markHydrated: () => set({ isHydrated: true }),
      }),
      {
        name: "user-storage",
        storage: createJSONStorage(() => localStorage),
        partialize: ({ _id, name, email, isActive, role }) => ({
          _id,
          name,
          email,
          isActive,
          role,
        }),
        onRehydrateStorage: () => (state, error) => {
          if (!error) {
            state?.markHydrated();
          }
        },
      }
    )
  );

  return store;
};