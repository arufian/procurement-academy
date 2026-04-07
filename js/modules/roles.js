const { useState } = React;

function RolesModule() {
  const { markModuleComplete } = useApp();
  const [selectedRole, setSelectedRole] = useState(null);

  React.useEffect(() => {
    markModuleComplete('roles');
  }, []);

  const roles = [
    {
      id: 'requestor',
      title: 'Requestor',
      icon: '🙋',
      description: 'The person who needs something and starts the procurement process.',
      department: 'Any Department',
      tasks: [
        'Identifies a business need',
        'Creates a Purchase Requisition (PR)',
        'Provides specifications and justification',
        'Confirms receipt of goods/services',
        'Reports any issues with delivered items'
      ],
      example: 'Sarah from Marketing needs 500 promotional pens for a trade show. She creates a PR describing what she needs.',
      authority: 'Can request purchases but cannot approve or place orders'
    },
    {
      id: 'approver',
      title: 'Approver / Manager',
      icon: '✅',
      description: 'The person who reviews and approves purchase requests based on budget and business need.',
      department: 'Management',
      tasks: [
        'Reviews Purchase Requisitions',
        'Checks budget availability',
        'Validates business justification',
        'Approves or rejects requests',
        'Escalates high-value requests'
      ],
      example: 'Sarah\'s manager reviews the PR for pens, confirms the budget exists, and approves it.',
      authority: 'Can approve purchases up to their spending limit (e.g., $5,000)'
    },
    {
      id: 'procurement',
      title: 'Procurement Specialist',
      icon: '🛒',
      description: 'The professional who manages the buying process, finds suppliers, and negotiates terms.',
      department: 'Procurement / Purchasing',
      tasks: [
        'Sources and evaluates suppliers',
        'Sends RFQs and compares quotes',
        'Negotiates prices and terms',
        'Creates Purchase Orders (POs)',
        'Manages supplier relationships',
        'Ensures compliance with policies'
      ],
      example: 'The procurement team sends RFQs to 3 pen suppliers, compares quotes, and selects the best option.',
      authority: 'Can place orders and negotiate with suppliers on behalf of the company'
    },
    {
      id: 'receiving',
      title: 'Receiving Clerk',
      icon: '📦',
      description: 'The person who receives, inspects, and records incoming goods.',
      department: 'Warehouse / Receiving',
      tasks: [
        'Receives deliveries from suppliers',
        'Inspects goods for damage',
        'Verifies quantities match the PO',
        'Creates Goods Receipt records',
        'Reports discrepancies or damages',
        'Stores goods appropriately'
      ],
      example: 'When the pens arrive, the receiving clerk counts them, checks quality, and records the receipt.',
      authority: 'Can accept or reject deliveries based on inspection results'
    },
    {
      id: 'ap',
      title: 'Accounts Payable',
      icon: '💰',
      description: 'The team that processes invoices and makes payments to suppliers.',
      department: 'Finance / Accounting',
      tasks: [
        'Receives and reviews invoices',
        'Performs three-way matching',
        'Resolves invoice discrepancies',
        'Processes payments on time',
        'Maintains payment records',
        'Manages supplier payment terms'
      ],
      example: 'AP receives the invoice from the pen supplier, matches it to the PO and receipt, then processes payment.',
      authority: 'Can approve payments that match POs and receipts'
    },
    {
      id: 'vendor',
      title: 'Vendor / Supplier',
      icon: '🏪',
      description: 'The external company or person that provides the goods or services.',
      department: 'External',
      tasks: [
        'Responds to RFQs with quotes',
        'Fulfills purchase orders',
        'Delivers goods on time',
        'Issues invoices for payment',
        'Provides warranties and support',
        'Maintains quality standards'
      ],
      example: 'Quality Pens Co. receives the PO, manufactures the pens, delivers them, and sends an invoice.',
      authority: 'External party with contractual obligations per the PO'
    }
  ];

  return (
    <div className="fade-in">
      <div className="module-header">
        <h1>Roles & Responsibilities</h1>
        <p>Procurement is a team effort. Each person plays a specific role in the process.</p>
      </div>

      <div className="info-box">
        <strong>Segregation of Duties:</strong> Notice that the person who requests something is different from the person who approves it, who orders it, who receives it, and who pays for it. This separation prevents fraud and errors.
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', margin: '32px 0' }}>
        {roles.map(role => (
          <div 
            key={role.id}
            className="role-card"
            onClick={() => setSelectedRole(selectedRole === role.id ? null : role.id)}
            style={{ cursor: 'pointer', border: selectedRole === role.id ? '2px solid var(--amber)' : '2px solid transparent' }}
          >
            <div className="role-avatar">{role.icon}</div>
            <h3 style={{ fontSize: '16px' }}>{role.title}</h3>
            <p style={{ fontSize: '12px', color: 'var(--text-light)' }}>{role.department}</p>
            <span style={{ fontSize: '12px', color: 'var(--amber)', fontWeight: '600' }}>
              {selectedRole === role.id ? 'Click to close' : 'Click to learn more →'}
            </span>
          </div>
        ))}
      </div>

      {selectedRole && (
        <div className="card fade-in" style={{ marginTop: '24px' }}>
          {(() => {
            const role = roles.find(r => r.id === selectedRole);
            return (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                  <div style={{ fontSize: '48px' }}>{role.icon}</div>
                  <div>
                    <h2 style={{ fontSize: '24px', marginBottom: '4px' }}>{role.title}</h2>
                    <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{role.department}</span>
                  </div>
                </div>

                <p style={{ fontSize: '16px', color: 'var(--text-secondary)', marginBottom: '24px' }}>{role.description}</p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
                  <div>
                    <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Key Responsibilities</h3>
                    <ul className="role-tasks">
                      {role.tasks.map((task, i) => (
                        <li key={i} style={{ marginBottom: '10px' }}>{task}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div style={{ background: 'var(--info-light)', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '16px' }}>
                      <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--info)' }}>📖 Real-World Example</h4>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{role.example}</p>
                    </div>

                    <div style={{ background: 'var(--cream)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
                      <h4 style={{ fontSize: '14px', marginBottom: '8px' }}>🔑 Authority Level</h4>
                      <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{role.authority}</p>
                    </div>
                  </div>
                </div>
              </>
            );
          })()}
        </div>
      )}

      <div className="key-concept" style={{ marginTop: '40px' }}>
        <h3>Why Role Separation Matters</h3>
        <p>If the same person could request, approve, order, receive, AND pay for something, it would be very easy to commit fraud. By splitting responsibilities, each person acts as a check on the others. This is called <strong style={{ color: 'var(--amber)' }}>Segregation of Duties</strong>—a fundamental principle of internal controls.</p>
      </div>
    </div>
  );
}
