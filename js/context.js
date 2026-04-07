const { createContext, useContext, useState, useEffect } = React;

const AppContext = createContext();

function AppProvider({ children }) {
  const [currentModule, setCurrentModule] = useState('overview');
  const [completedModules, setCompletedModules] = useState(() => {
    const saved = localStorage.getItem('procurement-completed');
    return saved ? JSON.parse(saved) : [];
  });
  const [quizScores, setQuizScores] = useState(() => {
    const saved = localStorage.getItem('procurement-quiz-scores');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('procurement-completed', JSON.stringify(completedModules));
  }, [completedModules]);

  useEffect(() => {
    localStorage.setItem('procurement-quiz-scores', JSON.stringify(quizScores));
  }, [quizScores]);

  const markModuleComplete = (moduleId) => {
    setCompletedModules(prev => 
      prev.includes(moduleId) ? prev : [...prev, moduleId]
    );
  };

  const updateQuizScore = (quizId, score) => {
    setQuizScores(prev => ({
      ...prev,
      [quizId]: Math.max(prev[quizId] || 0, score)
    }));
  };

  const resetProgress = () => {
    setCompletedModules([]);
    setQuizScores({});
    localStorage.removeItem('procurement-completed');
    localStorage.removeItem('procurement-quiz-scores');
  };

  const modules = [
    { id: 'overview', title: 'What is Procurement?', section: 'Basics', icon: '1' },
    { id: 'lifecycle', title: 'Procurement Lifecycle', section: 'Basics', icon: '2' },
    { id: 'documents', title: 'Key Documents', section: 'Core', icon: '3' },
    { id: 'roles', title: 'Roles & Responsibilities', section: 'Core', icon: '4' },
    { id: 'simulation', title: 'Interactive Simulation', section: 'Practice', icon: '5' },
    { id: 'matching', title: 'Three-Way Matching', section: 'Practice', icon: '6' },
    { id: 'approvals', title: 'Approval Workflows', section: 'Advanced', icon: '7' },
    { id: 'vendors', title: 'Vendor Management', section: 'Advanced', icon: '8' },
    { id: 'quiz', title: 'Final Quiz', section: 'Assessment', icon: '9' },
  ];

  const progress = Math.round((completedModules.length / modules.length) * 100);

  return (
    <AppContext.Provider value={{
      currentModule,
      setCurrentModule,
      completedModules,
      markModuleComplete,
      quizScores,
      updateQuizScore,
      resetProgress,
      modules,
      progress
    }}>
      {children}
    </AppContext.Provider>
  );
}

function useApp() {
  return useContext(AppContext);
}
