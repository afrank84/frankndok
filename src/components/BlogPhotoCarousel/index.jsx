import React, {useEffect, useId, useRef, useState} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const photosPerPage = 3;
const rotationDelay = 5000;

export default function BlogPhotoCarousel({albums}) {
  const baseUrl = useBaseUrl('/img/instagram/');
  const headingId = useId();
  const dialogTitleId = useId();
  const dialog = useRef(null);
  const opener = useRef(null);
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [selected, setSelected] = useState(null);
  const photos = albums.flatMap(({date, caption, photos}) =>
    photos.map((photo) => ({...photo, date, caption})),
  );
  const pageCount = Math.ceil(photos.length / photosPerPage);
  const rotating = pageCount > 1 && !paused && !hovered && !focused && !selected;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPaused(preference.matches);
    update();
    preference.addEventListener('change', update);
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
    <section className={styles.carousel} aria-labelledby={headingId}>
      <h2 id={headingId}>Photos from the month</h2>
      {pageCount > 1 && (
        <div className={styles.controls}>
          <button type="button" onClick={() => setPaused(!paused)}>
            {paused ? 'Play' : 'Pause'}
          </button>
          <button type="button" onClick={() => move(-1)}>Previous</button>
          <button type="button" onClick={() => move(1)}>Next</button>
          <span aria-live={rotating ? 'off' : 'polite'}>
            {first + 1}–{first + visible.length} of {photos.length}
          </span>
        </div>
      )}
      <div
        className={styles.row}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
        }}>
        {visible.map(({file, folder, date, caption}, index) => (
          <a
            key={folder + '/' + file}
            href={baseUrl + folder + '/' + file}
            aria-label={`Open photo ${first + index + 1} from ${date}`}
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
