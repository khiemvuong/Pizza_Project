import authApiRequest from "@/apiRequests/auth";
import accountApiRequest from "@/apiRequests/account";
import type { LoginBodyType } from "@/schemaValidations/auth.schema";

export const authService = {
    login: (body: LoginBodyType) => authApiRequest.login(body),

    logout: (refreshToken: string) => authApiRequest.logout({ refreshToken }),

    refreshToken: (refreshToken: string) =>
        authApiRequest.refreshToken({ refreshToken }),
};

export const accountService = {
    getAccountList: async () => accountApiRequest.getAll(),

    getById: async (id: string) => {
        const res = await accountApiRequest.getById(id);
        return res.data;
    },

    me: async () => {
        const res = await accountApiRequest.me();
        return res.data;
    },

    updateMe: (body: Parameters<typeof accountApiRequest.updateMe>[0]) =>
        accountApiRequest.updateMe(body),

    changePassword: (
        body: Parameters<typeof accountApiRequest.changePassword>[0],
    ) => accountApiRequest.changePassword(body),

    delete: (id: string) => accountApiRequest.delete(id),

    create: (body: Parameters<typeof accountApiRequest.create>[0]) =>
        accountApiRequest.create(body),

    update: (id: string, body: Parameters<typeof accountApiRequest.update>[1]) =>
        accountApiRequest.update(id, body),
};
