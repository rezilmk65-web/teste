import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { quizQuestions } from '../data/mockData';
import './CoursePlayer.css';

const CoursePlayer = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { courses, completeModule } = useApp();
    const [currentModuleIndex, setCurrentModuleIndex] = useState(0);
    const [quizAnswers, setQuizAnswers] = useState({});
    const [quizSubmitted, setQuizSubmitted] = useState(false);
    const [showNotes, setShowNotes] = useState(false);

    const course = courses.find(c => c.id === parseInt(id));

    if (!course) {
        return <div className="container">Course not found</div>;
    }

    if (!course.enrolled) {
        navigate(`/course/${id}`);
        return null;
    }

    const currentModule = course.modules[currentModuleIndex];
    const isLastModule = currentModuleIndex === course.modules.length - 1;
    const isFirstModule = currentModuleIndex === 0;

    const handleNext = () => {
        if (!currentModule.completed) {
            completeModule(course.id, currentModule.id);
        }
        if (!isLastModule) {
            setCurrentModuleIndex(currentModuleIndex + 1);
            setQuizSubmitted(false);
            setQuizAnswers({});
        }
    };

    const handlePrevious = () => {
        if (!isFirstModule) {
            setCurrentModuleIndex(currentModuleIndex - 1);
            setQuizSubmitted(false);
            setQuizAnswers({});
        }
    };

    const handleQuizAnswer = (questionId, answerIndex) => {
        setQuizAnswers({ ...quizAnswers, [questionId]: answerIndex });
    };

    const handleQuizSubmit = () => {
        setQuizSubmitted(true);
        completeModule(course.id, currentModule.id);
    };

    const getQuizScore = () => {
        let correct = 0;
        quizQuestions.forEach(q => {
            if (quizAnswers[q.id] === q.correctAnswer) correct++;
        });
        return Math.round((correct / quizQuestions.length) * 100);
    };

    return (
        <div className="course-player">
            <div className="player-header">
                <div className="container">
                    <div className="header-content">
                        <button className="btn btn-secondary" onClick={() => navigate(`/course/${id}`)}>
                            ← Back to Course
                        </button>
                        <h1 className="course-title-small">{course.title}</h1>
                        <div className="progress-info-header">
                            <span>{course.progress}% Complete</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="player-body">
                <div className="player-sidebar">
                    <div className="modules-nav">
                        <h3>Course Content</h3>
                        <div className="modules-scroll">
                            {course.modules.map((module, index) => (
                                <div
                                    key={module.id}
                                    className={`module-nav-item ${index === currentModuleIndex ? 'active' : ''} ${module.completed ? 'completed' : ''}`}
                                    onClick={() => {
                                        setCurrentModuleIndex(index);
                                        setQuizSubmitted(false);
                                        setQuizAnswers({});
                                    }}
                                >
                                    <div className="module-nav-number">{index + 1}</div>
                                    <div className="module-nav-content">
                                        <div className="module-nav-title">{module.title}</div>
                                        <div className="module-nav-meta">
                                            <span className="badge badge-primary">{module.type}</span>
                                            <span>{module.duration}</span>
                                        </div>
                                    </div>
                                    {module.completed && <span className="module-check">✓</span>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="player-main">
                    <div className="module-viewer">
                        {currentModule.type === 'video' && (
                            <div className="video-player">
                                <div className="video-placeholder">
                                    <div className="video-icon">🎥</div>
                                    <h3>{currentModule.title}</h3>
                                    <p>Video content would play here</p>
                                    <div className="video-controls">
                                        <button className="play-btn">▶️ Play</button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {currentModule.type === 'quiz' && (
                            <div className="quiz-container">
                                <h2>📝 {currentModule.title}</h2>
                                <p className="quiz-intro">Test your knowledge on what you've learned so far!</p>

                                <div className="quiz-questions">
                                    {quizQuestions.map((question, qIndex) => (
                                        <div key={question.id} className="quiz-question card">
                                            <div className="question-header">
                                                <span className="question-number">Question {qIndex + 1}</span>
                                            </div>
                                            <h3 className="question-text">{question.question}</h3>
                                            <div className="question-options">
                                                {question.options.map((option, oIndex) => {
                                                    const isSelected = quizAnswers[question.id] === oIndex;
                                                    const isCorrect = oIndex === question.correctAnswer;
                                                    const showFeedback = quizSubmitted;

                                                    let optionClass = 'option-btn';
                                                    if (isSelected) optionClass += ' selected';
                                                    if (showFeedback && isCorrect) optionClass += ' correct';
                                                    if (showFeedback && isSelected && !isCorrect) optionClass += ' incorrect';

                                                    return (
                                                        <button
                                                            key={oIndex}
                                                            className={optionClass}
                                                            onClick={() => handleQuizAnswer(question.id, oIndex)}
                                                            disabled={quizSubmitted}
                                                        >
                                                            <span className="option-letter">{String.fromCharCode(65 + oIndex)}</span>
                                                            <span className="option-text">{option}</span>
                                                            {showFeedback && isCorrect && <span className="option-icon">✓</span>}
                                                            {showFeedback && isSelected && !isCorrect && <span className="option-icon">✗</span>}
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {quizSubmitted && (
                                    <div className="quiz-results card-glass">
                                        <h3>Quiz Results</h3>
                                        <div className="results-score">
                                            <div className="score-circle">
                                                <div className="score-value">{getQuizScore()}%</div>
                                            </div>
                                            <p>{getQuizScore() >= 70 ? '🎉 Great job! You passed!' : '📚 Keep learning and try again!'}</p>
                                        </div>
                                    </div>
                                )}

                                {!quizSubmitted && (
                                    <button
                                        className="btn btn-primary btn-lg"
                                        onClick={handleQuizSubmit}
                                        disabled={Object.keys(quizAnswers).length < quizQuestions.length}
                                    >
                                        Submit Quiz
                                    </button>
                                )}
                            </div>
                        )}

                        {currentModule.type === 'project' && (
                            <div className="project-container">
                                <h2>🚀 {currentModule.title}</h2>
                                <p>Build a complete project to apply everything you've learned!</p>
                                <div className="project-instructions card">
                                    <h3>Project Instructions</h3>
                                    <ul>
                                        <li>Review all course materials</li>
                                        <li>Plan your project architecture</li>
                                        <li>Implement core features</li>
                                        <li>Test thoroughly</li>
                                        <li>Submit for review</li>
                                    </ul>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="module-footer">
                        <button
                            className="btn btn-secondary"
                            onClick={handlePrevious}
                            disabled={isFirstModule}
                        >
                            ← Previous
                        </button>
                        <button
                            className="btn btn-accent"
                            onClick={() => setShowNotes(!showNotes)}
                        >
                            📝 Notes
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={handleNext}
                            disabled={isLastModule && currentModule.completed}
                        >
                            {isLastModule ? 'Finish Course' : 'Next →'}
                        </button>
                    </div>

                    {showNotes && (
                        <div className="notes-section card-glass animate-fadeIn">
                            <h3>Your Notes</h3>
                            <textarea
                                className="notes-textarea"
                                placeholder="Take notes while learning..."
                                rows={6}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CoursePlayer;
