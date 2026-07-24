import {create} from "zustand/react";
import api from "../api.js";

const useTaskStore = create((set, get) => ({
    tasks: [],
    isLoading: false,
    filters: [],
    sortConfig: {field: '', direction: 'asc'},
    error: null,
    perPage: 20,
    total: 0,
    page: 1,

    getTasks: async () => {
        if (get().isLoaded) return;

        set({isLoading: true})

        const {filters, sortConfig, page} = get();
        const parameters = new URLSearchParams()

        if (sortConfig.field) {
            parameters.set('sortBy', sortConfig.field)
            parameters.set('sort', sortConfig.direction)
        }

        if (filters.status) {
            parameters.set('status', filters.status)
        }

        parameters.set('page', page.toString())

        try {
            const response = await api.get(`/tasks?${parameters.toString()}`)
            set({
                tasks: response.data?.tasks ?? [],
                total: response.data?.total ?? 0,
                perPage: response.data?.perPage ?? 20,
                page: response.data?.page ?? 1
            })
        } catch (err) {
            set({tasks: [], error: err.message || "Failed to fetch tasks"});
        } finally {
            set({isLoading: false});
        }
    },

    setPage: (page) => {
        set({page: page})
        get().getTasks()
    },

    setSortConfig: (sortConfig) => {
        set({sortConfig: sortConfig})
        get().getTasks()
    },

    setFilter: (key, value) => {
        set((state) => {
            const nextFilters = { ...state.filters, [key]: value };
            if (value === undefined) delete nextFilters[key];
            return { filters: nextFilters, page: 1 };
        });
        get().getTasks();
    },

    createTask: async (payload) => {
        try {
            await api.post("/tasks", payload);
            await get().getTasks();
            return { success: true };
        } catch (err) {
            return {
                success: false,
                message: err.message || "Failed to update task",
                errors: err.errors || {},
            };
        }
    },

    updateTask: async (id, payload) => {
        try {
            await api.put(`/tasks/${id}`, payload);
            await get().getTasks();
            return { success: true };
        } catch (err) {
            return {
                success: false,
                message: err.message || "Failed to create task",
                errors: err.errors || {},
            };
        }
    },

    deleteTask: async (id) => {
        try {
            await api.del(`/tasks/${id}`);
            await get().getTasks();
            return { success: true };
        } catch (err) {
            return {
                success: false,
                message: err.message || "Failed to delete task",
            };
        }
    },
}))

export default useTaskStore