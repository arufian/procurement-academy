const { useState } = React;

function SimulationModule() {
  const { markModuleComplete } = useApp();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [simulationData, setSimulationData] = useState({
    prNumber: null,
    supplier: null,
    poNumber: null,
    items: null
  });

  React.useEffect(() => {
    markModuleComplete('simulation');
  }, []);

  const steps = [
    {
      title: 'Step 1: Identify the Need',
      scenario: 'You are Sarah, a marketing coordinator at ABC Corporation. Your team is preparing for the annual TechExpo trade show in 3 weeks. You realize the company needs promotional items to hand out to potential clients.',
      question: 'What should you do first?',
      options: [
        { text: 'Order pens directly from Amazon', correct: false, feedback: 'Not quite! You cannot just buy things directly. Companies have a procurement process to follow.' },
        { text: 'Create a Purchase Requisition (PR)', correct: true, feedback: 'Correct! The first step is always to create a PR—an internal request that describes what you need.' },
        { text: 'Email the CEO asking for money', correct: false, feedback: 'Not the right approach. You need to follow the formal procurement process, starting with a PR.' },
        { text: 'Call a supplier and ask for prices', correct: false, feedback: 'Too early! You need internal approval first before contacting suppliers.' }
      ]
    },
    {
      title: 'Step 2: Fill Out the PR',
      scenario: 'Great! You are creating a Purchase Requisition. Your manager needs specific information to approve it.',
      question: 'Which information is MOST important to include in your PR?',
      options: [
        { text: 'Just the item name and your name', correct: false, feedback: 'Not enough detail. Approvers need much more information to make a decision.' },
        { text: 'Item description, quantity, estimated cost, justification, and needed-by date', correct: true, feedback: 'Perfect! A complete PR gives approvers everything they need to evaluate the request.' },
        { text: 'The exact supplier you want to use', correct: false, feedback: 'Supplier selection comes later. Focus on what you need, not who to buy from.' },
        { text: 'A detailed marketing strategy for the trade show', correct: false, feedback: 'That is useful context but not required for the PR. Keep it focused on the purchase details.' }
      ]
    },
    {
      title: 'Step 3: Approval Process',
      scenario: 'You submitted PR-2024-0156 for 500 branded pens at an estimated $750. Your manager reviews it.',
      question: 'Your manager notices the estimated cost is $750, which is under their $5,000 approval limit. What happens next?',
      options: [
        { text: 'The manager approves it and it goes to procurement', correct: true, feedback: 'Correct! Since it is within their limit, the manager can approve and forward it to the procurement team.' },
        { text: 'It needs to go to the CFO for approval', correct: false, feedback: 'Not necessary. The CFO would only need to approve if it exceeded the manager\'s $5,000 limit.' },
        { text: 'The manager rejects it because pens are unnecessary', correct: false, feedback: 'The manager should evaluate based on business need. Trade show materials are a valid business expense.' },
        { text: 'The manager sends it directly to the supplier', correct: false, feedback: 'Managers approve requests but do not contact suppliers. That is the procurement team\'s job.' }
      ]
    },
    {
      title: 'Step 4: Supplier Selection',
      scenario: 'The procurement team received your approved PR. Now they need to find the best supplier.',
      question: 'The procurement team sends RFQs to 3 suppliers. Here are the quotes. Which should they choose?',
      options: [
        { text: 'Supplier A: $1.00/pen, 10-day delivery, no warranty', correct: false, feedback: 'Cheapest but risky. No warranty and tight delivery timeline. Total: $500.' },
        { text: 'Supplier B: $1.35/pen, 5-day delivery, 1-year warranty, free logo printing', correct: true, feedback: 'Best value! Slightly higher price but includes free printing, faster delivery, and warranty. Total: $675.' },
        { text: 'Supplier C: $0.90/pen, 15-day delivery, no warranty', correct: false, feedback: 'Cheapest per unit but delivery is too late for the trade show in 3 weeks. Total: $450.' },
        { text: 'Supplier D: $2.00/pen, 3-day delivery, premium quality', correct: false, feedback: 'Fastest and premium quality but significantly more expensive. Total: $1,000. Not cost-effective.' }
      ]
    },
    {
      title: 'Step 5: Create the Purchase Order',
      scenario: 'Supplier B was selected. Now a Purchase Order needs to be created.',
      question: 'What makes a PO legally binding?',
      options: [
        { text: 'It has a PO number', correct: false, feedback: 'A PO number is important for tracking but does not make it legally binding.' },
        { text: 'It is sent to the supplier and they accept it', correct: true, feedback: 'Correct! A PO becomes a binding contract when the supplier accepts it (by confirming or fulfilling the order).' },
        { text: 'It is signed by the CEO', correct: false, feedback: 'CEO signature is not required for a PO to be binding. Supplier acceptance is what matters.' },
        { text: 'It includes payment terms', correct: false, feedback: 'Payment terms are important but do not alone make the PO legally binding.' }
      ]
    },
    {
      title: 'Step 6: Goods Receipt',
      scenario: 'The pens arrived on March 14. You are at the receiving dock to inspect them.',
      question: 'What should you check during the goods receipt?',
      options: [
        { text: 'Just count the boxes', correct: false, feedback: 'Not thorough enough. You need to check more than just the box count.' },
        { text: 'Quantity, quality, and compare against the PO', correct: true, feedback: 'Perfect! Always verify quantity matches the PO, check for damage, and confirm the items are correct.' },
        { text: 'Nothing—just sign the delivery receipt', correct: false, feedback: 'Never sign without inspecting! Once you sign, it becomes much harder to claim issues.' },
        { text: 'Only check if the logo is printed correctly', correct: false, feedback: 'Logo check is important but not enough. You also need to verify quantity and overall condition.' }
      ]
    },
    {
      title: 'Step 7: Three-Way Match',
      scenario: 'The supplier sent an invoice for $729 (including tax). Accounts Payable needs to verify it before paying.',
      question: 'What three documents are compared in a three-way match?',
      options: [
        { text: 'PR, PO, and Invoice', correct: false, feedback: 'Close! But the PR is an internal request, not a delivery confirmation. Think about what proves goods were received.' },
        { text: 'PO, Goods Receipt, and Invoice', correct: true, feedback: 'Correct! The PO (what we ordered), Receipt (what we received), and Invoice (what we are billed) must all match.' },
        { text: 'PO, Contract, and Invoice', correct: false, feedback: 'Contracts are important but not part of the three-way match for individual orders.' },
        { text: 'PR, Goods Receipt, and Invoice', correct: false, feedback: 'The PR is not part of the three-way match. The PO is the key reference document.' }
      ]
    },
    {
      title: 'Step 8: Payment & Closure',
      scenario: 'The three-way match is complete—everything matches perfectly. The invoice is approved for payment.',
      question: 'The payment terms are "Net 30." What does this mean?',
      options: [
        { text: 'Pay immediately upon receipt', correct: false, feedback: 'Net 30 does not mean immediate payment. That would be "Due on Receipt."' },
        { text: 'Pay within 30 days of the invoice date', correct: true, feedback: 'Correct! Net 30 means the full payment is due within 30 days of the invoice date.' },
        { text: 'Pay 30% now and the rest later', correct: false, feedback: 'Net 30 does not mean a partial payment. It means the full amount is due within 30 days.' },
        { text: 'Get a 30% discount for early payment', correct: false, feedback: 'That would be written as "2/10 Net 30" (2% discount if paid in 10 days). Net 30 alone means full payment in 30 days.' }
      ]
    }
  ];

  const handleAnswer = (optionIndex) => {
    if (showFeedback) return;
    
    setSelectedAnswer(optionIndex);
    setShowFeedback(true);
    
    if (steps[currentStep].options[optionIndex].correct) {
      setScore(score + 1);
    }
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      setCompleted(true);
    }
  };

  const restart = () => {
    setCurrentStep(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    return (
      <div className="fade-in">
        <div className="module-header">
          <h1>Simulation Complete!</h1>
          <p>See how you did in the procurement simulation.</p>
        </div>

        <div className="score-display">
          <div className="score-circle">
            <span className="score-value">{score}/{steps.length}</span>
            <span className="score-label">Correct</span>
          </div>
          <h2 style={{ marginBottom: '12px' }}>
            {score === steps.length ? 'Perfect Score! 🎉' : score >= 6 ? 'Great Job! 👏' : score >= 4 ? 'Good Effort! 📚' : 'Keep Learning! 💪'}
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            {score === steps.length 
              ? 'You have mastered the procurement process!' 
              : score >= 6 
                ? 'You have a solid understanding of procurement. Review the modules you missed.' 
                : 'Review the earlier modules and try again. Procurement takes practice!'}
          </p>
          <button className="btn btn-amber" onClick={restart}>Try Again</button>
        </div>
      </div>
    );
  }

  const step = steps[currentStep];

  return (
    <div className="fade-in">
      <div className="module-header">
        <h1>Interactive Procurement Simulation</h1>
        <p>Walk through a real procurement scenario. Make the right choices at each step!</p>
      </div>

      <div className="progress-indicator">
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            <div className={`progress-dot ${i < currentStep ? 'completed' : ''} ${i === currentStep ? 'active' : ''}`} />
            {i < steps.length - 1 && <div className="progress-line" />}
          </React.Fragment>
        ))}
      </div>

      <div className="simulation-container">
        <div className="simulation-header">
          <div className="simulation-step">
            <span style={{ fontWeight: '700', color: 'var(--navy)' }}>{step.title}</span>
          </div>
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            Score: {score}/{currentStep + (showFeedback ? 1 : 0)}
          </span>
        </div>

        <div className="simulation-content">
          <div style={{ background: 'var(--cream)', padding: '20px', borderRadius: 'var(--radius-md)', marginBottom: '24px' }}>
            <p style={{ fontSize: '15px', lineHeight: '1.7' }}>{step.scenario}</p>
          </div>

          <h3 style={{ fontSize: '18px', marginBottom: '16px' }}>{step.question}</h3>

          <div className="simulation-options">
            {step.options.map((option, index) => (
              <div
                key={index}
                className={`simulation-option ${
                  showFeedback 
                    ? option.correct 
                      ? 'correct' 
                      : selectedAnswer === index 
                        ? 'incorrect' 
                        : ''
                    : selectedAnswer === index 
                      ? 'selected' 
                      : ''
                }`}
                onClick={() => handleAnswer(index)}
              >
                <div style={{ fontWeight: '600', marginBottom: '4px' }}>
                  {String.fromCharCode(65 + index)}
                </div>
                <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{option.text}</div>
              </div>
            ))}
          </div>

          {showFeedback && (
            <div className={`info-box ${step.options[selectedAnswer].correct ? 'success' : 'error'}`} style={{ marginTop: '20px' }}>
              <strong>{step.options[selectedAnswer].correct ? '✓ Correct!' : '✗ Not quite.'}</strong>
              <p style={{ marginTop: '8px', fontSize: '14px' }}>{step.options[selectedAnswer].feedback}</p>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
            <button 
              className="btn btn-primary" 
              onClick={nextStep}
              disabled={!showFeedback}
            >
              {currentStep < steps.length - 1 ? 'Next Step →' : 'See Results'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
