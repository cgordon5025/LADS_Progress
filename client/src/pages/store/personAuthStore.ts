
import { create } from "zustand";
import { jwtDecode } from "jwt-decode";

import {
    createJSONStorage,
    persist,
    devtools
} from "zustand/middleware";

import { PersonToken } from "../../context/types";
import { normalizeAuthTokenObject } from "../../library/jwt";

// Types
type PersonJwt = {
    roles: string[];
    pid: string;
    lid: string;
};

interface State {
    access_token: string | null;
    token_type: string | null;
    expires_in: number | null;
}

interface Actions {
    setAuthValues: (data: PersonToken) => void;
    setAuthValuesFromToken: (token: string) => void;
    destroy: () => void;
}

type PersonAuthStore = State & Actions;

type PersistedState = Pick<
    State,
    "access_token" | "token_type" | "expires_in"
>;

// Initial state
const initialState: State = {
    access_token: null,
    token_type: null,
    expires_in: null,
};

// JWT helpers
export function decodedToken(token: string): PersonJwt {
    return jwtDecode<PersonJwt>(token);
}

function getAuthValuesFromToken(token: string): State {
    decodedToken(token);

    return {
        access_token: token,
        token_type: "Bearer",
        expires_in: null,
    };
}

// Persist middleware
const persisted = persist<
    PersonAuthStore,
    [],
    [],
    PersistedState
>(
    (set) => ({
        ...initialState,

        setAuthValues: (data: PersonToken) =>
            set(normalizeAuthTokenObject(data)),

        setAuthValuesFromToken: (token: string) =>
            set(getAuthValuesFromToken(token)),

        destroy: () => set(initialState),
    }),
    {
        name: "person-auth",
        storage: createJSONStorage(() => sessionStorage),

        partialize: (state): PersistedState => ({
            access_token: state.access_token,
            token_type: state.token_type,
            expires_in: state.expires_in,
        }),
    }
);

// Store
const usePersonAuthStore =
    process.env.NODE_ENV === "development"
        ? create<PersonAuthStore>()(devtools(persisted))
        : create<PersonAuthStore>()(persisted);

export default usePersonAuthStore;
