import { useApp } from '../context/AppContext';
import CourseCard from '../components/CourseCard';
import './MyLearning.css';

const MyLearning = () => {
    const { courses, user } = useApp();
    const enrolledCourses = courses.filter(c => c.enrolled);
    const inProgress = enrolledCourses.filter(c => c.progress > 0 && c.progress < 100);
    const completed = enrolledCourses.filter(c => c.progress === 100);
    const notStarted = enrolledCourses.filter(c => c.progress === 0);

    return (
        <div className="my-learning">
            <div className="container">
                <div className="learning-header animate-fadeIn">
                    <h1>My <span className="text-gradient">Learning</span></h1>
                    <p>Track your progress and continue your learning journey</p>
                </div>

                <div className="learning-stats animate-scaleIn">
                    <div className="stat-item">
                        <div className="stat-icon">📚</div>
                        <div className="stat-info">
                            <div className="stat-number">{enrolledCourses.length}</div>
                            <div className="stat-label">Total Enrolled</div>
                        </div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon">⏳</div>
                        <div className="stat-info">
                            <div className="stat-number">{inProgress.length}</div>
                            <div className="stat-label">In Progress</div>
                        </div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon">✅</div>
                        <div className="stat-info">
                            <div className="stat-number">{completed.length}</div>
                            <div className="stat-label">Completed</div>
                        </div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-icon">⏰</div>
                        <div className="stat-info">
                            <div className="stat-number">{user.stats.hoursLearned}</div>
                            <div className="stat-label">Hours Learned</div>
                        </div>
                    </div>
                </div>

                {inProgress.length > 0 && (
                    <section className="learning-section">
                        <h2>Continue Learning ({inProgress.length})</h2>
                        <div className="grid grid-cols-3">
                            {inProgress.map(course => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    </section>
                )}

                {notStarted.length > 0 && (
                    <section className="learning-section">
                        <h2>Not Started Yet ({notStarted.length})</h2>
                        <div className="grid grid-cols-3">
                            {notStarted.map(course => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    </section>
                )}

                {completed.length > 0 && (
                    <section className="learning-section">
                        <h2>Completed Courses ({completed.length})</h2>
                        <div className="grid grid-cols-3">
                            {completed.map(course => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    </section>
                )}

                {enrolledCourses.length === 0 && (
                    <div className="no-courses card">
                        <div className="no-courses-icon">📚</div>
                        <h3>No enrolled courses yet</h3>
                        <p>Start learning by exploring our course catalog</p>
                        <a href="/courses" className="btn btn-primary">Browse Courses</a>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyLearning;
