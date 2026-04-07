const { useState } = React;

function VendorsModule() {
  const { markModuleComplete } = useApp();
  const [activeTab, setActiveTab] = useState('selection');
  const [selectedVendor, setSelectedVendor] = useState(null);

  React.useEffect(() => {
    markModuleComplete('vendors');
  }, []);

  const vendors = [
    {
      id: 1,
      name: 'Quality Pens Co.',
      category: 'Promotional Items',
      rating: 4.5,
      onTime: 98,
      quality: 99,
      price: 'Competitive',
      status: 'Preferred',
      since: '2020',
      strengths: ['Fast delivery', 'High quality', 'Good communication'],
      weaknesses: ['Limited product range']
    },
    {
      id: 2,
      name: 'TechSupply Direct',
      category: 'IT Equipment',
      rating: 4.2,
      onTime: 95,
      quality: 97,
      price: 'Market Rate',
      status: 'Approved',
      since: '2021',
      strengths: ['Wide product range', 'Technical support', 'Volume discounts'],
      weaknesses: ['Slower delivery times']
    },
    {
      id: 3,
      name: 'Office Essentials Ltd.',
      category: 'Office Supplies',
      rating: 3.8,
      onTime: 88,
      quality: 92,
      price: 'Low Cost',
      status: 'Approved',
      since: '2019',
      strengths: ['Low prices', 'Next-day delivery'],
      weaknesses: ['Quality inconsistencies', 'Poor customer service']
    },
    {
      id: 4,
      name: 'Global Print Solutions',
      category: 'Printing Services',
      rating: 4.7,
      onTime: 99,
      quality: 99.5,
      price: 'Premium',
      status: 'Preferred',
      since: '2018',
      strengths: ['Exceptional quality', 'Rush orders available', 'Design support'],
      weaknesses: ['Higher prices', 'Minimum order quantities']
    },
    {
      id: 5,
      name: 'Budget Supplies Inc.',
      category: 'Office Supplies',
      rating: 2.9,
      onTime: 75,
      quality: 80,
      price: 'Lowest',
      status: 'Under Review',
      since: '2022',
      strengths: ['Very low prices'],
      weaknesses: ['Frequent delays', 'Quality issues', 'Poor communication']
    }
  ];

  const evaluationCriteria = [
    { criterion: 'Price Competitiveness', weight: '25%', description: 'How do their prices compare to market rates?' },
    { criterion: 'Quality', weight: '25%', description: 'Do their products/services meet our standards?' },
    { criterion: 'Delivery Performance', weight: '20%', description: 'Do they deliver on time and in full?' },
    { criterion: 'Responsiveness', weight: '15%', description: 'How quickly do they respond to inquiries and issues?' },
    { criterion: 'Financial Stability', weight: '10%', description: 'Are they financially sound and likely to stay in business?' },
    { criterion: 'Compliance', weight: '5%', description: 'Do they meet regulatory and ethical requirements?' }
  ];

  return (
    <div className="fade-in">
      <div className="module-header">
        <h1>Vendor Management</h1>
        <p>Choosing and managing the right suppliers is critical to procurement success.</p>
      </div>

      <div className="tabs">
        <div className={`tab ${activeTab === 'selection' ? 'active' : ''}`} onClick={() => setActiveTab('selection')}>
          Supplier Selection
        </div>
        <div className={`tab ${activeTab === 'evaluation' ? 'active' : ''}`} onClick={() => setActiveTab('evaluation')}>
          Vendor Evaluation
        </div>
        <div className={`tab ${activeTab === 'relationship' ? 'active' : ''}`} onClick={() => setActiveTab('relationship')}>
          Relationship Management
        </div>
      </div>

      {activeTab === 'selection' && (
        <div className="fade-in">
          <div className="key-concept">
            <h3>Why Supplier Selection Matters</h3>
            <p>Choosing the right supplier is one of the most important decisions in procurement. The wrong supplier can cause delays, quality issues, and cost overruns. The right supplier becomes a valuable partner.</p>
          </div>

          <h3 style={{ fontSize: '18px', margin: '32px 0 16px' }}>Steps to Select a Supplier</h3>
          
          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Define Requirements</h3>
                <p>Clearly specify what you need—quantity, quality standards, delivery timeline, and budget. Vague requirements lead to wrong supplier choices.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Market Research</h3>
                <p>Identify potential suppliers through industry directories, referrals, trade shows, and online searches. Create a long list of candidates.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Request for Information (RFI)</h3>
                <p>Send an RFI to gather basic information about suppliers—their capabilities, experience, and capacity.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Request for Quotation (RFQ)</h3>
                <p>Send detailed RFQs to shortlisted suppliers. Compare their quotes on price, terms, and delivery.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">5</div>
              <div className="step-content">
                <h3>Evaluate & Select</h3>
                <p>Score each supplier against your criteria. Don't just pick the cheapest—consider total value.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">6</div>
              <div className="step-content">
                <h3>Negotiate & Contract</h3>
                <p>Negotiate terms, finalize the agreement, and add the supplier to your approved vendor list.</p>
              </div>
            </div>
          </div>

          <div className="info-box warning" style={{ marginTop: '24px' }}>
            <strong>Common Mistake:</strong> Always choosing the lowest bidder. The cheapest supplier often costs more in the long run due to quality issues, delays, and poor service.
          </div>
        </div>
      )}

      {activeTab === 'evaluation' && (
        <div className="fade-in">
          <div className="info-box">
            <strong>Vendor Scorecard:</strong> Companies track supplier performance using key metrics. Below is a sample vendor list with performance data.
          </div>

          <div style={{ overflowX: 'auto', marginTop: '24px' }}>
            <table className="vendor-table">
              <thead>
                <tr>
                  <th>Supplier</th>
                  <th>Category</th>
                  <th>Rating</th>
                  <th>On-Time %</th>
                  <th>Quality %</th>
                  <th>Price Level</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {vendors.map(vendor => (
                  <tr 
                    key={vendor.id} 
                    onClick={() => setSelectedVendor(selectedVendor === vendor.id ? null : vendor.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td style={{ fontWeight: '600' }}>{vendor.name}</td>
                    <td>{vendor.category}</td>
                    <td>
                      <span style={{ color: vendor.rating >= 4 ? 'var(--success)' : vendor.rating >= 3.5 ? 'var(--warning)' : 'var(--error)', fontWeight: '700' }}>
                        {vendor.rating}/5
                      </span>
                    </td>
                    <td>{vendor.onTime}%</td>
                    <td>{vendor.quality}%</td>
                    <td>{vendor.price}</td>
                    <td>
                      <span className={`badge ${
                        vendor.status === 'Preferred' ? 'badge-success' : 
                        vendor.status === 'Approved' ? 'badge-info' : 
                        'badge-warning'
                      }`}>
                        {vendor.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {selectedVendor && (
            <div className="card fade-in" style={{ marginTop: '24px' }}>
              {(() => {
                const vendor = vendors.find(v => v.id === selectedVendor);
                return (
                  <>
                    <h3 style={{ fontSize: '20px', marginBottom: '16px' }}>{vendor.name}</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                      <div style={{ background: 'var(--cream)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
                        <div style={{ fontSize: '12px', color: 'var(--text-light)', marginBottom: '4px' }}>Overall Rating</div>
                        <div style={{ fontSize: '24px', fontWeight: '700', color: vendor.rating >= 4 ? 'var(--success)' : 'var(--warning)' }}>{vendor.rating}/5</div>
                      </div>
                      <div style={{ background: 'var(--cream)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
                        <div style={{ fontSize: '12px', color: 'var(--text-light)', marginBottom: '4px' }}>On-Time Delivery</div>
                        <div style={{ fontSize: '24px', fontWeight: '700' }}>{vendor.onTime}%</div>
                      </div>
                      <div style={{ background: 'var(--cream)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
                        <div style={{ fontSize: '12px', color: 'var(--text-light)', marginBottom: '4px' }}>Quality Rate</div>
                        <div style={{ fontSize: '24px', fontWeight: '700' }}>{vendor.quality}%</div>
                      </div>
                      <div style={{ background: 'var(--cream)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
                        <div style={{ fontSize: '12px', color: 'var(--text-light)', marginBottom: '4px' }}>Customer Since</div>
                        <div style={{ fontSize: '24px', fontWeight: '700' }}>{vendor.since}</div>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div>
                        <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--success)' }}>✓ Strengths</h4>
                        <ul style={{ fontSize: '13px', color: 'var(--text-secondary)', paddingLeft: '20px' }}>
                          {vendor.strengths.map((s, i) => <li key={i}>{s}</li>)}
                        </ul>
                      </div>
                      <div>
                        <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--error)' }}>⚠ Weaknesses</h4>
                        <ul style={{ fontSize: '13px', color: 'var(--text-secondary)', paddingLeft: '20px' }}>
                          {vendor.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                        </ul>
                      </div>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          <h3 style={{ fontSize: '18px', margin: '32px 0 16px' }}>Evaluation Criteria</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '12px' }}>
            {evaluationCriteria.map((c, i) => (
              <div key={i} style={{ background: 'var(--white)', padding: '16px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', borderLeft: '4px solid var(--amber)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <strong style={{ fontSize: '14px' }}>{c.criterion}</strong>
                  <span style={{ fontSize: '14px', color: 'var(--amber)', fontWeight: '700' }}>{c.weight}</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'relationship' && (
        <div className="fade-in">
          <div className="key-concept">
            <h3>Supplier Relationship Management (SRM)</h3>
            <p>Good procurement is not just about buying—it is about building partnerships. Strong supplier relationships lead to better prices, priority treatment, innovation, and reliability.</p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', margin: '32px 0' }}>
            <div className="card">
              <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>🤝 Preferred Suppliers</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                Suppliers who consistently perform well get preferred status:
              </p>
              <ul style={{ fontSize: '13px', color: 'var(--text-secondary)', paddingLeft: '20px' }}>
                <li>More business volume</li>
                <li>Faster payment terms</li>
                <li>Longer contracts</li>
                <li>Joint improvement projects</li>
              </ul>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>📊 Performance Reviews</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                Regular reviews keep suppliers accountable:
              </p>
              <ul style={{ fontSize: '13px', color: 'var(--text-secondary)', paddingLeft: '20px' }}>
                <li>Quarterly scorecard reviews</li>
                <li>Annual business reviews</li>
                <li>Corrective action plans</li>
                <li>Continuous improvement goals</li>
              </ul>
            </div>

            <div className="card">
              <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>⚠️ Risk Management</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                Protect your supply chain:
              </p>
              <ul style={{ fontSize: '13px', color: 'var(--text-secondary)', paddingLeft: '20px' }}>
                <li>Never rely on a single supplier</li>
                <li>Have backup suppliers ready</li>
                <li>Monitor supplier financial health</li>
                <li>Plan for supply disruptions</li>
              </ul>
            </div>
          </div>

          <div className="info-box success">
            <strong>Pro Tip:</strong> The best procurement professionals treat suppliers as partners, not adversaries. When suppliers succeed, your company succeeds too.
          </div>
        </div>
      )}
    </div>
  );
}
