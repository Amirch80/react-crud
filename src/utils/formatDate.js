export function formatDate(isoString, options = {}) {
    if (!isoString) return "- - -";

    const date = new Date(isoString);

    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        ...options,
    });
}

export function formatDateTime(isoString) {
    if (!isoString) return "- - -";

    const date = new Date(isoString);

    return date.toLocaleString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
}