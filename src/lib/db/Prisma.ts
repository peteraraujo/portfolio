import { PrismaClient } from '@prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';

declare global {
    // eslint-disable-next-line no-var
    var prisma: PrismaClient | undefined;
}

/**
 * Initializes and returns a Prisma Client instance with a MariaDB adapter.
 * Configures the database connection pooling using the connection string.
 *
 * @returns {PrismaClient} Prisma Client instance.
 */
const createPrismaClient = (): PrismaClient => {
    if (!process.env.DATABASE_URL) {
        throw new Error('DATABASE_URL environment variable is required.');
    }

    const databaseUrl = new URL(process.env.DATABASE_URL);

    const adapter = new PrismaMariaDb({
        host: databaseUrl.hostname,
        port: parseInt(databaseUrl.port || '3306', 10),
        user: databaseUrl.username,
        password: databaseUrl.password,
        database: databaseUrl.pathname.slice(1),
        connectionLimit: 10,
    });

    return new PrismaClient({ adapter });
};

const prisma = global.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== 'production') {
    global.prisma = prisma;
}

export default prisma;
