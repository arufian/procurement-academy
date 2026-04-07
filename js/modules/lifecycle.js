const { useState } = React;

function LifecycleModule() {
  const { markModuleComplete } = useApp();
  const [activeStep, setActiveStep] = useState(0);
  const [animatingStep, setAnimatingStep] = useState(null);

  React.useEffect(() => {
    markModuleComplete('lifecycle');
  }, []);

  const steps = [
    {
      title: 'Need Identification',
      icon: '🔍',
      description: 'Someone in the company realizes they need something—materials, services, or equipment.',
      details: 'This is where it all begins. An employee, department, or system identifies a need. For example, the IT department needs new laptops, or the factory needs more raw materials.',
      example: 'The marketing team needs 500 branded pens for an upcoming event.',
      tip: 'Clear need identification prevents unnecessary purchases and waste.'
    },
    {
      title: 'Purchase Requisition',
      icon: '📝',
      description: 'The need is formally documented and submitted for approval.',
      details: 'A Purchase Requisition (PR) is created—an internal document that describes what is needed, how many, when it is needed, and why. This goes through an approval process before any money is spent.',
      example: 'PR-2024-0156: 500 branded pens, needed by March 15, budget: $750',
      tip: 'A good PR includes all details needed to make a smart buying decision.'
    },
    {
      title: 'Supplier Selection',
      icon: '🏪',
      description: 'Finding and evaluating potential suppliers who can fulfill the need.',
      details: 'The procurement team researches suppliers, sends out Requests for Quotation (RFQs), compares prices, quality, delivery times, and terms. They may negotiate to get the best deal.',
      example: 'Three pen suppliers quoted: Supplier A ($1.20/pen), Supplier B ($1.10/pen), Supplier C ($1.35/pen with free logo printing)',
      tip: 'Lowest price is not always the best value. Consider quality, reliability, and total cost.'
    },
    {
      title: 'Purchase Order',
      icon: '📋',
      description: 'An official order is sent to the chosen supplier.',
      details: 'Once a supplier is selected and approved, a Purchase Order (PO) is created. This is a legally binding document that specifies exactly what is being ordered, quantities, prices, delivery dates, and payment terms.',
      example: 'PO-2024-0089: Supplier C, 500 pens @ $1.35 each, delivery by March 15, Net 30 payment',
      tip: 'The PO protects both buyer and supplier by clearly defining expectations.'
    },
    {
      title: 'Goods Receipt',
      icon: '📦',
      description: 'The ordered items are received and inspected.',
      details: 'When the supplier delivers the goods, the receiving team checks that everything matches the PO—correct items, quantities, and condition. Any discrepancies are noted and reported.',
      example: 'Received 500 pens on March 14. All items match PO. Quality check passed.',
      tip: 'Never skip the inspection step. Catching errors early saves money and headaches.'
    },
    {
      title: 'Invoice Processing',
      icon: '💳',
      description: 'The supplier sends an invoice, and it is verified before payment.',
      details: 'The supplier sends a bill (invoice). Before paying, the company performs a "three-way match"—comparing the PO, the receipt, and the invoice to ensure everything aligns.',
      example: 'Invoice #INV-4521: $675 for 500 pens. Matches PO and receipt. Approved for payment.',
      tip: 'Three-way matching prevents overpayment and fraud.'
    },
    {
      title: 'Payment',
      icon: '💰',
      description: 'Payment is made to the supplier according to agreed terms.',
      details: 'Once the three-way match is complete and approved, payment is processed according to the agreed terms (e.g., Net 30 means payment within 30 days). Early payment discounts may apply.',
      example: 'Payment of $675 processed on April 10 (within Net 30 terms from March 14 delivery).',
      tip: 'Paying on time maintains good supplier relationships and may earn early payment discounts.'
    },
    {
      title: 'Record Keeping & Review',
      icon: '📊',
      description: 'Documentation is archived and the procurement is reviewed for improvements.',
      details: 'All procurement documents are stored for audit purposes. The process is reviewed to identify lessons learned, supplier performance is evaluated, and data is analyzed for future improvements.',
      example: 'Supplier C rated 4.5/5 for quality and delivery. Added to preferred supplier list.',
      tip: 'Good records make future procurements faster and help build better supplier relationships.'
    }
  ];

  return (
    <div className="fade-in">
      <div className="module-header">
        <h1>The Procurement Lifecycle</h1>
        <p>Every purchase follows a journey. Click each step to explore what happens.</p>
      </div>

      <div className="info-box">
        <strong>Interactive Guide:</strong> Click on any step below to see detailed information, real-world examples, and pro tips. The procurement lifecycle typically has 7-8 stages.
      </div>

      <div className="diagram-container" style={{ marginTop: '32px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px', justifyContent: 'center' }}>
          {steps.map((step, index) => (
            <div
              key={index}
              className={`diagram-step ${activeStep === index ? 'active' : ''}`}
              onClick={() => setActiveStep(index)}
              style={{ flex: '1 1 120px', maxWidth: '180px', flexDirection: 'column', textAlign: 'center', padding: '12px' }}
            >
              <div className={`diagram-step-number ${activeStep === index ? 'active' : ''}`} style={{ margin: '0 auto 8px' }}>
                {step.icon}
              </div>
              <div style={{ fontSize: '12px', fontWeight: '600' }}>{step.title}</div>
            </div>
          ))}
        </div>

        <div style={{ borderTop: '2px solid var(--cream-dark)', paddingTop: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
            <div style={{ fontSize: '48px', flexShrink: '0' }}>{steps[activeStep].icon}</div>
            <div style={{ flex: '1' }}>
              <h3 style={{ fontSize: '22px', marginBottom: '8px' }}>
                Step {activeStep + 1}: {steps[activeStep].title}
              </h3>
              <p style={{ fontSize: '16px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                {steps[activeStep].description}
              </p>
              
              <div style={{ background: 'var(--cream)', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '16px' }}>
                <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--navy)' }}>📖 What Happens</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{steps[activeStep].details}</p>
              </div>

              <div style={{ background: 'var(--info-light)', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '16px' }}>
                <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--info)' }}>💡 Real-World Example</h4>
                <div style={{ fontSize: '13px', fontFamily: 'JetBrains Mono', background: 'var(--white)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
                  {steps[activeStep].example}
                </div>
              </div>

              <div style={{ background: 'var(--success-light)', padding: '12px 16px', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--success)' }}>
                <p style={{ fontSize: '13px', color: 'var(--success)', fontWeight: '600' }}>
                  💡 {steps[activeStep].tip}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
        <button 
          className="btn btn-secondary" 
          onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
          disabled={activeStep === 0}
        >
          ← Previous Step
        </button>
        <span style={{ color: 'var(--text-secondary)', fontSize: '14px', alignSelf: 'center' }}>
          Step {activeStep + 1} of {steps.length}
        </span>
        <button 
          className="btn btn-primary" 
          onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
          disabled={activeStep === steps.length - 1}
        >
          Next Step →
        </button>
      </div>
    </div>
  );
}
