import React, {useId, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

export default function BlogPhotoGallery({albums}) {
  const baseUrl = useBaseUrl('/img/instagram/');
  const headingId = useId();
  const dialogTitleId = useId();
  const dialog = useRef(null);
  const opener = useRef(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const photos = albums.flatMap(({date, caption, photos}) =>
    photos.map((photo) => ({...photo, date, caption})),
  );

  const selected = photos[selectedIndex];

  function movePhoto(direction) {
    setSelectedIndex((index) => Math.max(0, Math.min(index + direction, photos.length - 1)));
  }

  return (
    <section className={styles.gallery} aria-labelledby={headingId}>
      <h2 id={headingId}>Photos from the month</h2>
      <div className={styles.grid}>
        {photos.map(({file, folder, date}, index) => (
          <a
            key={folder + '/' + file}
            href={baseUrl + folder + '/' + file}
            aria-label={`Open photo ${index + 1} from ${date}`}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              opener.current = event.currentTarget;
              setSelectedIndex(index);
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
          setSelectedIndex(null);
          opener.current?.focus();
        }}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          movePhoto(event.key === 'ArrowLeft' ? -1 : 1);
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
              {photos.length > 1 && (
                <div className={styles.viewerNavigation}>
                  <button type="button" aria-disabled={selectedIndex === 0} onClick={() => movePhoto(-1)}>
                    Previous
                  </button>
                  <span aria-live="polite">Photo {selectedIndex + 1} of {photos.length}</span>
                  <button
                    type="button"
                    aria-disabled={selectedIndex === photos.length - 1}
                    onClick={() => movePhoto(1)}>
                    Next
                  </button>
                </div>
              )}
              <img
                src={baseUrl + selected.folder + '/' + selected.file}
                alt={`Instagram photo from ${selected.date}`}
              />
              {selected.caption && <p>{selected.caption}</p>}
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
