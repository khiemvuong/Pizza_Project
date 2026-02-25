import orderApiRequest from "@/apiRequests/order";
import type {
    CreateOrderBodyType,
    UpdateOrderStatusBodyType,
} from "@/schemaValidations/order.schema";

export const orderService = {
    getAll: async (params?: { customer_id?: string; status?: string }) => {
        const res = await orderApiRequest.getAll(params);
        return res.data;
    },

    getById: async (id: string) => {
        const res = await orderApiRequest.getById(id);
        return res.data;
    },

    create: (body: CreateOrderBodyType) => orderApiRequest.create(body),

    updateStatus: (id: string, body: UpdateOrderStatusBodyType) =>
        orderApiRequest.updateStatus(id, body),

    delete: (id: string) => orderApiRequest.delete(id),
};
