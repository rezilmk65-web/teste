import { createContext, useContext, useState } from 'react';
import { courses as initialCourses, currentUser as initialUser } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [user, setUser] = useState(initialUser);
    const [courses, setCourses] = useState(initialCourses);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(null);

    const enrollInCourse = (courseId) => {
        setCourses(prevCourses =>
            prevCourses.map(course =>
                course.id === courseId
                    ? { ...course, enrolled: true, progress: 0 }
                    : course
            )
        );

        setUser(prevUser => ({
            ...prevUser,
            enrolledCourses: [...prevUser.enrolledCourses, courseId],
            stats: {
                ...prevUser.stats,
                coursesEnrolled: prevUser.stats.coursesEnrolled + 1,
            },
        }));
    };

    const updateCourseProgress = (courseId, progress) => {
        setCourses(prevCourses =>
            prevCourses.map(course =>
                course.id === courseId
                    ? { ...course, progress }
                    : course
            )
        );
    };

    const completeModule = (courseId, moduleId) => {
        setCourses(prevCourses =>
            prevCourses.map(course => {
                if (course.id === courseId) {
                    const updatedModules = course.modules.map(module =>
                        module.id === moduleId ? { ...module, completed: true } : module
                    );
                    const completedCount = updatedModules.filter(m => m.completed).length;
                    const newProgress = Math.round((completedCount / updatedModules.length) * 100);

                    return { ...course, modules: updatedModules, progress: newProgress };
                }
                return course;
            })
        );
    };

    const value = {
        user,
        setUser,
        courses,
        setCourses,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        enrollInCourse,
        updateCourseProgress,
        completeModule,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within AppProvider');
    }
    return context;
};
