import { describe, expect, it } from 'vitest';
import { responsiveImage } from './responsive-images';
import hero from '@/assets/myanmar-hero-desktop.png.asset.json';

describe('managed responsive images', () => {
  it('does not pair local covers with old Lovable variants', () => {
    expect(responsiveImage(hero.url)).toBeUndefined();
    expect(responsiveImage('https://academy.example/covers/marketing-strategy.webp')).toBeUndefined();
  });
  it('leaves custom CMS images unchanged', () => {
    expect(responsiveImage('https://example.com/owned-image.jpg')).toBeUndefined();
    expect(responsiveImage(undefined)).toBeUndefined();
  });
});
