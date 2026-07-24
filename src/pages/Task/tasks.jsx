import useTaskStore from "../../store/taskStore.jsx";
import useStatusStore from "../../store/statusStore.jsx";
import {useShallow} from "zustand/react/shallow";
import {useEffect, useState} from "react";
import Datatable from "../../components/Datatable.jsx";
import DatatableCard from "../../components/DatatableCard.jsx";
import Modal from "../../components/Modal.jsx";
import Pagination from "../../components/Pagination.jsx";
import ConfirmDialog from "../../components/ConfirmDialog.jsx";
import TaskForm from "../../components/Task/TaskForm.jsx";
import {statusClassNames} from "../../config/statusStyles.js";
import {formatDateTime} from "../../utils/formatDate.js";
import {Pencil, Plus, Trash2} from "lucide-react";

function Tasks() {
    const taskStore = useTaskStore(useShallow((state) => ({
        tasks: state.tasks,
        isLoading: state.isLoading,
        filters: state.filters,
        sortConfig: state.sortConfig,
        page: state.page,
        perPage: state.perPage,
        total: state.total,
        setFilter: state.setFilter,
        setSortConfig: state.setSortConfig,
        setPage: state.setPage,
        getTasks: state.getTasks,
        createTask: state.createTask,
        updateTask: state.updateTask,
        deleteTask: state.deleteTask,
    })))

    const statuses = useStatusStore((state) => state.statuses);
    const getStatuses = useStatusStore((state) => state.getStatuses);
    const isStatusesLoading = useStatusStore((state) => state.isLoading)

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);

    const [deletingTask, setDeletingTask] = useState(null);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        taskStore.getTasks()
        getStatuses()
    }, []);

    const handleAddTask = () => {
        setEditingTask(null);
        setIsModalOpen(true);
    };

    const handleEditTask = (row) => {
        setEditingTask(row);
        setIsModalOpen(true);
    };

    const handleDeleteTask = (row) => {
        setDeletingTask(row);
    };

    const handleCloseDeleteDialog = () => {
        setDeletingTask(null);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingTask(null);
    };

    const handleConfirmDelete = async () => {
        setIsDeleting(true);
        const result = await taskStore.deleteTask(deletingTask.id);
        setIsDeleting(false);

        if (result.success) {
            handleCloseDeleteDialog();
        }چگون
    };

    const handleSubmitForm = async (payload) => {
        const result = editingTask
            ? await taskStore.updateTask(editingTask.id, payload)
            : await taskStore.createTask(payload);

        if (result.success) {
            handleCloseModal();
        }

        return result;
    }

    const columns = [
        {key: "id", header: "ID", sortable: false},
        {key: "title", header: "Title", sortable: false},
        {key: "description", header: "Description", sortable: false},
        {
            key: "status",
            header: "Status",
            sortable: false,
            filterable: true,
            filterOptions: statuses.map((status) => ({value: status.slug, label: status.label})),
            render: (row) => {
                if (isStatusesLoading) {
                    return <span className="text-gray-300 text-xs">...</span>;
                }

                const statusOption = statuses.find((status) => status.value === row.status)
                if (!statusOption) return row.status;

                return (
                    <span
                        className={`px-2 py-1 rounded-sm text-xs font-medium text-nowrap ${statusClassNames[statusOption.slug] || "bg-gray-100 text-gray-600"}`}>
                        {statusOption.label}
                    </span>
                );
            }
        },
        {key: "created_at", header: "Created At", sortable: true, render: (row) => formatDateTime(row.created_at)},
        {
            key: "actions",
            header: "Actions",
            render: (row) => (
                <div className="flex items-center gap-5">
                    <button onClick={() => handleEditTask(row)}
                            aria-label="Edit task"
                            className="text-gray-500 text-indigo-600 transition-colors cursor-pointer">
                        <Pencil size={16}/>
                    </button>
                    <button onClick={() => handleDeleteTask(row)}
                            aria-label="Delete task"
                            className="text-gray-500 text-red-600 transition-colors cursor-pointer">
                        <Trash2 size={16}/>
                    </button>
                </div>
            ),
        },
    ];

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Tasks</h1>
                <button onClick={handleAddTask}
                        className="inline-flex items-center gap-2 bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors cursor-pointer">
                    <Plus size={16}/>
                    New Task
                </button>
            </div>
            <DatatableCard>
                <Datatable columns={columns} data={taskStore.tasks} sortConfig={taskStore.sortConfig}
                           onSortChange={taskStore.setSortConfig} isLoading={taskStore.isLoading}
                           onFilterChange={taskStore.setFilter} filters={taskStore.filters}
                           emptyMessage="No tasks yet"/>
                <Pagination page={taskStore.page} perPage={taskStore.perPage} total={taskStore.total} onPageChange={taskStore.setPage}/>
            </DatatableCard>
            <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingTask ? "Edit Task" : "New Task"}>
                <TaskForm
                    key={editingTask?.id ?? "create"}
                    initialValues={editingTask}
                    onSubmit={handleSubmitForm}
                    onCancel={handleCloseModal}
                />
            </Modal>
            <ConfirmDialog
                isOpen={!!deletingTask}
                onClose={handleCloseDeleteDialog}
                onConfirm={handleConfirmDelete}
                isConfirming={isDeleting}
                title="Delete Task"
                description={`Are you sure you want to delete "${deletingTask?.title}"? This action cannot be undone.`}
            />
        </div>
    )
}

export default Tasks