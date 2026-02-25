import { TokenPayload } from '@/types/jwt.types'
import { type FastifyRequest, FastifyInstance, FastifyReply } from 'fastify'

declare global {
  interface BigInt {
    toJSON(): string
  }
}

declare module 'fastify' {
  interface FastifyInstance {}
  interface FastifyRequest {
    decodedAccessToken?: TokenPayload
  }
}
