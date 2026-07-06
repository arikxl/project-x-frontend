import React, { useState, useEffect } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import ProjectPreview from './ProjectPreview';
import { useUser } from '@clerk/react';
import { apiRequest } from '../services/api';

const ProjectList = ({ showOnlyMine = false, showOnlyFavorites = false }) => {
    const [projects, setProjects] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const { user } = useUser();
    const currentUserEmail = user?.primaryEmailAddress?.emailAddress;
    const { favorites } = useOutletContext() || { favorites: [] };

    // סטייטים חדשים עבור החיפוש והמיון
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('newest'); // ברירת מחדל

    const fetchProjects = async () => {
        try {
            setIsLoading(true);

            // מעבירים רק את הנתיב היחסי. הכתובת המלאה מורכבת אוטומטית בתוך apiRequest
            const data = await apiRequest('/api/projects');

            setProjects(data);
        } catch (err) {
            // אם השרת יחזיר שגיאה, apiRequest תזרוק אותה ותגיע ישירות לכאן
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);


    let displayedProjects = projects;

    if (showOnlyMine) {
        displayedProjects = displayedProjects.filter(project => project.email === currentUserEmail);
    } else if (showOnlyFavorites) {
        displayedProjects = projects.filter(project =>
            favorites.some(favId => String(favId) === String(project.id))
        );
    }

    if (searchTerm) {
        displayedProjects = displayedProjects.filter(project =>
            project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.description.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    displayedProjects = [...displayedProjects].sort((a, b) => {
        if (sortBy === 'newest') {
            return new Date(b.created_at) - new Date(a.created_at); // בהנחה שיש שדה תאריך
        } else if (sortBy === 'oldest') {
            return new Date(a.created_at) - new Date(b.created_at); // בהנחה שיש שדה תאריך

        } else if (sortBy === 'a-z') {
            return a.title.localeCompare(b.title);
        }
        return 0;
    });



    if (isLoading) return <div className="axl-loading-pulse"></div>;
    if (error) return <div className="axl-message">שגיאה: {error}</div>;

    if (!displayedProjects || displayedProjects.length === 0) {
        return (
            <div className="axl-empty-state">
                {showOnlyFavorites ? (
                    <>
                        <h2>אין לך עדיין פרויקטים מועדפים...</h2>
                        <p>לך לעמוד הראשי ותתחיל לסמן פרויקטים שאהבת!</p>
                        <Link to={'/list'} className="axl-btn">
                            לרשימת הפרויקטים
                        </Link>
                    </>
                ) : (
                    <>
                        <h2>עדיין אין פרויקטים...</h2>
                        <p>זה הזמן ליצור ולהוסיף את הפרויקט הראשון!</p>
                        <Link to={'/create'} className="axl-btn">
                            צור פרויקט חדש
                        </Link>
                    </>
                )}
            </div>
        );
    }

    return (


      
        <section className='list-container'>
            {/* אזור החיפוש והמיון */}
            <div className="search-filter-bar">
                <input
                    type="text"
                    placeholder="חיפוש פרויקט..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="newest">הכי חדשים</option>
                    <option value="oldest">Oldest</option>
                    <option value="a-z">לפי שם (א-ת)</option>
                </select>
            </div>

            {/* רינדור הרשימה */}
            <div className='list'>
                {displayedProjects.map((project) => (
                    <ProjectPreview
                        key={project.id}
                        proj={project}
                    />
                ))}
            </div>
        </section>
    );
    // );
};

export default ProjectList;