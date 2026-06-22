import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProjectPreview from './ProjectPreview';
import { useUser } from '@clerk/react';
import { apiRequest } from '../services/api';

const ProjectList = ({ showOnlyMine = false }) => {
    const [projects, setProjects] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const { user } = useUser();
    const currentUserEmail = user?.primaryEmailAddress?.emailAddress;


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


    const displayedProjects = showOnlyMine
        ? projects.filter(project => project.email === currentUserEmail)
        : projects;

    if (isLoading) return <div className="axl-loading-pulse"></div>;
    if (error) return <div className="axl-message">שגיאה: {error}</div>;

    if (!projects || projects.length === 0) {
        return (
            <div className="axl-empty-state">
                <h2>עדיין אין פרויקטים...</h2>
                <p>זה הזמן ליצור ולהוסיף את הפרויקט הראשון!</p>
                <Link to={'/create'} className="axl-btn">
                    צור פרויקט חדש
                </Link>
            </div>
        );
    }

    return (
        <section className='list'>
            {displayedProjects.map((project) => (
                <ProjectPreview
                    key={project.id}
                    proj={project}
                />
            ))}
        </section>
    );
};

export default ProjectList;