import { useApp } from '../context/AppContext';
import { achievements } from '../data/mockData';
import CourseCard from '../components/CourseCard';
import './Profile.css';

const Profile = () => {
    const { user, courses } = useApp();
    const enrolledCourses = courses.filter(c => c.enrolled);
    const completedCourses = enrolledCourses.filter(c => c.progress === 100);

    return (
        <div className="profile-page">
            <div className="container">
                <div className="profile-header animate-fadeIn">
                    <div className="profile-banner">
                        <div className="banner-gradient" />
                    </div>
                    <div className="profile-info">
                        <div className="profile-avatar-large">{user.avatar}</div>
                        <div className="profile-details">
                            <h1>{user.name}</h1>
                            <p className="profile-email">{user.email}</p>
                            <p className="profile-joined">Member since {new Date(user.joinedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
                        </div>
                    </div>
                </div>

                <div className="profile-stats-grid">
                    <div className="profile-stat-card card-glass">
                        <div className="stat-icon-wrapper" style={{ background: 'var(--gradient-primary)' }}>
                            <span className="stat-icon">📚</span>
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">{user.stats.coursesEnrolled}</div>
                            <div className="stat-label">Courses Enrolled</div>
                        </div>
                    </div>
                    <div className="profile-stat-card card-glass">
                        <div className="stat-icon-wrapper" style={{ background: 'var(--gradient-success)' }}>
                            <span className="stat-icon">✅</span>
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">{user.stats.coursesCompleted}</div>
                            <div className="stat-label">Courses Completed</div>
                        </div>
                    </div>
                    <div className="profile-stat-card card-glass">
                        <div className="stat-icon-wrapper" style={{ background: 'var(--gradient-accent)' }}>
                            <span className="stat-icon">⏰</span>
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">{user.stats.hoursLearned}</div>
                            <div className="stat-label">Hours Learned</div>
                        </div>
                    </div>
                    <div className="profile-stat-card card-glass">
                        <div className="stat-icon-wrapper" style={{ background: 'var(--gradient-warm)' }}>
                            <span className="stat-icon">🏆</span>
                        </div>
                        <div className="stat-content">
                            <div className="stat-value">{user.stats.achievementsEarned}</div>
                            <div className="stat-label">Achievements</div>
                        </div>
                    </div>
                </div>

                <section className="profile-section">
                    <h2>Achievements & Badges</h2>
                    <div className="achievements-showcase">
                        {achievements.map(achievement => (
                            <div
                                key={achievement.id}
                                className={`achievement-card ${achievement.earned ? 'earned' : 'locked'} animate-scaleIn`}
                            >
                                <div className="achievement-icon-large">{achievement.icon}</div>
                                <div className="achievement-details">
                                    <h3>{achievement.name}</h3>
                                    <p>{achievement.description}</p>
                                </div>
                                {achievement.earned && (
                                    <div className="earned-checkmark">✓</div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                {completedCourses.length > 0 && (
                    <section className="profile-section">
                        <h2>Completed Courses</h2>
                        <div className="grid grid-cols-3">
                            {completedCourses.map(course => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    </section>
                )}

                <section className="profile-section">
                    <h2>Learning Activity</h2>
                    <div className="activity-chart card-glass">
                        <div className="chart-placeholder">
                            <p>📊 Activity chart visualization would appear here</p>
                            <p className="chart-subtitle">Tracking your learning progress over time</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Profile;
