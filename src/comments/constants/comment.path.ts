export const COMMENT_PATH = '/comments'

export const COMMENTS_ROUTES = {
    ROOT: '',
    BY_ID: '/:id',
    LIKE_FOR_COMMENT: '/:id/like-status'
} as const;