import { MongoMemoryServer } from 'mongodb-memory-server';

declare global {
  namespace Express {
    interface Request {
      user?: {
        email: string;
        id: string;
      };
    }
  }

  var __MONGOD__: MongoMemoryServer | undefined;
}
