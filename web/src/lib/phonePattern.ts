/** Celular brasileiro, com ou sem +55, DDD entre parênteses e separadores. */
export const phonePattern =
  /(?<![\w.])(?:\+?55[\s.-]?)?\(?\d{2}\)?[\s.-]?9[\s.-]?\d{4}[\s.-]?\d{4}(?!\w)/;
