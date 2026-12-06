import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

export const photoStaticDirectory = '.docusaurus/instagram-static';

export default function instagramPhotos({siteDir}) {
  const source = path.join(siteDir, 'images/instagram');
  const output = path.join(siteDir, photoStaticDirectory, 'img/instagram');

  return {
    name: 'instagram-photos',
    async loadContent() {
      const months = {};
      const folders = (await fs.readdir(source, {withFileTypes: true}))
        .filter((entry) => entry.isDirectory() && /^\d+_\d{4}-\d{2}-\d{2}_/.test(entry.name))
        .map((entry) => entry.name)
        .sort((a, b) => a.split('_')[1].localeCompare(b.split('_')[1]) || a.localeCompare(b));

      await fs.rm(output, {recursive: true, force: true});
      for (const folder of folders) {
        const date = folder.split('_')[1];
        const month = date.slice(0, 7);
        const album = path.join(source, folder);
        const target = path.join(output, folder);
        const files = (await fs.readdir(album))
          .filter((file) => /\.(webp|jpe?g|png)$/i.test(file))
          .sort((a, b) => a.localeCompare(b, 'en', {numeric: true}));
        const caption = await fs.readFile(path.join(album, 'caption.txt'), 'utf8')
          .catch((error) => {
            if (error.code === 'ENOENT') return '';
            throw error;
          });

        await fs.mkdir(path.join(target, 'thumbs'), {recursive: true});
        const photos = await Promise.all(files.map(async (file) => {
          const original = path.join(album, file);
          await Promise.all([
            fs.copyFile(original, path.join(target, file)),
            sharp(original).autoOrient().resize(400, 300, {fit: 'inside', withoutEnlargement: true})
              .webp({quality: 78}).toFile(path.join(target, 'thumbs', file + '.webp')),
          ]);
          return {file, folder};
        }));

        if (photos.length) {
          (months[month] ??= []).push({date, caption: caption.trim(), photos});
        }
      }
      return months;
    },
    async contentLoaded({content, actions}) {
      await actions.createData('months.json', content);
    },
  };
}
