// URLs are /posts/<slug>-<cuid>
export const routeParams = params => ({ ...params, cuid: params.slugCuid?.split('-').pop() });
