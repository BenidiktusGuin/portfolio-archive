import { ABOUT_DATA } from '../data/aboutData';
import { UI_TEXT } from '../data/translations';

export default function AboutView({ language, onBack }) {
  const ui = UI_TEXT[language];
  const content = ABOUT_DATA[language];

  return (
    <div className="about-screen-view" role="region" aria-label={ui.about.regionLabel}>
      <div className="about-topbar">
        <span className="about-channel-label">{ABOUT_DATA.channelLabel}</span>
        <button
          type="button"
          className="about-back-btn"
          onClick={onBack}
          aria-label={ui.about.backAria}
        >
          {ui.about.backLabel}
        </button>
      </div>

      <div className="about-scroll-body">
        <div className="about-content-inner">
          <div className="about-profile-row">
            <div className="about-photo-frame">
              <img
                src={ABOUT_DATA.profileImage}
                alt={ui.about.profileAlt}
                className="about-photo-img"
              />
            </div>

            <div className="about-bio-col">
              <p className="about-bio-text">{content.bio}</p>
            </div>
          </div>

          <hr className="about-dashed-divider" />

          <div className="about-stack-section">
            <h2 className="about-stack-title">{content.stackTitle}</h2>
            <ul className="about-stack-list" aria-label={content.stackTitle}>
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
