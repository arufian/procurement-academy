const { useState } = React;

function Sidebar() {
  const { currentModule, setCurrentModule, modules, completedModules, progress } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const sections = ['Basics', 'Core', 'Practice', 'Advanced', 'Assessment'];

  return (
    <>
      <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>
      
      <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(false)} />
      
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="logo-icon">P</div>
            <div className="logo-text">
              <h2>Procurement</h2>
              <span>Academy</span>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {sections.map(section => (
            <div key={section} className="nav-section">
              <div className="nav-section-title">{section}</div>
              {modules.filter(m => m.section === section).map(module => (
                <div
                  key={module.id}
                  className={`nav-item ${currentModule === module.id ? 'active' : ''} ${completedModules.includes(module.id) ? 'completed' : ''}`}
                  onClick={() => { setCurrentModule(module.id); setIsOpen(false); }}
                >
                  <div className="nav-icon">{module.icon}</div>
                  <span>{module.title}</span>
                </div>
              ))}
            </div>
          ))}
        </nav>

        <div className="nav-progress">
          <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: `${progress}%` }} />
          </div>
          <div className="progress-text">{progress}% Complete</div>
        </div>
      </aside>
    </>
  );
}

function App() {
  const { currentModule } = useApp();

  const moduleNames = {
    overview: 'What is Procurement?',
    lifecycle: 'Procurement Lifecycle',
    documents: 'Key Documents',
    roles: 'Roles & Responsibilities',
    simulation: 'Interactive Simulation',
    matching: 'Three-Way Matching',
    approvals: 'Approval Workflows',
    vendors: 'Vendor Management',
    quiz: 'Final Quiz'
  };

  const renderModule = () => {
    switch (currentModule) {
      case 'overview': return <OverviewModule />;
      case 'lifecycle': return <LifecycleModule />;
      case 'documents': return <DocumentsModule />;
      case 'roles': return <RolesModule />;
      case 'simulation': return <SimulationModule />;
      case 'matching': return <MatchingModule />;
      case 'approvals': return <ApprovalsModule />;
      case 'vendors': return <VendorsModule />;
      case 'quiz': return <QuizModule />;
      default: return <OverviewModule />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <header className="content-header">
          <div className="breadcrumb">
            <span>Procurement Academy</span>
            <span>›</span>
            <span className="breadcrumb-current">{moduleNames[currentModule]}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Interactive Learning Platform
            </span>
          </div>
        </header>
        <div className="content-body">
          {renderModule()}
        </div>
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AppProvider>
    <App />
  </AppProvider>
);
