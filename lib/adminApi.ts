import api from "./api";

export const adminApi = {

    // ================= DASHBOARD =================

    dashboard() {
        return api.get("/admin/dashboard");
    },

    userStats() {
        return api.get("/admin/stats/users");
    },

    documentStats() {
        return api.get("/admin/stats/documents");
    },

    // ================= USERS =================

    users(page = 1, limit = 20) {
        return api.get(`/admin/users?page=${page}&limit=${limit}`);
    },

    user(id: string) {
        return api.get(`/admin/users/${id}`);
    },

    updateStatus(id: string, body: any) {
        return api.put(`/admin/users/${id}/status`, body);
    },

    updateRole(id: string, body: any) {
        return api.put(`/admin/users/${id}/role`, body);
    },

    updateStorageQuota(id: string, body: any) {
        return api.put(`/admin/users/${id}/storage-quota`, body);
    },

    deleteUser(id: string) {
        return api.delete(`/admin/users/${id}`);
    },

    // ================= DOCUMENT =================

    documents(page = 1, limit = 20) {
        return api.get(`/admin/documents?page=${page}&limit=${limit}`);
    },

    flagDocument(
        id: string,
        body: {
            reason: string;
            category: string;
        }
    ) {

        return api.post(
            `/admin/documents/${id}/flag`,
            body
        );

    },

    deleteDocument(
        id: string,
        body: {
            reason: string;
            notifyUser: boolean;
        }
    ) {
        return api.delete(
            `/admin/documents/${id}`,
            {
                data: body
            }
        );
    },
    // ================= CATEGORY =================

    categories() {
        return api.get("/categories");
    },

    createCategory(body: any) {
        return api.post("/admin/categories", body);
    },

    updateCategory(id: string, body: any) {
        return api.put(`/admin/categories/${id}`, body);
    },

    deleteCategory(id: string) {
        return api.delete(`/admin/categories/${id}`);
    },

    // ================= NOTIFICATION =================

    notifications() {
        return api.get("/admin/notifications/history");
    },

    sendNotification(body: any) {
        return api.post("/admin/notifications", body);
    },

    // ================= LOGS =================

    extractionLogs(page = 1, limit = 20) {
        return api.get(`/admin/logs/extraction?page=${page}&limit=${limit}`);
    },

    systemLogs(page = 1, limit = 20) {
        return api.get(`/admin/logs/system?page=${page}&limit=${limit}`);
    },

    auditLogs(page = 1, limit = 20) {
        return api.get(`/admin/logs/audit?page=${page}&limit=${limit}`);
    }

}

