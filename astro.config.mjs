import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://canberkbolat.com',
  trailingSlash: 'ignore',
  // Stiller her sayfanın içine gömülür. Ayrı bir CSS dosyası olsaydı, tarayıcının önbelleğindeki
  // eski sayfa her yayından sonra artık var olmayan dosyayı isteyip stilsiz görünebilirdi.
  build: { inlineStylesheets: 'always' },
});
