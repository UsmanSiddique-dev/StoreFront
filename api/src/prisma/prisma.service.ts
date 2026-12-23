import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  constructor() {
    const adapter = new PrismaPg({
      connectionString: process.env.DATABASE_URL,
    });
    super({
      adapter,
      log:
        process.env.NODE_ENV === 'development'
          ? ['query', 'error', 'warn']
          : ['error'],
    });
  }
  async onModuleInit() {
    await this.$connect();
    console.log('Database connected successfully!');
  }
  async onModuleDestroy() {
    await this.$disconnect();
    console.log('Database disconnected');
  }
  async cleanDatabase() {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('Cannot clean database in production');
    }
    return this.$transaction([
      this.orderItem.deleteMany(),
      this.cartItem.deleteMany(),
      this.payment.deleteMany(),

      // 2. Delete mid-level records
      this.order.deleteMany(),
      this.cart.deleteMany(),
      this.product.deleteMany(),

      // 3. Delete top-level parent records last
      this.category.deleteMany(),
      this.user.deleteMany(),
    ]);
  }
}
