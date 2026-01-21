import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './CourseDetail.css';

const CourseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { courses, enrollInCourse, user } = useApp();

    const course = courses.find(c => c.id === parseInt(id));

    if (!course) {
        return (
            <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
                <h1>Course not found</h1>
                <button className="btn btn-primary" onClick={() => navigate('/courses')}>
                    Back to Courses
                </button>
            </div>
        );
    }

    const handleEnroll = () => {
        if (!course.enrolled) {
            enrollInCourse(course.id);
        } else {
            navigate(`/course/${course.id}/learn`);
        }
    };

    return (
        <div className="course-detail">
            <div className="course-hero" style={{ background: `linear-gradient(135deg, ${course.category.color}22 0%, ${course.category.color}44 100%)` }}>
                <div className="container">
                    <div className="hero-content animate-fadeIn">
                        <div className="hero-main">
                            <div className="course-breadcrumb">
                                <span className="breadcrumb-item" onClick={() => navigate('/courses')}>Courses</span>
                                <span className="breadcrumb-separator">/</span>
                                <span className="breadcrumb-item">{course.category.name}</span>
                            </div>

                            <h1 className="course-hero-title">{course.title}</h1>
                            <p className="course-hero-description">{course.description}</p>

                            <div className="course-hero-meta">
                                <div className="meta-item">
                                    <span className="meta-icon">⭐</span>
                                    <span className="meta-value">{course.rating}</span>
                                    <span className="meta-label">({course.reviews} reviews)</span>
                                </div>
                                <div className="meta-item">
                                    <span className="meta-icon">👥</span>
                                    <span className="meta-label">{course.students.toLocaleString()} students</span>
                                </div>
                                <div className="meta-item">
                                    <span className="meta-icon">⏱️</span>
                                    <span className="meta-label">{course.duration}</span>
                                </div>
                                <div className="meta-item">
                                    <span className="meta-icon">📊</span>
                                    <span className="meta-label">{course.level}</span>
                                </div>
                            </div>

                            <div className="hero-actions">
                                <button className="btn btn-primary btn-lg" onClick={handleEnroll}>
                                    {course.enrolled ? 'Continue Learning' : `Enroll Now - $${course.price}`}
                                </button>
                                {course.enrolled && course.progress > 0 && (
                                    <div className="enrolled-progress">
                                        <span className="progress-text">{course.progress}% Complete</span>
                                        <div className="progress-bar-container">
                                            <div className="progress-bar-fill" style={{ width: `${course.progress}%` }} />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="hero-thumbnail">
                            <div className="thumbnail-icon-large">{course.thumbnail}</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="course-body">
                <div className="container">
                    <div className="course-grid">
                        <div className="course-main">
                            <section className="course-section animate-slideInLeft">
                                <h2>What You'll Learn</h2>
                                <ul className="learning-outcomes">
                                    {course.whatYouLearn.map((item, index) => (
                                        <li key={index} className="outcome-item">
                                            <span className="outcome-icon">✓</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </section>

                            <section className="course-section animate-slideInLeft">
                                <h2>Course Curriculum</h2>
                                <div className="modules-list">
                                    {course.modules.map((module, index) => (
                                        <div key={module.id} className="module-item card">
                                            <div className="module-number">{index + 1}</div>
                                            <div className="module-content">
                                                <div className="module-title">{module.title}</div>
                                                <div className="module-meta">
                                                    <span className="module-type badge badge-primary">{module.type}</span>
                                                    <span className="module-duration">{module.duration}</span>
                                                </div>
                                            </div>
                                            {module.completed && (
                                                <span className="module-completed">✓</span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>

                        <div className="course-sidebar">
                            <div className="instructor-card card-glass animate-slideInRight">
                                <h3>Your Instructor</h3>
                                <div className="instructor-profile">
                                    <div className="instructor-avatar-large">{course.instructor.avatar}</div>
                                    <div className="instructor-info">
                                        <h4>{course.instructor.name}</h4>
                                        <p className="instructor-title">{course.instructor.title}</p>
                                    </div>
                                </div>
                                <p className="instructor-bio">{course.instructor.bio}</p>
                                <div className="instructor-stats">
                                    <div className="instructor-stat">
                                        <div className="stat-value">⭐ {course.instructor.rating}</div>
                                        <div className="stat-label">Rating</div>
                                    </div>
                                    <div className="instructor-stat">
                                        <div className="stat-value">👥 {course.instructor.students.toLocaleString()}</div>
                                        <div className="stat-label">Students</div>
                                    </div>
                                    <div className="instructor-stat">
                                        <div className="stat-value">📚 {course.instructor.courses}</div>
                                        <div className="stat-label">Courses</div>
                                    </div>
                                </div>
                                <div className="instructor-expertise">
                                    {course.instructor.expertise.map((skill, index) => (
                                        <span key={index} className="badge badge-secondary">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;
