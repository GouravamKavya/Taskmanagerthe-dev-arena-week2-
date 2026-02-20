const Utils = {
    generateId() {
        return Date.now();
    },

    validateInput(text) {
        if (!text.trim()) {
            alert("Task cannot be empty!");
            return false;
        }
        return true;
    }
};
