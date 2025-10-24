import { Prisma, PrismaClient } from '@prisma-app/client';
import type { DefaultArgs } from '@prisma-app/client/runtime/library';

if (!global.prisma) {
	global.prisma = new PrismaClient();
}

export default global.prisma as PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>;
