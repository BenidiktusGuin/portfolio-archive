export default function Clouds() {
  return (
    <>
      {/* Hidden SVG Filter Definition for Risograph / Stippled Cloud Grain */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <filter id="risoCloudFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04"
              numOctaves="5"
              seed="7"
              result="cloudNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="cloudNoise"
              scale="34"
              xChannelSelector="R"
              yChannelSelector="G"
              result="displaced"
            />
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="2"
              seed="19"
              result="stipple"
            />
            <feColorMatrix
              type="matrix"
              values="
                0 0 0 0 0.61
                0 0 0 0 0.66
                0 0 0 0 0.91
                0 0 0 0.85 0"
              in="stipple"
              result="tintedStipple"
            />
            <feComposite
              in="tintedStipple"
              in2="displaced"
              operator="in"
              result="grainCloud"
            />
            <feMerge>
              <feMergeNode in="displaced" />
              <feMergeNode in="grainCloud" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Layered Retro Stippled Clouds (Background layer rising from bottom) */}
      <div className="clouds-layer" aria-hidden="true">
        {/* Bottom Left Cloud Cluster */}
        <svg
          className="cloud-cluster-left cloud-rise-left"
          viewBox="0 0 600 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#risoCloudFilter)">
            <ellipse cx="75" cy="180" rx="85" ry="48" fill="#B5C0F0" opacity="0.65" />
            <ellipse cx="140" cy="240" rx="115" ry="58" fill="#9CA9E8" opacity="0.78" />
            <ellipse cx="90" cy="310" rx="135" ry="72" fill="#9CA9E8" opacity="0.88" />
            <ellipse cx="235" cy="325" rx="125" ry="62" fill="#B5C0F0" opacity="0.75" />
            <ellipse cx="340" cy="365" rx="110" ry="45" fill="#9CA9E8" opacity="0.68" />
            <ellipse cx="42" cy="120" rx="58" ry="34" fill="#B5C0F0" opacity="0.52" />
          </g>
        </svg>

        {/* Bottom Right Cloud Cluster */}
        <svg
          className="cloud-cluster-right cloud-rise-right"
          viewBox="0 0 600 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#risoCloudFilter)">
            <ellipse cx="520" cy="215" rx="105" ry="56" fill="#9CA9E8" opacity="0.75" />
            <ellipse cx="445" cy="275" rx="115" ry="60" fill="#B5C0F0" opacity="0.78" />
            <ellipse cx="515" cy="325" rx="130" ry="68" fill="#9CA9E8" opacity="0.9" />
            <ellipse cx="360" cy="345" rx="120" ry="52" fill="#B5C0F0" opacity="0.7" />
            <ellipse cx="565" cy="145" rx="68" ry="38" fill="#B5C0F0" opacity="0.55" />
          </g>
        </svg>
      </div>
    </>
  );
}
