import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://aniketraj.dev', lastModified: new Date() },
    { url: 'https://aniketraj.dev/#about', lastModified: new Date() },
    { url: 'https://aniketraj.dev/#skills', lastModified: new Date() },
    { url: 'https://aniketraj.dev/#projects', lastModified: new Date() },
    { url: 'https://aniketraj.dev/#experience', lastModified: new Date() },
    { url: 'https://aniketraj.dev/#leadership', lastModified: new Date() },
    { url: 'https://aniketraj.dev/#contact', lastModified: new Date() },
  ];
}
