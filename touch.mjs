// Ejecuta el mismo recorrido con controles táctiles y movimiento reducido.
process.argv.push('--touch')
await import('./test.mjs')
