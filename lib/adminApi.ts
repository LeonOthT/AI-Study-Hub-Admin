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

    userDetail(id: string) {
        return api.get(`/admin/users/${id}`);
    },

    deleteUser(id: string) {
        return api.delete(`/admin/users/${id}`, {
            data: {
                reason: "Admin deleted user",
                notifyUser: false,
            },
        });
    },

    updateStatus(id: string, body: any) {
        return api.put(`/admin/users/${id}/status`, body);
    },

    updateRole(id: string, body: any) {
        return api.put(`/admin/users/${id}/role`, body);
    },

    updateUserStorage(id: string, body: any) {
        return api.put(`/admin/users/${id}/storage-quota`, body);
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

    notifications(page = 1, limit = 20) {
        return api.get(`/admin/notifications?page=${page}&limit=${limit}`);
    },

    sendNotification(body: {
        title: string;
        body: string;
        type: string;
        priority: string;
        target: string;
        recipientIds?: string[];
        refEntity?: string;
        refEntityId?: string;
        actionUrl?: string;
        sendEmail: boolean;
    }) {
        return api.post("/admin/notifications", body);
    },

    // ================= LOGS =================

    getAuditLogs(params?: any) {
        return api.get("/admin/logs/audit", {
            params,
        });
    },

    getExtractionLogs(params?: any) {
        return api.get("/admin/logs/extraction", {
            params,
        });
    },

    getSystemLogs(params?: any) {
        return api.get("/admin/logs/system", {
            params,
        });
    },

}

