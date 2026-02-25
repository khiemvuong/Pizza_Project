import http from '@/lib/http';

export const mediaService = {
  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return http.post<{ message: string; data: string }>('media/upload', formData);
  }
};
