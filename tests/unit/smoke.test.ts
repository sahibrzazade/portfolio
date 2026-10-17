import { describe, expect, it } from 'vitest';

import Home from '@/app/page';

describe('smoke', () => {
  it('resolves the @ alias and renders the home page element', () => {
    const element = Home();

    expect(element.type).toBe('main');
  });
});
