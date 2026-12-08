import 'react'

// Permite variáveis CSS customizadas em `style={{ '--reveal-delay': '80ms' }}`
declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined
  }
}
