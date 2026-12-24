import { setupServer } from "msw/node";

// Intercepta HTTP (/api/presign y el PUT a S3). Firebase se mockea con vi.mock.
export const server = setupServer();
