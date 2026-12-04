import React, {useId, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

export default function BlogPhotoGallery({albums}) {
  const baseUrl = useBaseUrl('/img/instagram/');
  const headingId = useId();
  const dialogTitleId = useId();
  const dialog = useRef(null);
  const opener = useRef(null);
  const [selected, setSelected] = useState(null);
  const photos = albums.flatMap(({date, caption, photos}) =>
    photos.map((photo) => ({...photo, date, caption})),
  );

  return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!rotating) return undefined;
    const timer = window.setInterval(() => {
      setPage((current) => (current + 1) % pageCount);
    }, rotationDelay);
    return () => window.clearInterval(timer);
  }, [pageCount, rotating]);

  function move(direction) {
    setPage((current) => (current + direction + pageCount) % pageCount);
  }

  const first = page * photosPerPage;
  const visible = photos.slice(first, first + photosPerPage);

  return (
    <section className={styles.gallery} aria-labelledby={headingId}>
      <h2 id={headingId}>Photos from the month</h2>
      <div className={styles.grid}>
        {photos.map(({file, folder, date, caption}, index) => (
          <a
            key={folder + '/' + file}
            href={baseUrl + folder + '/' + file}
            aria-label={`Open photo ${index + 1} from ${date}`}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              opener.current = event.currentTarget;
              setSelected({src: event.currentTarget.href, date, caption});
              dialog.current.showModal();
            }}>
            <img src={baseUrl + folder + '/thumbs/' + file + '.webp'} alt="" loading="lazy" />
          </a>
        ))}
      </div>
      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-labelledby={dialogTitleId}
        onClose={() => {
          setSelected(null);
          opener.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}>
        <div className={styles.viewerContent}>
          <div className={styles.viewerHeader}>
            <strong id={dialogTitleId}>Photo from {selected?.date}</strong>
            <button type="button" autoFocus onClick={() => dialog.current.close()}>Close</button>
          </div>
          {selected && (
            <>
              <img src={selected.src} alt={`Instagram photo from ${selected.date}`} />
              {selected.caption && <p>{selected.caption}</p>}
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
