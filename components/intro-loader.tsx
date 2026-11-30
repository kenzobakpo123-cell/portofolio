export function IntroLoader() {
  return (
    <div className="intro-loader" aria-hidden="true">
      <svg className="intro-lightning" viewBox="0 0 90 470" fill="none">
        <path d="M56 0 23 132l32-8-28 139 40-96-31 6L68 0Z" />
        <path d="m22 132 34-8m3 43-34 96" />
      </svg>
      <div className="intro-copy">
        <span>WELCOME TO MY</span>
        <strong>PORTFOLIO WEBSITE</strong>
        <span className="intro-loading">
          LOADING <i /> 100%
        </span>
        <span className="intro-track">
          <i />
        </span>
      </div>
    </div>
  );
}
