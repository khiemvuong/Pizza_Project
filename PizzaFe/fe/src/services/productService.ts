import productApiRequest from "@/apiRequests/product";
import menuApiRequest from "@/apiRequests/menu";
import type {
    CreateProductBodyType,
    UpdateProductBodyType,
} from "@/schemaValidations/product.schema";
import type {
    CreateMenuBodyType,
    UpdateMenuBodyType,
} from "@/schemaValidations/menu.schema";

export const productService = {
    getAll: async () => {
        const res = await productApiRequest.getAll();
        return res.data;
    },

    getById: async (id: string) => {
        const res = await productApiRequest.getById(id);
        return res.data;
    },

    create: (body: CreateProductBodyType) => productApiRequest.create(body),

    update: (id: string, body: UpdateProductBodyType) =>
        productApiRequest.update(id, body),

    delete: (id: string) => productApiRequest.delete(id),
};

export const menuService = {
    getAll: async () => {
        const res = await menuApiRequest.getAll();
        return res.data;
    },

    getById: async (id: string) => {
        const res = await menuApiRequest.getById(id);
        return res.data;
    },

    create: (body: CreateMenuBodyType) => menuApiRequest.create(body),

    update: (id: string, body: UpdateMenuBodyType) =>
        menuApiRequest.update(id, body),

    delete: (id: string) => menuApiRequest.delete(id),
};
