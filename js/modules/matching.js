const { useState } = React;

function MatchingModule() {
  const { markModuleComplete } = useApp();
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedColumn, setSelectedColumn] = useState(null);
  const [matches, setMatches] = useState({});
  const [wrongMatches, setWrongMatches] = useState([]);
  const [completed, setCompleted] = useState(false);
  const [attempts, setAttempts] = useState(0);

  React.useEffect(() => {
    markModuleComplete('matching');
  }, []);

  const poData = {
    poNumber: 'PO-2024-0089',
    supplier: 'Quality Pens Co.',
    items: [
      { name: 'Branded Pens', qty: 500, price: 1.35, total: 675.00 },
    ],
    subtotal: 675.00,
    tax: 54.00,
    total: 729.00,
    deliveryDate: 'March 15, 2024',
    paymentTerms: 'Net 30'
  };

  const receiptData = {
    grNumber: 'GR-2024-0234',
    poReference: 'PO-2024-0089',
    date: 'March 14, 2024',
    items: [
      { name: 'Branded Pens', qty: 500, condition: 'Good' },
    ],
    receivedBy: 'Maria Garcia',
    discrepancies: 'None'
  };

  const invoiceData = {
    invoiceNumber: 'INV-4521',
    poReference: 'PO-2024-0089',
    date: 'March 14, 2024',
    dueDate: 'April 13, 2024',
    items: [
      { name: 'Branded Pens', qty: 500, price: 1.35, total: 675.00 },
    ],
    subtotal: 675.00,
    tax: 54.00,
    total: 729.00
  };

  const matchFields = [
    { id: 'poRef', label: 'PO Reference', po: 'PO-2024-0089', receipt: 'PO-2024-0089', invoice: 'PO-2024-0089' },
    { id: 'qty', label: 'Quantity', po: '500', receipt: '500', invoice: '500' },
    { id: 'price', label: 'Unit Price', po: '$1.35', receipt: 'N/A', invoice: '$1.35' },
    { id: 'total', label: 'Total Amount', po: '$729.00', receipt: 'N/A', invoice: '$729.00' },
    { id: 'item', label: 'Item Description', po: 'Branded Pens', receipt: 'Branded Pens', invoice: 'Branded Pens' },
  ];

  const [matchedFields, setMatchedFields] = useState({});

  const handleFieldClick = (fieldId, column) => {
    if (matchedFields[fieldId]) return;

    if (!selectedItem) {
      setSelectedItem(fieldId);
      setSelectedColumn(column);
    } else if (selectedItem === fieldId) {
      setSelectedItem(null);
      setSelectedColumn(null);
    } else if (selectedItem !== fieldId && selectedColumn !== column) {
      setAttempts(attempts + 1);
      if (selectedItem === fieldId) {
        setMatchedFields({ ...matchedFields, [fieldId]: true });
        setMatches({ ...matches, [fieldId]: true });
        
        const allMatched = matchFields.every(f => matchedFields[f.id] || f.id === fieldId);
        if (allMatched) {
          setCompleted(true);
        }
      }
      setSelectedItem(null);
      setSelectedColumn(null);
    } else {
      setWrongMatches([...wrongMatches, fieldId]);
      setTimeout(() => {
        setWrongMatches(wrongMatches.filter(id => id !== fieldId));
      }, 500);
      setSelectedItem(null);
      setSelectedColumn(null);
    }
  };

  return (
    <div className="fade-in">
      <div className="module-header">
        <h1>Three-Way Matching</h1>
        <p>The most important control in procurement. Learn how to verify purchases before paying.</p>
      </div>

      <div className="key-concept">
        <h3>What is Three-Way Matching?</h3>
        <p>Three-way matching is the process of comparing three documents before paying a supplier:</p>
        <div style={{ display: 'flex', gap: '24px', marginTop: '16px', flexWrap: 'wrap' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>📋</div>
            <strong>Purchase Order</strong>
            <p style={{ fontSize: '13px', opacity: '0.8' }}>What we ordered</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>📦</div>
            <strong>Goods Receipt</strong>
            <p style={{ fontSize: '13px', opacity: '0.8' }}>What we received</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>💳</div>
            <strong>Invoice</strong>
            <p style={{ fontSize: '13px', opacity: '0.8' }}>What we are billed</p>
          </div>
        </div>
        <p style={{ marginTop: '16px' }}>All three must agree before payment is approved. This prevents overpayment, fraud, and errors.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', margin: '32px 0' }}>
        <div className="card" style={{ borderTop: '4px solid var(--info)' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '16px', textAlign: 'center' }}>📋 Purchase Order</h3>
          <div style={{ fontSize: '13px', fontFamily: 'JetBrains Mono', background: 'var(--cream)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
            <div style={{ marginBottom: '8px' }}><strong>PO:</strong> {poData.poNumber}</div>
            <div style={{ marginBottom: '8px' }}><strong>Supplier:</strong> {poData.supplier}</div>
            <div style={{ marginBottom: '8px' }}><strong>Item:</strong> {poData.items[0].name}</div>
            <div style={{ marginBottom: '8px' }}><strong>Qty:</strong> {poData.items[0].qty}</div>
            <div style={{ marginBottom: '8px' }}><strong>Price:</strong> ${poData.items[0].price}</div>
            <div style={{ marginBottom: '8px' }}><strong>Total:</strong> ${poData.total.toFixed(2)}</div>
            <div><strong>Delivery:</strong> {poData.deliveryDate}</div>
          </div>
        </div>

        <div className="card" style={{ borderTop: '4px solid var(--success)' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '16px', textAlign: 'center' }}>📦 Goods Receipt</h3>
          <div style={{ fontSize: '13px', fontFamily: 'JetBrains Mono', background: 'var(--cream)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
            <div style={{ marginBottom: '8px' }}><strong>GR:</strong> {receiptData.grNumber}</div>
            <div style={{ marginBottom: '8px' }}><strong>PO Ref:</strong> {receiptData.poReference}</div>
            <div style={{ marginBottom: '8px' }}><strong>Item:</strong> {receiptData.items[0].name}</div>
            <div style={{ marginBottom: '8px' }}><strong>Qty:</strong> {receiptData.items[0].qty}</div>
            <div style={{ marginBottom: '8px' }}><strong>Condition:</strong> {receiptData.items[0].condition}</div>
            <div style={{ marginBottom: '8px' }}><strong>Received:</strong> {receiptData.date}</div>
            <div><strong>Discrepancies:</strong> {receiptData.discrepancies}</div>
          </div>
        </div>

        <div className="card" style={{ borderTop: '4px solid var(--error)' }}>
          <h3 style={{ fontSize: '16px', marginBottom: '16px', textAlign: 'center' }}>💳 Invoice</h3>
          <div style={{ fontSize: '13px', fontFamily: 'JetBrains Mono', background: 'var(--cream)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
            <div style={{ marginBottom: '8px' }}><strong>Invoice:</strong> {invoiceData.invoiceNumber}</div>
            <div style={{ marginBottom: '8px' }}><strong>PO Ref:</strong> {invoiceData.poReference}</div>
            <div style={{ marginBottom: '8px' }}><strong>Item:</strong> {invoiceData.items[0].name}</div>
            <div style={{ marginBottom: '8px' }}><strong>Qty:</strong> {invoiceData.items[0].qty}</div>
            <div style={{ marginBottom: '8px' }}><strong>Price:</strong> ${invoiceData.items[0].price}</div>
            <div style={{ marginBottom: '8px' }}><strong>Total:</strong> ${invoiceData.total.toFixed(2)}</div>
            <div><strong>Due:</strong> {invoiceData.dueDate}</div>
          </div>
        </div>
      </div>

      <div className="info-box" style={{ marginTop: '24px' }}>
        <strong>Interactive Exercise:</strong> Click on matching fields across the three documents to verify they align. Try to match all 5 fields!
      </div>

      <div style={{ marginTop: '24px' }}>
        <table className="vendor-table">
          <thead>
            <tr>
              <th>Field</th>
              <th>📋 PO</th>
              <th>📦 Receipt</th>
              <th>💳 Invoice</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {matchFields.map(field => (
              <tr key={field.id} style={{ background: matchedFields[field.id] ? 'var(--success-light)' : wrongMatches.includes(field.id) ? 'var(--error-light)' : 'transparent' }}>
                <td style={{ fontWeight: '600' }}>{field.label}</td>
                <td 
                  onClick={() => handleFieldClick(field.id, 'po')}
                  style={{ cursor: selectedItem === field.id && selectedColumn === 'po' ? 'pointer' : 'default', background: selectedItem === field.id && selectedColumn === 'po' ? 'rgba(212, 168, 67, 0.2)' : 'transparent' }}
                >
                  {field.po}
                </td>
                <td 
                  onClick={() => handleFieldClick(field.id, 'receipt')}
                  style={{ cursor: selectedItem === field.id && selectedColumn === 'receipt' ? 'pointer' : 'default', background: selectedItem === field.id && selectedColumn === 'receipt' ? 'rgba(212, 168, 67, 0.2)' : 'transparent' }}
                >
                  {field.receipt}
                </td>
                <td 
                  onClick={() => handleFieldClick(field.id, 'invoice')}
                  style={{ cursor: selectedItem === field.id && selectedColumn === 'invoice' ? 'pointer' : 'default', background: selectedItem === field.id && selectedColumn === 'invoice' ? 'rgba(212, 168, 67, 0.2)' : 'transparent' }}
                >
                  {field.invoice}
                </td>
                <td>
                  {matchedFields[field.id] 
                    ? <span className="badge badge-success">✓ Match</span> 
                    : <span className="badge badge-warning">Pending</span>
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {completed && (
        <div className="info-box success" style={{ marginTop: '24px' }}>
          <strong>🎉 All fields matched!</strong>
          <p style={{ marginTop: '8px' }}>
            The PO, Goods Receipt, and Invoice all agree. Payment of <strong>$729.00</strong> can be approved. 
            This is how three-way matching protects companies from errors and fraud.
          </p>
          <p style={{ marginTop: '8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            Attempts: {attempts} | Perfect score: 0 attempts needed
          </p>
        </div>
      )}

      <div className="card" style={{ marginTop: '32px' }}>
        <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>Common Matching Discrepancies</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px' }}>
          <div style={{ background: 'var(--error-light)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
            <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--error)' }}>Quantity Mismatch</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>PO says 500, but invoice bills for 550. Investigate before paying.</p>
          </div>
          <div style={{ background: 'var(--error-light)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
            <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--error)' }}>Price Mismatch</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>PO price was $1.35, but invoice charges $1.50. Contact supplier.</p>
          </div>
          <div style={{ background: 'var(--warning-light)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
            <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--warning)' }}>Missing Receipt</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Invoice received but no goods receipt. Do not pay until goods are confirmed.</p>
          </div>
          <div style={{ background: 'var(--warning-light)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
            <h4 style={{ fontSize: '14px', marginBottom: '8px', color: 'var(--warning)' }}>Damaged Goods</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Goods received but marked as damaged. Adjust payment or request replacement.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
