const { MongoMemoryServer } = require('mongodb-memory-server');

module.exports = async () => {
  process.env.JWT_SECRET = 'test-jwt-secret-for-testing-only';
  process.env.JWT_REFRESH_SECRET = 'test-jwt-refresh-secret-for-testing-only';
  process.env.NODE_ENV = 'test';
  process.env.LOG_LEVEL = 'silent';

  const mongod = await MongoMemoryServer.create();
  process.env.MONGODB_URI = mongod.getUri();
  global.__MONGOD__ = mongod;
};
