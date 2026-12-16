// crypto.randomUUID is only exposed in secure contexts (https/localhost), so keep a fallback.
const uniqueId = (): string => {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return crypto.randomUUID();
    }
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
};

export default uniqueId;
