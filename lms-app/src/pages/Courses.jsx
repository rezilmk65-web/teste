import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { categories } from '../data/mockData';
import CourseCard from '../components/CourseCard';
import './Courses.css';

const Courses = () => {
    const { courses, searchQuery, selectedCategory, setSelectedCategory } = useApp();
    const [sortBy, setSortBy] = useState('popular');

    const filteredAndSortedCourses = useMemo(() => {
        let filtered = courses;

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(course =>
                course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                course.instructor.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Filter by category
        if (selectedCategory) {
            filtered = filtered.filter(course => course.category.id === selectedCategory);
        }

        // Sort
        const sorted = [...filtered].sort((a, b) => {
            switch (sortBy) {
                case 'popular':
                    return b.students - a.students;
                case 'rating':
                    return b.rating - a.rating;
                case 'newest':
                    return new Date(b.lastUpdated) - new Date(a.lastUpdated);
                case 'price-low':
                    return a.price - b.price;
                case 'price-high':
                    return b.price - a.price;
                default:
                    return 0;
            }
        });

        return sorted;
    }, [courses, searchQuery, selectedCategory, sortBy]);

    return (
        <div className="courses-page">
            <div className="container">
                <div className="courses-header animate-fadeIn">
                    <div>
                        <h1>Explore <span className="text-gradient">Courses</span></h1>
                        <p>Discover your next learning adventure from {courses.length} premium courses</p>
                    </div>
                </div>

                <div className="courses-filters animate-slideInRight">
                    <div className="filter-group">
                        <label className="filter-label">Category</label>
                        <div className="category-filters">
                            <button
                                className={`category-btn ${!selectedCategory ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(null)}
                            >
                                All Courses
                            </button>
                            {categories.map(category => (
                                <button
                                    key={category.id}
                                    className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                                    onClick={() => setSelectedCategory(category.id)}
                                >
                                    <span className="category-btn-icon">{category.icon}</span>
                                    <span>{category.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="filter-group">
                        <label className="filter-label">Sort by</label>
                        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
                            <option value="popular">Most Popular</option>
                            <option value="rating">Highest Rated</option>
                            <option value="newest">Newest</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                        </select>
                    </div>
                </div>

                <div className="courses-results">
                    <div className="results-header">
                        <h2>{filteredAndSortedCourses.length} Courses Found</h2>
                    </div>

                    {filteredAndSortedCourses.length > 0 ? (
                        <div className="grid grid-cols-3">
                            {filteredAndSortedCourses.map(course => (
                                <CourseCard key={course.id} course={course} />
                            ))}
                        </div>
                    ) : (
                        <div className="no-results card">
                            <div className="no-results-icon">🔍</div>
                            <h3>No courses found</h3>
                            <p>Try adjusting your filters or search query</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Courses;
