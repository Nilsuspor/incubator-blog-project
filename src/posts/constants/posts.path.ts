// Базовый путь модуля водителей (задаётся при подключении роутера в setup-app).
export const POSTS_PATH = '/posts';

// Относительные под-маршруты внутри роутера водителей — чтобы не хардкодить строки.
export const POSTS_ROUTES = {
  ROOT: '',
  BY_ID: '/:id',
  POST_COMMENTS: '/:id/comments',
  LIKE_FOR_POST:'/:id/like-status'
} as const;