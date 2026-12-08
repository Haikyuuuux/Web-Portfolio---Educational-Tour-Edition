/// <reference types="vite/client" />

declare module 'virtual:public-images' {
  export interface PublicImageRecord {
    folder: string
    filename: string
    url: string
  }

  const publicImages: PublicImageRecord[]
  export default publicImages
}
