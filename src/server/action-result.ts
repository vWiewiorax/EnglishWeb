export type ActionResult<T = undefined> =
  | ({ ok: true } & (T extends undefined ? { data?: never } : { data: T }))
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

export function actionError(error: string, fieldErrors?: Record<string, string[]>) {
  return { ok: false as const, error, fieldErrors };
}

export const GENERIC_ERROR = "Coś poszło nie tak. Spróbuj ponownie za chwilę.";
