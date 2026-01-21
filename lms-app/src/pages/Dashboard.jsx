import { useApp } from '../context/AppContext';
import { activities, achievements } from '../data/mockData';
import StatCard from '../components/StatCard';
import CourseCard from '../components/CourseCard';
import './Dashboard.css';

const Dashboard = () => {
    const { user, courses } = useApp();
    const enrolledCourses = courses.filter(c => c.enrolled);
    const inProgressCourses = enrolledCourses.filter(c => c.progress > 0 && c.progress < 100);
    const completedCourses = enrolledCourses.filter(c => c.progress === 100);

    const stats = [
        {
            icon: '📚',
            label: 'Courses Enrolled',
            value: user.stats.coursesEnrolled,
            gradient: 'var(--gradient-primary)',
            trend: 12,
        },
        {
            icon: '✅',
            label: 'Courses Completed',
            value: user.stats.coursesCompleted,
            gradient: 'var(--gradient-success)',
            trend: 8,
        },
        {
            icon: '⏰',
            label: 'Hours Learned',
            value: user.stats.hoursLearned,
            gradient: 'var(--gradient-accent)',
            trend: 15,
        },
        {
            icon: '🏆',
            label: 'Achievements',
            value: user.stats.achievementsEarned,
            gradient: 'var(--gradient-warm)',
            trend: 5,
        },
    ];

    return (
        <div className="dashboard">
            <div className="container">
                <div className="dashboard-header animate-fadeIn">
                    <div>
                        <h1>Welcome back, <span className="text-gradient">{user.name.split(' ')[0]}</span>! 👋</h1>
                        <p>Continue your learning journey and achieve your goals</p>
                    </div>
                    <div className="streak-badge">
                        <span className="streak-icon">🔥</span>
                        <div className="streak-info">
                            <div className="streak-value">{user.stats.currentStreak}</div>
                            <div className="streak-label">Day Streak</div>
                        </div>
                    </div>
                </div>

                <div className="stats-grid grid grid-cols-4">
                    {stats.map((stat, index) => (
                        <StatCard key={index} {...stat} />
                    ))}
                </div>

                {inProgressCourses.length > 0 && (
                    <section className="dashboard-section">
                        <div className="section-header">
                            <h2>Continue Learning</h2>
                            <p>Pick up where you left off</p>
                        </div>
                        <div className="grid grid-cols-3">
                            {inProgressCourses.map(course => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    </section>
                )}

                <div className="dashboard-grid">
                    <section className="dashboard-section activity-section">
                        <div className="section-header">
                            <h2>Recent Activity</h2>
                            <p>Your latest achievements</p>
                        </div>
                        <div className="activity-list">
                            {activities.map(activity => (
                                <div key={activity.id} className="activity-item card animate-slideInLeft">
                                    <span className="activity-icon">{activity.icon}</span>
                                    <div className="activity-content">
                                        {activity.type === 'completed' && (
                                            <div>
                                                <div className="activity-title">Completed module</div>
                                                <div className="activity-subtitle">{activity.module} - {activity.course}</div>
                                            </div>
                                        )}
                                        {activity.type === 'quiz' && (
                                            <div>
                                                <div className="activity-title">Quiz completed - {activity.score}%</div>
                                                <div className="activity-subtitle">{activity.module} - {activity.course}</div>
                                            </div>
                                        )}
                                        {activity.type === 'enrolled' && (
                                            <div>
                                                <div className="activity-title">Enrolled in course</div>
                                                <div className="activity-subtitle">{activity.course}</div>
                                            </div>
                                        )}
                                        {activity.type === 'achievement' && (
                                            <div>
                                                <div className="activity-title">Achievement unlocked!</div>
                                                <div className="activity-subtitle">{activity.achievement}</div>
                                            </div>
                                        )}
                                    </div>
                                    <div className="activity-time">{activity.timestamp}</div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="dashboard-section achievements-section">
                        <div className="section-header">
                            <h2>Achievements</h2>
                            <p>Your badges and rewards</p>
                        </div>
                        <div className="achievements-grid">
                            {achievements.map(achievement => (
                                <div
                                    key={achievement.id}
                                    className={`achievement-badge ${achievement.earned ? 'earned' : 'locked'} animate-scaleIn`}
                                >
                                    <div className="achievement-icon">{achievement.icon}</div>
                                    <div className="achievement-name">{achievement.name}</div>
                                    <div className="achievement-desc">{achievement.description}</div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
