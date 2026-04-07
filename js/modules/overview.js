const { useState } = React;

function OverviewModule() {
  const { markModuleComplete } = useApp();
  const [showMore, setShowMore] = useState(false);

  React.useEffect(() => {
    markModuleComplete('overview');
  }, []);

  return (
    <div className="fade-in">
      <div className="module-header">
        <h1>What is Procurement?</h1>
        <p>Understanding the foundation of how organizations buy what they need to operate.</p>
      </div>

      <div className="key-concept">
        <h3>The Simple Definition</h3>
        <p>Procurement is the process of finding, agreeing to terms, and acquiring goods, services, or works from an external source. In simpler terms: <strong>it's how businesses buy things.</strong></p>
      </div>

      <div className="info-box">
        <strong>Think of it this way:</strong> When you need groceries, you don't just grab the first item you see. You make a list, compare prices, check quality, and pay. Procurement is the same process—but for businesses, and with more structure.
      </div>

      <h2 style={{ marginTop: '40px', marginBottom: '20px' }}>Why Does Procurement Matter?</h2>
      
      <div className="card-grid">
        <div className="card">
          <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>💰 Cost Savings</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Good procurement can save companies 10-25% on purchases. That's money that can be invested elsewhere.</p>
        </div>
        <div className="card">
          <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>🛡️ Risk Management</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Proper processes prevent fraud, ensure quality, and protect the company from bad suppliers.</p>
        </div>
        <div className="card">
          <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>📋 Compliance</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Following rules and regulations keeps the company legal and ethical in all purchases.</p>
        </div>
        <div className="card">
          <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>⚡ Efficiency</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Streamlined processes mean faster delivery, less waste, and happier teams.</p>
        </div>
      </div>

      <h2 style={{ marginTop: '40px', marginBottom: '20px' }}>Procurement vs. Purchasing</h2>
      
      <div className="comparison-table">
        <div className="comparison-item">
          <h4>Purchasing</h4>
          <ul>
            <li>Transactional (buying things)</li>
            <li>Short-term focus</li>
            <li>Price-driven</li>
            <li>Reactive</li>
          </ul>
        </div>
        <div className="comparison-item">
          <h4>Procurement</h4>
          <ul>
            <li>Strategic (managing relationships)</li>
            <li>Long-term focus</li>
            <li>Value-driven</li>
            <li>Proactive</li>
          </ul>
        </div>
      </div>

      <div className="info-box success" style={{ marginTop: '32px' }}>
        <strong>Key Insight:</strong> Purchasing is just one part of procurement. Procurement includes everything from identifying needs to managing supplier relationships after the purchase.
      </div>

      <h2 style={{ marginTop: '40px', marginBottom: '20px' }}>Types of Procurement</h2>
      
      <div className="card-grid">
        <div className="card">
          <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>Direct Procurement</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '12px' }}>Buying raw materials or components that go directly into the products you sell.</p>
          <div className="doc-example">
            Example: A car manufacturer buying steel, tires, and engines
          </div>
        </div>
        <div className="card">
          <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>Indirect Procurement</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '12px' }}>Buying goods and services that keep the business running but aren't part of the final product.</p>
          <div className="doc-example">
            Example: Office supplies, IT equipment, cleaning services
          </div>
        </div>
        <div className="card">
          <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>Services Procurement</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '12px' }}>Hiring people or companies to do work rather than buying physical goods.</p>
          <div className="doc-example">
            Example: Consulting firms, contractors, maintenance services
          </div>
        </div>
      </div>

      <div style={{ marginTop: '40px', textAlign: 'center' }}>
        <button className="btn btn-amber" onClick={() => setShowMore(!showMore)}>
          {showMore ? 'Show Less' : 'Learn More About Procurement Terms'}
        </button>
        
        {showMore && (
          <div className="card" style={{ marginTop: '24px', textAlign: 'left' }}>
            <h3 style={{ marginBottom: '16px' }}>Essential Procurement Glossary</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
              <div>
                <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--amber-dark)' }}>PO (Purchase Order)</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>An official document sent to a supplier to order goods or services</p>
              </div>
              <div>
                <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--amber-dark)' }}>PR (Purchase Requisition)</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>An internal request to buy something, before a PO is created</p>
              </div>
              <div>
                <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--amber-dark)' }}>RFQ (Request for Quotation)</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Asking suppliers to quote prices for specific items</p>
              </div>
              <div>
                <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--amber-dark)' }}>Three-Way Match</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Comparing PO, Receipt, and Invoice before paying</p>
              </div>
              <div>
                <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--amber-dark)' }}>Vendor/Supplier</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>A company or person that sells goods or services</p>
              </div>
              <div>
                <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--amber-dark)' }}>Approval Workflow</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>The chain of people who must approve a purchase</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
