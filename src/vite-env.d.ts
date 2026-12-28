/// <reference types="vite/client" />

// Vite only declares lowercase image extensions; the photos in pictures/Id use .JPG.
declare module '*.JPG' {
  const src: string;
  export default src;
}
