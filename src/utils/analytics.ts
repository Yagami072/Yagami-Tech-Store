export const trackEvent = (eventName: string, data?: Record<string, any>) => {
  // Aquí es donde conectaremos Google Analytics, Facebook Pixel o PostHog.
  // Por ahora, dejamos la infraestructura lista y registramos en consola en desarrollo.
  if (process.env.NODE_ENV !== 'production') {
    console.log(`📊 [Analytics] ${eventName}`, data || '');
  }
  
  // // Ejemplo de integración real futura con Google Analytics:
  // if (typeof window !== 'undefined' && (window as any).gtag) {
  //   (window as any).gtag('event', eventName, data);
  // }
};
