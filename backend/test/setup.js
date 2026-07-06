const { connectTestDB, clearTestDB, disconnectTestDB } = require('./helpers/mongo');

beforeAll(async () => {
  await connectTestDB();
});

afterAll(async () => {
  await disconnectTestDB();
});

afterEach(async () => {
  await clearTestDB();
});
