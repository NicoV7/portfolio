import { http, HttpResponse } from 'msw';

// Mock API handlers
export const handlers = [
  // Example handler
  http.get('/api/user', () => {
    return HttpResponse.json({
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
    });
  }),
];
