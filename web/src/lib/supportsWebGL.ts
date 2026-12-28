let supported: boolean | undefined;

/** O three.js exige WebGL 2. A resposta é guardada: criar contexto custa caro. */
export function supportsWebGL(): boolean {
  if (supported === undefined) {
    const context = document.createElement('canvas').getContext('webgl2');
    supported = context !== null;
    context?.getExtension('WEBGL_lose_context')?.loseContext();
  }
  return supported;
}
