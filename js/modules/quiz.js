const { useState } = React;

function QuizModule() {
  const { markModuleComplete, quizScores, updateQuizScore } = useApp();
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showResults, setShowResults] = useState(false);

  React.useEffect(() => {
    markModuleComplete('quiz');
  }, []);

  const quizzes = [
    {
      id: 'basics',
      title: 'Procurement Basics',
      questions: [
        {
          q: 'What is procurement?',
          options: [
            'The process of selling products to customers',
            'The process of finding, agreeing terms, and acquiring goods/services from external sources',
            'The process of manufacturing products',
            'The process of hiring employees'
          ],
          correct: 1,
          explanation: 'Procurement is about acquiring goods and services from external sources—not selling, manufacturing, or hiring.'
        },
        {
          q: 'What is the difference between procurement and purchasing?',
          options: [
            'There is no difference—they mean the same thing',
            'Purchasing is strategic; procurement is transactional',
            'Procurement is strategic and comprehensive; purchasing is just the transactional act of buying',
            'Procurement only applies to government organizations'
          ],
          correct: 2,
          explanation: 'Procurement is the broader strategic process; purchasing is just one part of it—the actual buying transaction.'
        },
        {
          q: 'Which type of procurement involves buying raw materials that go into your final product?',
          options: [
            'Indirect procurement',
            'Services procurement',
            'Direct procurement',
            'Retail procurement'
          ],
          correct: 2,
          explanation: 'Direct procurement involves materials that become part of the product you sell (e.g., steel for a car manufacturer).'
        },
        {
          q: 'What document starts the procurement process?',
          options: [
            'Purchase Order (PO)',
            'Invoice',
            'Purchase Requisition (PR)',
            'Goods Receipt'
          ],
          correct: 2,
          explanation: 'The Purchase Requisition (PR) is the internal request that kicks off the entire procurement process.'
        },
        {
          q: 'Why is segregation of duties important in procurement?',
          options: [
            'It makes the process faster',
            'It prevents fraud and errors by ensuring no single person controls the entire process',
            'It reduces the number of people involved',
            'It eliminates the need for approvals'
          ],
          correct: 1,
          explanation: 'Segregation of duties ensures that different people handle requesting, approving, ordering, receiving, and paying—preventing fraud.'
        }
      ]
    },
    {
      id: 'documents',
      title: 'Documents & Process',
      questions: [
        {
          q: 'What does a Purchase Order (PO) represent?',
          options: [
            'An internal request to buy something',
            'A legally binding order sent to a supplier',
            'A receipt confirming delivery',
            'An invoice requesting payment'
          ],
          correct: 1,
          explanation: 'A PO is a legally binding document sent to the supplier to officially place an order.'
        },
        {
          q: 'What is an RFQ used for?',
          options: [
            'To request internal approval for a purchase',
            'To ask suppliers to quote their prices',
            'To confirm receipt of goods',
            'To process a payment'
          ],
          correct: 1,
          explanation: 'RFQ (Request for Quotation) is sent to suppliers to get price quotes for comparison.'
        },
        {
          q: 'What three documents are compared in a three-way match?',
          options: [
            'PR, PO, and Invoice',
            'PO, Goods Receipt, and Invoice',
            'PO, Contract, and Invoice',
            'PR, Goods Receipt, and Invoice'
          ],
          correct: 1,
          explanation: 'Three-way matching compares the PO (what was ordered), Goods Receipt (what was received), and Invoice (what is billed).'
        },
        {
          q: 'What does "Net 30" payment terms mean?',
          options: [
            'Pay 30% upfront',
            'Get a 30% discount',
            'Pay within 30 days of the invoice date',
            'Pay in 30 installments'
          ],
          correct: 2,
          explanation: 'Net 30 means the full payment is due within 30 days of the invoice date.'
        },
        {
          q: 'Who creates the Goods Receipt?',
          options: [
            'The requestor',
            'The procurement team',
            'The receiving/warehouse team',
            'Accounts Payable'
          ],
          correct: 2,
          explanation: 'The receiving team creates the Goods Receipt when they inspect and accept delivered goods.'
        }
      ]
    },
    {
      id: 'advanced',
      title: 'Advanced Concepts',
      questions: [
        {
          q: 'A purchase of $15,000 exceeds the manager\'s $5,000 limit but is under the director\'s $25,000 limit. Who must approve?',
          options: [
            'Only the manager',
            'Manager and Director',
            'Only the Director',
            'The CFO'
          ],
          correct: 1,
          explanation: 'The purchase must go through the full chain—manager approves first, then it escalates to the director since it exceeds the manager\'s limit.'
        },
        {
          q: 'What is "splitting" in procurement and why is it bad?',
          options: [
            'Dividing a large order into smaller ones to avoid approval limits—it is fraud',
            'Splitting costs between departments—it is standard practice',
            'Having multiple suppliers for one item—it is a good strategy',
            'Dividing payment into installments—it is common'
          ],
          correct: 0,
          explanation: 'Splitting is intentionally breaking a large purchase into smaller ones to bypass approval limits. It is a serious policy violation.'
        },
        {
          q: 'Which is the BEST reason to choose a higher-priced supplier?',
          options: [
            'They are a friend of the procurement manager',
            'They offer better total value (quality, delivery, warranty, service)',
            'They have the fanciest website',
            'They are the largest company'
          ],
          correct: 1,
          explanation: 'Total value matters more than just price. Better quality, reliability, and service can save money in the long run.'
        },
        {
          q: 'What is a blanket purchase order?',
          options: [
            'A PO for office blankets',
            'A PO that covers multiple deliveries over a period of time',
            'A PO that has no dollar limit',
            'A PO that does not need approval'
          ],
          correct: 1,
          explanation: 'A blanket PO is a single order that covers recurring deliveries over time, reducing paperwork for repeat purchases.'
        },
        {
          q: 'What should you do if an invoice amount does not match the PO?',
          options: [
            'Pay the invoice amount anyway',
            'Pay the PO amount and ignore the invoice',
            'Investigate the discrepancy and resolve it before paying',
            'Cancel the PO and start over'
          ],
          correct: 2,
          explanation: 'Always investigate discrepancies. Contact the supplier or internal team to resolve the issue before processing payment.'
        }
      ]
    }
  ];

  const quiz = quizzes[currentQuiz];

  const handleAnswer = (questionIndex, optionIndex) => {
    if (submitted) return;
    setAnswers({ ...answers, [`${currentQuiz}-${questionIndex}`]: optionIndex });
  };

  const submitQuiz = () => {
    setSubmitted(true);
    setShowResults(true);
    
    let correct = 0;
    quiz.questions.forEach((q, i) => {
      if (answers[`${currentQuiz}-${i}`] === q.correct) {
        correct++;
      }
    });
    
    const score = Math.round((correct / quiz.questions.length) * 100);
    updateQuizScore(quiz.id, score);
  };

  const resetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
    setShowResults(false);
  };

  const getScore = () => {
    let correct = 0;
    quiz.questions.forEach((q, i) => {
      if (answers[`${currentQuiz}-${i}`] === q.correct) {
        correct++;
      }
    });
    return correct;
  };

  return (
    <div className="fade-in">
      <div className="module-header">
        <h1>Knowledge Check</h1>
        <p>Test your understanding of procurement concepts. Three quizzes covering different topics.</p>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
        {quizzes.map((q, i) => (
          <button
            key={i}
            className={`btn ${currentQuiz === i ? 'btn-amber' : 'btn-secondary'}`}
            onClick={() => { setCurrentQuiz(i); resetQuiz(); }}
          >
            {q.title}
            {quizScores[q.id] && (
              <span style={{ marginLeft: '8px', fontSize: '12px' }}>
                (Best: {quizScores[q.id]}%)
              </span>
            )}
          </button>
        ))}
      </div>

      <div style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '4px' }}>{quiz.title}</h2>
        <p style={{ color: 'var(--text-secondary)' }}>{quiz.questions.length} questions</p>
      </div>

      {quiz.questions.map((question, qIndex) => (
        <div key={qIndex} className="quiz-question">
          <h3>
            <span style={{ color: 'var(--amber)', marginRight: '8px' }}>Q{qIndex + 1}.</span>
            {question.q}
          </h3>
          <div className="quiz-options">
            {question.options.map((option, oIndex) => {
              let className = 'quiz-option';
              if (submitted) {
                if (oIndex === question.correct) {
                  className += ' correct';
                } else if (answers[`${currentQuiz}-${qIndex}`] === oIndex) {
                  className += ' incorrect';
                }
              } else if (answers[`${currentQuiz}-${qIndex}`] === oIndex) {
                className += ' selected';
              }

              return (
                <div
                  key={oIndex}
                  className={className}
                  onClick={() => handleAnswer(qIndex, oIndex)}
                >
                  <div className="quiz-option-letter">
                    {String.fromCharCode(65 + oIndex)}
                  </div>
                  <div>{option}</div>
                  {submitted && oIndex === question.correct && (
                    <span style={{ marginLeft: 'auto', color: 'var(--success)', fontWeight: '700' }}>✓</span>
                  )}
                  {submitted && answers[`${currentQuiz}-${qIndex}`] === oIndex && oIndex !== question.correct && (
                    <span style={{ marginLeft: 'auto', color: 'var(--error)', fontWeight: '700' }}>✗</span>
                  )}
                </div>
              );
            })}
          </div>
          {submitted && (
            <div style={{ marginTop: '16px', padding: '12px 16px', background: 'var(--cream)', borderRadius: 'var(--radius-md)', fontSize: '14px', color: 'var(--text-secondary)' }}>
              <strong>Explanation:</strong> {question.explanation}
            </div>
          )}
        </div>
      ))}

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px' }}>
        <button className="btn btn-secondary" onClick={resetQuiz}>
          Reset Quiz
        </button>
        {!submitted ? (
          <button 
            className="btn btn-primary" 
            onClick={submitQuiz}
            disabled={Object.keys(answers).filter(k => k.startsWith(`${currentQuiz}-`)).length < quiz.questions.length}
          >
            Submit Quiz ({Object.keys(answers).filter(k => k.startsWith(`${currentQuiz}-`)).length}/{quiz.questions.length} answered)
          </button>
        ) : (
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>
              Score: {getScore()}/{quiz.questions.length} ({Math.round((getScore() / quiz.questions.length) * 100)}%)
            </div>
            <button className="btn btn-amber" onClick={resetQuiz}>Try Again</button>
          </div>
        )}
      </div>
    </div>
  );
}
