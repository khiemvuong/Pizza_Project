import { imagekitClient } from '@/libs/imagekit'
import { MultipartFile } from '@fastify/multipart'
import { toFile } from '@imagekit/nodejs'
import path from 'path'

export const uploadImage = async (data: MultipartFile) => {
  // Đọc toàn bộ buffer từ stream multipart
  const chunks: Buffer[] = []
  for await (const chunk of data.file) {
    chunks.push(Buffer.from(chunk))
  }

  if (data.file.truncated) {
    throw new Error('Giới hạn file là 10MB')
  }

  const buffer = Buffer.concat(chunks)
  const ext = path.extname(data.filename) || '.jpg'
  const uniqueName = `pizza-${Date.now()}${ext}`

  const fileForUpload = await toFile(buffer, uniqueName)

  const resp = await imagekitClient.files.upload({
    file: fileForUpload,
    fileName: uniqueName,
    folder: '/pizza-chain'
  })

  return (resp as any).url as string
}
