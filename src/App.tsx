/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <div className="content">
      <div className="icon"></div>
      
      <h1>You've gone Incognito</h1>
      
      <p id="subtitle">
        <span>
          Others who use this device won't see your activity, so you can browse more privately. This won't change how data is collected by websites you visit and the services they use, including Google. Downloads, bookmarks and reading list items will be saved.
        </span>
        <a className="learn-more-button" href="https://rickroll.it">Learn more</a>
      </p>
      
      <div id="bulletpoints-wrapper">
        <div className="bulletpoints first">
          Chrome won't save:
          <ul>
            <li>Your browsing history</li>
            <li>Cookies and site data</li>
            <li>Information entered in forms</li>
          </ul>
        </div>
        <div className="bulletpoints">
          Your activity might still be visible to:
          <ul>
            <li>Websites you visit</li>
            <li>Your employer or school</li>
            <li>Your internet service provider</li>
          </ul>
        </div>
      </div>
      
      <div id="cookie-controls">
        <svg viewBox="0 -960 960 960" aria-hidden="true" className="cookie-icon">
          <path d="m637-425-62-62q4-38-23-65.5T487-576l-62-62q13-5 27-7.5t28-2.5q70 0 119 49t49 119q0 14-2.5 28t-8.5 27Zm133 133-52-52q36-28 65.5-61.5T833-480q-49-101-144.5-158.5T480-696q-26 0-51 3t-49 10l-58-58q38-15 77.5-21t80.5-6q143 0 261.5 77.5T912-480q-22 57-58.5 103.5T770-292Zm-2 202L638-220q-38 14-77.5 21t-80.5 7q-143 0-261.5-77.5T48-480q22-57 58-104t84-85L90-769l51-51 678 679-51 51ZM241-617q-35 28-65 61.5T127-480q49 101 144.5 158.5T480-264q26 0 51-3.5t50-9.5l-45-45q-14 5-28 7.5t-28 2.5q-70 0-119-49t-49-119q0-14 3.5-28t6.5-28l-81-81Zm287 89Zm-96 96Z"></path>
        </svg>
        <div id="cookie-controls-description">
          <div id="cookie-controls-header">
            <em>Third-party cookies are blocked</em>
          </div>
          When you're in Incognito mode, sites can't use third-party cookies. If a site that relies on these cookies isn't working, you can <a href="https://rickroll.it">try giving that site temporary access to third-party cookies</a>.
        </div>
      </div>
    </div>
  );
}
