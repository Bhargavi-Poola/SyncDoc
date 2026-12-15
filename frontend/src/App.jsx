import "./App.css";

function App() {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>SyncDoc</h2>

        <button className="new-doc">+ New Document</button>

        <h4>WORKSPACE</h4>

        <div className="menu-item">📄 My Documents</div>
        <div className="menu-item">👥 Shared Documents</div>
        <div className="menu-item">🕘 Recent Documents</div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <h2>My Workspace</h2>
          <div className="profile">BP</div>
        </header>

        <section className="welcome">
          <h1>Welcome to SyncDoc 👋</h1>
          <p>Create, edit and collaborate on documents in real time.</p>
        </section>

        <section className="documents">
          <div className="section-heading">
            <h2>My Documents</h2>
            <button>+ Create Document</button>
          </div>

          <div className="document-card">
            <span>📄</span>
            <div>
              <h3>Technical Specification</h3>
              <p>Start collaborating on your document.</p>
              <small>Recently created</small>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;