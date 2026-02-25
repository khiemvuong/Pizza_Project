import voucherApiRequest from "@/apiRequests/voucher";
import type {
    CreateVoucherBodyType,
    UpdateVoucherBodyType,
} from "@/schemaValidations/voucher.schema";

export const voucherService = {
    getAll: async () => {
        const res = await voucherApiRequest.getAll();
        return res.data;
    },

    getById: async (id: string) => {
        const res = await voucherApiRequest.getById(id);
        return res.data;
    },

    create: (body: CreateVoucherBodyType) => voucherApiRequest.create(body),

    update: (id: string, body: UpdateVoucherBodyType) =>
        voucherApiRequest.update(id, body),

    delete: (id: string) => voucherApiRequest.delete(id),

    validate: (code: string) => voucherApiRequest.validate(code),
};
