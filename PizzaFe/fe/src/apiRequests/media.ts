import http from '@/lib/http';
import type { UploadMediaResType } from '@/schemaValidations/media.schema';

const mediaApiRequest = {
  upload: (formData: FormData) =>
    http.post<UploadMediaResType>('/media/upload', formData),
};

export default mediaApiRequest;
