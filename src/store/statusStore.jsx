import {create} from "zustand/react";
import api from "../api.js";

const useStatusStore = create((set, get) => ({
    statuses: [],
    isLoaded: false,
    isLoading: false,

    getStatuses: async () => {
        if (get().isLoaded) return;

        set({isLoading: true});

        try {
            const response = await api.get("/tasks/statuses");
            set({statuses: response.data?.statuses ?? [], isLoaded: true})
        } catch (err) {
            console.error("Failed to fetch statuses:", err);
            set({statuses: []});
        } finally {
            set({isLoading: false});
        }
    }
}))

export default useStatusStore