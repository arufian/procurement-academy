const { useState } = React;

function DocumentsModule() {
  const { markModuleComplete } = useApp();
  const [selectedDoc, setSelectedDoc] = useState(null);

  React.useEffect(() => {
    markModuleComplete('documents');
  }, []);

  const documents = [
    {
      id: 'pr',
      title: 'Purchase Requisition (PR)',
      subtitle: 'Internal Request',
      color: '#2980b9',
      description: 'An internal document where an employee formally requests to purchase something. It starts the procurement process.',
      when: 'Created when someone needs to buy something for work',
      who: 'Created by: Any employee who needs something',
      contains: [
        'Requestor name and department',
        'Description of items/services needed',
        'Quantity and estimated cost',
        'Justification/business reason',
        'Required delivery date',
        'Suggested supplier (optional)',
        'Budget code/account'
      ],
      example: `PR Number: PR-2024-0156
Date: March 1, 2024
Requestor: John Smith (Marketing)
Department: Marketing Dept.

Items:
  - Branded promotional pens
  - Quantity: 500 units
  - Estimated cost: $750.00

Justification: Q2 trade show event
Required by: March 15, 2024
Budget Code: MKT-2024-001

Status: Pending Approval`,
      tip: 'The PR is NOT sent to suppliers—it stays inside the company for approval first.'
    },
    {
      id: 'rfq',
      title: 'Request for Quotation (RFQ)',
      subtitle: 'Price Comparison',
      color: '#8e44ad',
      description: 'A document sent to potential suppliers asking them to quote their prices for specific items or services.',
      when: 'Sent to multiple suppliers to compare prices and terms',
      who: 'Created by: Procurement team',
      contains: [
        'Detailed specifications',
        'Required quantities',
        'Delivery requirements',
        'Payment terms requested',
        'Quote submission deadline',
        'Evaluation criteria'
      ],
      example: `RFQ Number: RFQ-2024-0089
Date: March 2, 2024
To: Multiple Suppliers

Item Specifications:
  - Premium ballpoint pens
  - Custom logo printing (1 color)
  - Blue ink, black barrel
  - Quantity: 500 units
  
Delivery: By March 15, 2024
Quote Deadline: March 5, 2024
Payment Terms: Net 30

Please include:
  - Unit price and total
  - Delivery timeline
  - Warranty/return policy`,
      tip: 'Always get at least 3 quotes to ensure competitive pricing.'
    },
    {
      id: 'po',
      title: 'Purchase Order (PO)',
      subtitle: 'Official Order',
      color: '#d4a843',
      description: 'A legally binding document sent to the supplier to officially place an order. It becomes a contract once accepted.',
      when: 'Created after supplier selection and internal approval',
      who: 'Created by: Procurement team, sent to supplier',
      contains: [
        'PO number (unique identifier)',
        'Supplier details',
        'Item descriptions and quantities',
        'Agreed prices',
        'Delivery date and location',
        'Payment terms',
        'Terms and conditions'
      ],
      example: `PURCHASE ORDER
PO Number: PO-2024-0089
Date: March 6, 2024

Supplier: Quality Pens Co.
         123 Industrial Ave
         City, State 12345

Ship To: ABC Corporation
         456 Business Blvd
         Warehouse B

Items:
  Qty  Description        Unit Price  Total
  500  Branded Pens       $1.35       $675.00
  
Subtotal: $675.00
Tax (8%): $54.00
Total: $729.00

Payment Terms: Net 30
Delivery Date: March 15, 2024`,
      tip: 'The PO number is the most important reference—it tracks everything from order to payment.'
    },
    {
      id: 'receipt',
      title: 'Goods Receipt',
      subtitle: 'Delivery Confirmation',
      color: '#27ae60',
      description: 'A record confirming that goods or services were received. It documents what arrived, in what condition, and any discrepancies.',
      when: 'Created when goods are delivered and inspected',
      who: 'Created by: Receiving/Warehouse team',
      contains: [
        'Reference to PO number',
        'Date of receipt',
        'Items received and quantities',
        'Condition of goods',
        'Discrepancies (if any)',
        'Receiver signature'
      ],
      example: `GOODS RECEIPT
GR Number: GR-2024-0234
PO Reference: PO-2024-0089
Date: March 14, 2024

Supplier: Quality Pens Co.
Received By: Maria Garcia

Items Received:
  Qty Ordered  Qty Received  Status
  500          500           ✓ Complete

Condition: Good - No damage
Quality Check: Passed

Discrepancies: None

Signature: M. Garcia
Time: 2:30 PM`,
      tip: 'Always inspect goods before signing. Once you sign, it is harder to claim damage or shortage.'
    },
    {
      id: 'invoice',
      title: 'Invoice',
      subtitle: 'Bill for Payment',
      color: '#e74c3c',
      description: 'A bill from the supplier requesting payment for goods or services delivered. Must be verified before payment.',
      when: 'Sent by supplier after delivery of goods/services',
      who: 'Created by: Supplier, received by Accounts Payable',
      contains: [
        'Invoice number',
        'PO reference number',
        'Date of issue',
        'Items and quantities billed',
        'Prices and totals',
        'Payment terms and due date',
        'Tax information'
      ],
      example: `INVOICE
Invoice #: INV-4521
Date: March 14, 2024
Due Date: April 13, 2024

Bill To: ABC Corporation
         Accounts Payable Dept.

PO Reference: PO-2024-0089

Items:
  Qty  Description        Unit Price  Total
  500  Branded Pens       $1.35       $675.00
  
Subtotal: $675.00
Tax (8%): $54.00
Total Due: $729.00

Payment Terms: Net 30
Bank Details: ****1234`,
      tip: 'Never pay an invoice without matching it to the PO and receipt first.'
    },
    {
      id: 'contract',
      title: 'Contract',
      subtitle: 'Legal Agreement',
      color: '#34495e',
      description: 'A formal legal agreement between buyer and supplier that defines terms, conditions, and obligations for ongoing or large purchases.',
      when: 'Created for large, complex, or ongoing supplier relationships',
      who: 'Created by: Legal + Procurement teams',
      contains: [
        'Scope of goods/services',
        'Pricing and payment terms',
        'Delivery schedules',
        'Quality standards',
        'Warranties and guarantees',
        'Termination clauses',
        'Dispute resolution'
      ],
      example: `SUPPLY AGREEMENT
Contract #: SA-2024-0012
Effective: January 1, 2024
Expires: December 31, 2025

Parties:
  Buyer: ABC Corporation
  Supplier: Quality Pens Co.

Key Terms:
  - Exclusive supplier for branded merchandise
  - Volume discount: 5% over 10,000 units/year
  - Quality guarantee: 99.5% defect-free
  - Delivery SLA: 5 business days
  - Payment: Net 30
  - Annual review clause`,
      tip: 'Contracts protect both parties. Always have legal review before signing.'
    }
  ];

  return (
    <div className="fade-in">
      <div className="module-header">
        <h1>Key Procurement Documents</h1>
        <p>Every step in procurement creates a paper trail. Learn what each document does and why it matters.</p>
      </div>

      <div className="info-box">
        <strong>Document Flow:</strong> PR → RFQ → PO → Receipt → Invoice → Payment. Each document builds on the previous one, creating an audit trail that protects the company.
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', margin: '32px 0' }}>
        {documents.map(doc => (
          <div 
            key={doc.id}
            className="doc-card"
            onClick={() => setSelectedDoc(selectedDoc === doc.id ? null : doc.id)}
            style={{ borderTop: `4px solid ${doc.color}` }}
          >
            <div style={{ padding: '20px' }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>
                {doc.id === 'pr' && '📝'}
                {doc.id === 'rfq' && '📊'}
                {doc.id === 'po' && '📋'}
                {doc.id === 'receipt' && '📦'}
                {doc.id === 'invoice' && '💳'}
                {doc.id === 'contract' && '📜'}
              </div>
              <h3 style={{ fontSize: '16px', marginBottom: '4px' }}>{doc.title}</h3>
              <span style={{ fontSize: '12px', color: doc.color, fontWeight: '600' }}>{doc.subtitle}</span>
            </div>
          </div>
        ))}
      </div>

      {selectedDoc && (
        <div className="card fade-in" style={{ marginTop: '32px' }}>
          {(() => {
            const doc = documents.find(d => d.id === selectedDoc);
            return (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                  <div style={{ fontSize: '40px' }}>
                    {doc.id === 'pr' && '📝'}
                    {doc.id === 'rfq' && '📊'}
                    {doc.id === 'po' && '📋'}
                    {doc.id === 'receipt' && '📦'}
                    {doc.id === 'invoice' && '💳'}
                    {doc.id === 'contract' && '📜'}
                  </div>
                  <div>
                    <h2 style={{ fontSize: '24px', marginBottom: '4px' }}>{doc.title}</h2>
                    <span style={{ fontSize: '14px', color: doc.color, fontWeight: '600' }}>{doc.subtitle}</span>
                  </div>
                </div>

                <p style={{ fontSize: '16px', color: 'var(--text-secondary)', marginBottom: '24px' }}>{doc.description}</p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '24px' }}>
                  <div style={{ background: 'var(--cream)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ fontSize: '14px', marginBottom: '8px' }}>📅 When is it used?</h4>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{doc.when}</p>
                  </div>
                  <div style={{ background: 'var(--cream)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ fontSize: '14px', marginBottom: '8px' }}>👤 Who creates it?</h4>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{doc.who}</p>
                  </div>
                </div>

                <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>What It Contains</h3>
                <ul style={{ marginBottom: '24px', paddingLeft: '20px' }}>
                  {doc.contains.map((item, i) => (
                    <li key={i} style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '6px' }}>{item}</li>
                  ))}
                </ul>

                <h3 style={{ fontSize: '18px', marginBottom: '12px' }}>Example Document</h3>
                <div className="doc-example" style={{ whiteSpace: 'pre', marginBottom: '24px' }}>{doc.example}</div>

                <div style={{ background: 'var(--warning-light)', padding: '16px', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--warning)' }}>
                  <p style={{ fontSize: '14px', color: 'var(--warning)', fontWeight: '600' }}>
                    💡 {doc.tip}
                  </p>
                </div>
              </>
            );
          })()}
        </div>
      )}
    </div>
  );
}
