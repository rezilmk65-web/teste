import { Link } from 'react-router-dom';
import './CourseCard.css';

const CourseCard = ({ course }) => {
    return (
        <Link to={`/course/${course.id}`} className="course-card card-glass animate-fadeIn">
            <div className="course-thumbnail">
                <div className="thumbnail-icon">{course.thumbnail}</div>
                {course.enrolled && (
                    <div className="enrolled-badge">
                        <span>Enrolled</span>
                    </div>
                )}
            </div>

            <div className="course-content">
                <div className="course-category">
                    <span className="category-icon">{course.category.icon}</span>
                    <span className="category-name">{course.category.name}</span>
                </div>

                <h3 className="course-title">{course.title}</h3>

                <div className="course-instructor">
                    <span className="instructor-avatar">{course.instructor.avatar}</span>
                    <span className="instructor-name">{course.instructor.name}</span>
                </div>

                <div className="course-meta">
                    <div className="meta-item">
                        <span className="meta-icon">⭐</span>
                        <span className="meta-text">{course.rating}</span>
                        <span className="meta-subtext">({course.reviews})</span>
                    </div>
                    <div className="meta-item">
                        <span className="meta-icon">⏱️</span>
                        <span className="meta-text">{course.duration}</span>
                    </div>
                    <div className="meta-item">
                        <span className="meta-icon">👥</span>
                        <span className="meta-text">{course.students.toLocaleString()}</span>
                    </div>
                </div>

                {course.enrolled && course.progress > 0 && (
                    <div className="course-progress-section">
                        <div className="progress-info">
                            <span className="progress-label">Progress</span>
                            <span className="progress-value">{course.progress}%</span>
                        </div>
                        <div className="progress-bar-container">
                            <div
                                className="progress-bar-fill"
                                style={{ width: `${course.progress}%` }}
                            />
                        </div>
                    </div>
                )}

                <div className="course-footer">
                    <span className={`level-badge badge-${course.level.toLowerCase()}`}>
                        {course.level}
                    </span>
                    <span className="course-price">${course.price}</span>
                </div>
            </div>
        </Link>
    );
};

export default CourseCard;
