import {useActionState, useState} from "react";
import useStatusStore from "../../store/statusStore";

const initialFormState = { message: null, errors: {} };

function TaskForm({ initialValues, onSubmit, onCancel }) {
    const statuses = useStatusStore((state) => state.statuses);

    const [values, setValues] = useState({
        title: initialValues?.title ?? "",
        description: initialValues?.description ?? "",
        status: initialValues?.status ?? "",
    });

    const handleChange = (field, value) => {
        setValues((prev) => ({ ...prev, [field]: value }));
    };

    const [formState, submitAction, isPending] = useActionState(async (previousState) => {
        const payload = {
            title: values.title,
            description: values.description,
            status: Number(values.status),
        };

        const result = await onSubmit(payload);

        if (result.success) {
            return initialFormState;
        }

        return { message: result.message, errors: result.errors };
    }, initialFormState);

    return (
        <form action={submitAction} className="flex flex-col gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Title
                </label>
                <input
                    type="text"
                    name="title"
                    value={values.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    className={`w-full text-sm border rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                        formState.errors?.title
                            ? "border-red-400 focus:ring-red-400"
                            : "border-gray-300 focus:ring-indigo-500"
                    }`}
                />
                {formState.errors?.title && (
                    <p className="text-xs text-red-600 mt-1">{formState.errors.title}</p>
                )}
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                </label>
                <textarea
                    name="description"
                    value={values.description}
                    onChange={(e) => handleChange("description", e.target.value)}
                    rows={3}
                    className={`w-full text-sm border rounded-md px-3 py-2 focus:outline-none focus:ring-2 ${
                        formState.errors?.description
                            ? "border-red-400 focus:ring-red-400"
                            : "border-gray-300 focus:ring-indigo-500"
                    }`}
                />
                {formState.errors?.description && (
                    <p className="text-xs text-red-600 mt-1">{formState.errors.description}</p>
                )}
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                </label>
                <select
                    name="status"
                    value={values.status}
                    onChange={(e) => handleChange("status", e.target.value)}
                    className={`w-full text-sm border rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 ${
                        formState.errors?.status ? "border-red-400 focus:ring-red-400" : "border-gray-300 focus:ring-indigo-500"
                    }`}>
                    <option value="" disabled>
                        Select a status
                    </option>
                    {statuses.map((status) => (
                        <option key={status.value} value={status.value}>
                            {status.label}
                        </option>
                    ))}
                </select>
                {formState.errors?.status && (
                    <p className="text-xs text-red-600 mt-1">{formState.errors.status}</p>
                )}
            </div>

            {formState.errors.length === 0 && (formState.message && (
                <p className="text-sm text-red-600">{formState.message}</p>
            ))}

            <div className="flex justify-end gap-2 mt-2">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-100 transition-colors cursor-pointer">
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={isPending}
                    className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors disabled:opacity-50 cursor-pointer">
                    {isPending ? "Saving..." : "Save"}
                </button>
            </div>
        </form>
    );
}

export default TaskForm;