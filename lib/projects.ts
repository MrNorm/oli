/**
 * Projects with a finished write-up, by their slug in the CMS. Only these are shown, so visitors never
 * land on a placeholder. The Projects section and its menu link appear once there is at least one.
 */
export const FINISHED_PROJECTS: readonly string[] = [];

export const isFinishedProject = (slug: string) => FINISHED_PROJECTS.includes(slug);
