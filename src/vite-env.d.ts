/// <reference types="vite/client" />

declare module "vanta/dist/vanta.net.min" {
  export interface VantaEffect {
    destroy: () => void;
    resize?: () => void;
  }
  const NET: (options: Record<string, unknown>) => VantaEffect;
  export default NET;
}
