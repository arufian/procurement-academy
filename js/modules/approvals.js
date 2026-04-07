const { useState } = React;

function ApprovalsModule() {
  const { markModuleComplete } = useApp();
  const [selectedScenario, setSelectedScenario] = useState(0);
  const [showFlow, setShowFlow] = useState(false);

  React.useEffect(() => {
    markModuleComplete('approvals');
  }, []);

  const scenarios = [
    {
      title: 'Small Purchase',
      amount: '$500',
      description: 'Office supplies for the marketing team',
      threshold: 5000,
      flow: [
        { role: 'Requestor', action: 'Creates PR', icon: '🙋' },
        { role: 'Manager', action: 'Approves (≤$5K)', icon: '✅' },
        { role: 'Procurement', action: 'Creates PO', icon: '🛒' },
        { role: 'Supplier', action: 'Delivers', icon: '📦' }
      ],
      explanation: 'Small purchases under the manager\'s approval limit only need one level of approval. This keeps things fast and efficient.'
    },
    {
      title: 'Medium Purchase',
      amount: '$15,000',
      description: 'New laptops for the engineering team',
      threshold: 10000,
      flow: [
        { role: 'Requestor', action: 'Creates PR', icon: '🙋' },
        { role: 'Manager', action: 'Approves (≤$5K)', icon: '✅' },
        { role: 'Director', action: 'Approves (≤$25K)', icon: '✅' },
        { role: 'Procurement', action: 'Creates PO', icon: '🛒' },
        { role: 'Supplier', action: 'Delivers', icon: '📦' }
      ],
      explanation: 'Medium purchases exceed the manager\'s limit, so they need director-level approval. Each level adds a layer of oversight.'
    },
    {
      title: 'Large Purchase',
      amount: '$75,000',
      description: 'Manufacturing equipment for the factory',
      threshold: 50000,
      flow: [
        { role: 'Requestor', action: 'Creates PR', icon: '🙋' },
        { role: 'Manager', action: 'Approves (≤$5K)', icon: '✅' },
        { role: 'Director', action: 'Approves (≤$25K)', icon: '✅' },
        { role: 'VP', action: 'Approves (≤$100K)', icon: '✅' },
        { role: 'Procurement', action: 'Creates PO', icon: '🛒' },
        { role: 'Supplier', action: 'Delivers', icon: '📦' }
      ],
      explanation: 'Large purchases require executive-level approval. The higher the amount, the more scrutiny it gets.'
    },
    {
      title: 'Capital Expenditure',
      amount: '$250,000',
      description: 'New warehouse facility lease',
      threshold: 100000,
      flow: [
        { role: 'Requestor', action: 'Creates PR', icon: '🙋' },
        { role: 'Manager', action: 'Approves', icon: '✅' },
        { role: 'Director', action: 'Approves', icon: '✅' },
        { role: 'VP', action: 'Approves', icon: '✅' },
        { role: 'CFO', action: 'Approves (≤$500K)', icon: '✅' },
        { role: 'Procurement', action: 'Creates PO', icon: '🛒' },
        { role: 'Supplier', action: 'Delivers', icon: '📦' }
      ],
      explanation: 'Capital expenditures (CapEx) are major investments. They require the highest level of approval and often board-level review.'
    }
  ];

  const approvalLimits = [
    { role: 'Manager', limit: '$5,000', color: '#27ae60' },
    { role: 'Director', limit: '$25,000', color: '#2980b9' },
    { role: 'VP', limit: '$100,000', color: '#8e44ad' },
    { role: 'CFO', limit: '$500,000', color: '#d4a843' },
    { role: 'CEO/Board', limit: '$500,000+', color: '#e74c3c' }
  ];

  const scenario = scenarios[selectedScenario];

  return (
    <div className="fade-in">
      <div className="module-header">
        <h1>Approval Workflows</h1>
        <p>Who needs to approve a purchase? It depends on how much it costs.</p>
      </div>

      <div className="key-concept">
        <h3>Approval Thresholds</h3>
        <p>Companies set spending limits for each management level. Purchases above a person's limit must be approved by someone higher up. This ensures appropriate oversight for every dollar spent.</p>
      </div>

      <div style={{ margin: '32px 0' }}>
        <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Approval Authority Matrix</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '12px' }}>
          {approvalLimits.map((level, i) => (
            <div key={i} style={{ background: 'var(--white)', padding: '20px', borderRadius: 'var(--radius-md)', textAlign: 'center', boxShadow: 'var(--shadow-sm)', borderTop: `4px solid ${level.color}` }}>
              <div style={{ fontSize: '24px', marginBottom: '8px' }}>
                {i === 0 && '👤'}
                {i === 1 && '👔'}
                {i === 2 && '🏢'}
                {i === 3 && '💼'}
                {i === 4 && '👑'}
              </div>
              <h4 style={{ fontSize: '14px', marginBottom: '4px' }}>{level.role}</h4>
              <span style={{ fontSize: '16px', fontWeight: '700', color: level.color }}>{level.limit}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="info-box">
        <strong>Try Different Scenarios:</strong> Click each scenario below to see how the approval chain changes based on the purchase amount.
      </div>

      <div style={{ display: 'flex', gap: '12px', margin: '24px 0', flexWrap: 'wrap' }}>
        {scenarios.map((s, i) => (
          <button
            key={i}
            className={`btn ${selectedScenario === i ? 'btn-amber' : 'btn-secondary'}`}
            onClick={() => { setSelectedScenario(i); setShowFlow(false); }}
          >
            {s.title} ({s.amount})
          </button>
        ))}
      </div>

      <div className="card" style={{ marginTop: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
          <div>
            <h3 style={{ fontSize: '22px', marginBottom: '4px' }}>{scenario.title}: {scenario.amount}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>{scenario.description}</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowFlow(!showFlow)}>
            {showFlow ? 'Hide Flow' : 'Show Approval Flow'}
          </button>
        </div>

        {showFlow && (
          <div className="fade-in">
            <div className="approval-flow">
              {scenario.flow.map((step, i) => (
                <React.Fragment key={i}>
                  <div className="approval-node">
                    <div style={{ fontSize: '24px', marginBottom: '8px' }}>{step.icon}</div>
                    <h4>{step.role}</h4>
                    <span>{step.action}</span>
                  </div>
                  {i < scenario.flow.length - 1 && (
                    <div className="approval-arrow">→</div>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div style={{ background: 'var(--cream)', padding: '20px', borderRadius: 'var(--radius-md)', marginTop: '24px' }}>
              <h4 style={{ fontSize: '14px', marginBottom: '8px' }}>📖 Why This Flow?</h4>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{scenario.explanation}</p>
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', margin: '32px 0' }}>
        <div className="card">
          <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>🚀 Emergency Purchases</h3>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
            Sometimes urgent purchases are needed. Most companies have an emergency procurement process:
          </p>
          <ul style={{ fontSize: '13px', color: 'var(--text-secondary)', paddingLeft: '20px' }}>
            <li>Verbal approval from manager first</li>
            <li>Written PR submitted within 24 hours</li>
            <li>Procurement processes immediately</li>
            <li>Full documentation required afterward</li>
          </ul>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>⚠️ Split Purchases</h3>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
            <strong>Never</strong> split a large purchase into smaller ones to avoid approval limits. This is called "splitting" and is a serious policy violation.
          </p>
          <div style={{ background: 'var(--error-light)', padding: '12px', borderRadius: 'var(--radius-sm)', fontSize: '13px', color: 'var(--error)' }}>
            Example: Ordering 3 separate $4,000 items instead of one $12,000 order to avoid director approval.
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>📋 Blanket Orders</h3>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
            For recurring purchases, companies use blanket purchase orders—one PO that covers multiple deliveries over time.
          </p>
          <div style={{ background: 'var(--info-light)', padding: '12px', borderRadius: 'var(--radius-sm)', fontSize: '13px', color: 'var(--info)' }}>
            Example: One PO for $50,000 of office supplies to be delivered monthly over a year.
          </div>
        </div>
      </div>
    </div>
  );
}
