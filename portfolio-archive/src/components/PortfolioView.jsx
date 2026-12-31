import { useCallback, useEffect, useRef, useState } from 'react';
import projectPlaceholder from '../assets/project-placeholder.svg';
import { PROJECTS } from '../data/projects';

function formatChannelSlug(title) {
  return title
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

const SWIPE_THRESHOLD = 45;

export default function PortfolioView({ onBack, onChannelChange }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [switchFlash, setSwitchFlash] = useState(0);
  const [failedImages, setFailedImages] = useState({});

  const scrollRef = useRef(null);
  const touchStartRef = useRef(null);

  const total = PROJECTS.length;
  const currentProject = PROJECTS[activeIndex] ?? PROJECTS[0];
  const canNavigate = total > 1;

  const goToIndex = useCallback(
    (nextIndex) => {
      if (total <= 1) return;
      const wrapped = ((nextIndex % total) + total) % total;
      if (wrapped === activeIndex) return;
      setActiveIndex(wrapped);
      setSwitchFlash((n) => n + 1);
      if (scrollRef.current) {
        scrollRef.current.scrollTop = 0;
      }
      onChannelChange?.();
    },
    [activeIndex, total, onChannelChange],
  );

  const handlePrev = useCallback(() => {
    goToIndex(activeIndex - 1);
  }, [activeIndex, goToIndex]);

  const handleNext = useCallback(() => {
    goToIndex(activeIndex + 1);
  }, [activeIndex, goToIndex]);

  useEffect(() => {
    if (!canNavigate) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [canNavigate, handlePrev, handleNext]);

  const handleTouchStart = (e) => {
    if (!canNavigate || e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e) => {
    if (!canNavigate || !touchStartRef.current || e.changedTouches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) >= SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  if (!currentProject) return null;

  const channelHeader = `► ${currentProject.channel} // ${formatChannelSlug(currentProject.title)}`;
  const repoUrl = currentProject.links?.repo?.trim() ?? '';
  const demoUrl = currentProject.links?.demo?.trim() ?? '';
  const hasLinks = Boolean(repoUrl || demoUrl);
  const imageSrc = failedImages[currentProject.image]
    ? projectPlaceholder
    : currentProject.image || projectPlaceholder;

  return (
    <div
      className="portfolio-screen-view"
      role="region"
      aria-label="Portfolio"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Brief ~0.15s static flash when switching channels */}
      {switchFlash > 0 && (
        <div
          key={switchFlash}
          className="portfolio-switch-flash"
          aria-hidden="true"
        />
      )}

      {/* Pinned top bar inside TV screen */}
      <div className="portfolio-topbar">
        <span className="portfolio-channel-label">{channelHeader}</span>
        <button
          type="button"
          className="portfolio-back-btn"
          onClick={onBack}
          aria-label="Kembali ke beranda"
        >
          [ &lt; BACK ]
        </button>
      </div>

      {/* Scrollable project details */}
      <div className="portfolio-scroll-body" ref={scrollRef}>
        <article
          key={currentProject.id}
          className={`portfolio-content-inner${switchFlash > 0 ? ' is-switching' : ''}`}
        >
          <div className="portfolio-hero-grid">
            <div className="portfolio-left-col">
              <div className="portfolio-shot-frame">
                <img
                  src={imageSrc}
                  alt={`Screenshot proyek ${currentProject.title}`}
                  className="portfolio-shot-img"
                  onError={() => {
                    if (
                      currentProject.image &&
                      !failedImages[currentProject.image]
                    ) {
                      setFailedImages((prev) => ({
                        ...prev,
                        [currentProject.image]: true,
                      }));
                    }
                  }}
                />
              </div>

              {hasLinks && (
                <div className="portfolio-links">
                  {repoUrl && (
                    <a
                      href={repoUrl}
                      target={repoUrl.startsWith('http') ? '_blank' : undefined}
                      rel={
                        repoUrl.startsWith('http') ? 'noreferrer' : undefined
                      }
                      className="portfolio-link-btn"
                    >
                      [ REPO ]
                    </a>
                  )}
                  {demoUrl && (
                    <a
                      href={demoUrl}
                      target={demoUrl.startsWith('http') ? '_blank' : undefined}
                      rel={
                        demoUrl.startsWith('http') ? 'noreferrer' : undefined
                      }
                      className="portfolio-link-btn"
                    >
                      [ DEMO ]
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="portfolio-meta-col">
              <div className="portfolio-meta-line">
                <span>{currentProject.year}</span>
                <span aria-hidden="true">&bull;</span>
                <span>{currentProject.category}</span>
              </div>
              <h2 className="portfolio-project-title">{currentProject.title}</h2>
              <p className="portfolio-description">
                {currentProject.description}
              </p>
            </div>
          </div>

          <hr className="portfolio-dashed-divider" />

          <div className="portfolio-stack-block">
            <h3 className="portfolio-section-label">TECH STACK</h3>
            <ul className="portfolio-stack-list" aria-label="Tech stack">
              {currentProject.stack.map((item) => (
                <li key={item} className="portfolio-stack-badge">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>

      {/* Pinned bottom channel switcher bar */}
      <div className="portfolio-bottombar" aria-label="Channel navigation">
        <button
          type="button"
          className="portfolio-nav-btn"
          onClick={handlePrev}
          disabled={!canNavigate}
          aria-label="Proyek sebelumnya"
        >
          &lt; PREV
        </button>

        <div
          className="portfolio-indicators"
          role="tablist"
          aria-label="Indikator channel proyek"
        >
          <span aria-hidden="true" className="portfolio-indicator-bracket">
            [
          </span>
          {PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`${project.channel} ${project.title}`}
              className={`portfolio-dot-btn${idx === activeIndex ? ' is-active' : ''}`}
              onClick={() => goToIndex(idx)}
            >
              {idx === activeIndex ? '●' : '○'}
            </button>
          ))}
          <span aria-hidden="true" className="portfolio-indicator-bracket">
            ]
          </span>
        </div>

        <button
          type="button"
          className="portfolio-nav-btn"
          onClick={handleNext}
          disabled={!canNavigate}
          aria-label="Proyek berikutnya"
        >
          NEXT &gt;
        </button>
      </div>
    </div>
  );
}
