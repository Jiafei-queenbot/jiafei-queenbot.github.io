import { useEffect, useRef, useState } from "react";
import config from "../config";
import "./Gallery.css";

const UNCATEGORIZED = "未分类";
const EMPTY_PHOTOS = [];

function Photo({ photo, lazy = false }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="photo-frame ornate-frame">
      {failed ? (
        <span className="photo-fallback">图片暂不可用</span>
      ) : (
        <img
          src={photo.src}
          alt={photo.title || "相册照片"}
          loading={lazy ? "lazy" : "eager"}
          decoding="async"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}

export default function Gallery() {
  const { photos = EMPTY_PHOTOS, title = "我的相册", subtitle } = config.gallery || {};
  const [category, setCategory] = useState(null);
  const [photoIndex, setPhotoIndex] = useState(null);
  const dialog = useRef(null);
  const categories = [...new Set(photos.map((photo) => photo.category || UNCATEGORIZED))];
  const filtered = category === null
    ? photos
    : photos.filter((photo) => (photo.category || UNCATEGORIZED) === category);
  const current = photoIndex === null ? null : filtered[photoIndex];
  const isOpen = Boolean(current);
  const allSamples = photos.length > 0 && photos.every((photo) => photo.sample);

  useEffect(() => {
    if (isOpen && !dialog.current.open) dialog.current.showModal();
  }, [isOpen]);

  function step(offset) {
    setPhotoIndex((index) => (index + offset + filtered.length) % filtered.length);
  }

  function onDialogKeyDown(event) {
    if (filtered.length < 2) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <section id="gallery" className="section gallery-section" aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-heading gallery-heading">
          <div>
            <h2 id="gallery-title">{title}</h2>
            {subtitle && <p>{subtitle}{allSamples && " · 示例照片"}</p>}
          </div>
          {categories.length > 0 && (
            <div className="gallery-filters" role="group" aria-label="筛选相册">
              <button type="button" aria-pressed={category === null} onClick={() => setCategory(null)}>全部</button>
              {categories.map((name) => (
                <button type="button" key={name} aria-pressed={category === name} onClick={() => setCategory(name)}>
                  {name}
                </button>
              ))}
            </div>
          )}
        </div>

        {filtered.length > 0 ? (
          <ul className="gallery-grid">
            {filtered.map((photo, index) => (
              <li key={`${photo.src}-${index}`}>
                <button type="button" className="gallery-item" aria-label={`查看${photo.title || "相册照片"}`} onClick={() => setPhotoIndex(index)}>
                  <Photo key={photo.src} photo={photo} lazy />
                  <span className="photo-caption">
                    <strong>{photo.title || "相册照片"}</strong>
                    <span>{photo.category || UNCATEGORIZED}{photo.sample && !allSamples && " · 示例"}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-note">相册里还没有照片。</p>
        )}
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={current?.title || "相册照片"}
        onClose={() => setPhotoIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
        onKeyDown={onDialogKeyDown}
      >
        {current && (
          <div className="lightbox-content">
            <button type="button" className="lightbox-close" aria-label="关闭照片" onClick={() => dialog.current.close()}>×</button>
            <Photo key={current.src} photo={current} />
            <div className="lightbox-toolbar">
              <span aria-live="polite">{current.title || "相册照片"} · <span className="lightbox-count pixel-label">{photoIndex + 1}/{filtered.length}</span></span>
              {filtered.length > 1 && (
                <div className="lightbox-controls">
                  <button type="button" aria-label="上一张" onClick={() => step(-1)}>←</button>
                  <button type="button" aria-label="下一张" onClick={() => step(1)}>→</button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
