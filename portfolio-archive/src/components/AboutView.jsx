import { ABOUT_DATA } from '../data/aboutData';

export default function AboutView({ onBack }) {
  return (
    <div className="about-screen-view" role="region" aria-label="About Me">
      <div className="about-topbar">
        <span className="about-channel-label">{ABOUT_DATA.channelLabel}</span>
        <button
          type="button"
          className="about-back-btn"
          onClick={onBack}
          aria-label="Kembali ke beranda"
        >
          {ABOUT_DATA.backLabel}
        </button>
      </div>

      <div className="about-scroll-body">
        <div className="about-content-inner">
          <div className="about-profile-row">
            <div className="about-photo-frame">
              <img
                src={ABOUT_DATA.profileImage}
                alt={ABOUT_DATA.profileImageAlt}
                className="about-photo-img"
              />
            </div>

            <div className="about-bio-col">
              <p className="about-bio-text">{ABOUT_DATA.bio}</p>
            </div>
          </div>

          <hr className="about-dashed-divider" />

          <div className="about-stack-section">
            <h2 className="about-stack-title">{ABOUT_DATA.stackTitle}</h2>
            <ul className="about-stack-list" aria-label={ABOUT_DATA.stackTitle}>
              {ABOUT_DATA.stack.map((item) => (
                <li key={item} className="about-stack-badge">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
