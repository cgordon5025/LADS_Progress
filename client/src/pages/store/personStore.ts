import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface PersonModel {
    id: null | string,
    username: null | string,

    // locations: LocationsConnection | null
}

export interface PersonStoreState extends PersonModel {
    setState: (data: PersonModel) => void,
    destroy: () => void
}

const initialState = {
    id: null,

}

const usePersonStore = create<PersonStoreState>()(
    /* @ts-ignore */
    persist(
        (set) => ({
            id: null,
            username: null,
            setState: (data) => {
                set(() => data)
            },
            destroy: () => set(() => initialState)
        }),
        {
            name: 'active-person',
            storage: {
                getItem: (name) => {
                    const storedValue = sessionStorage.getItem(name);
                    return storedValue ? JSON.parse(storedValue) : null;
                },
                setItem: (name, value) => {
                    sessionStorage.setItem(name, JSON.stringify(value));
                },
                removeItem: (name) => {
                    sessionStorage.removeItem(name);
                },
            },
        }
    ),
);

export default usePersonStore;