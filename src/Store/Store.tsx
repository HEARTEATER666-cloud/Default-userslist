import { create } from "zustand";

export type User = {
    id: number,
    name: string,
    active: boolean
}

export type Store = {
    users: User[],
    addUser: (name: string) => void,
    removeUser: (id: number) => void,
    toggleUser: (id: number) => void,
    changeUserName: (id: number, newName: string) => void,
    loadUsers: () => Promise<void>,
    loading: boolean,
    error: string | null,
}

export const useUserStore = create<Store>((set) => ({
    users: [
        {
            id: 1,
            name: "Test",
            active: true
        },
        {
            id: 2,
            name: "TEST 2",
            active: true
        }
    ],

    addUser: (name) =>
        set((state) => ({
            users: [
                ...state.users,
                {
                    id: Date.now(),
                    name: name,
                    active: true
                }
            ]
        })),

    removeUser: (id) =>
        set((state) => ({
            users: state.users.filter((user) => user.id !== id)
        })),

    toggleUser: (id) =>
        set((state) => ({
            users: state.users.map((user) =>
                user.id === id
                    ? { ...user, active: !user.active }
                    : user
            )
        })),

    changeUserName: (id, newName) =>
        set((state) => ({
            users: state.users.map((user) =>
                user.id === id
                    ? { ...user, name: newName }
                    : user
            )
        })),

    loadUsers: async () => {
        try {
            set({
                loading: true,
                error: null
            })

            const response = await fetch(
                "https://jsonplaceholder.typicode.com/users"
            )

            const data = await response.json()

            const mapData = data.map((user: User) => ({
                id: user.id,
                name: user.name,
                active: true
            }))

            set({
                users: mapData
            })

        } catch (error) {

            if (error instanceof Error) {
                set({
                    error: error.message
                })
            }

        } finally {
            set({
                loading: false
            })
        }
    },

    loading: false,
    error: null,
}))

