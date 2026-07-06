import React, { useState, useEffect } from 'react';
import { useUser } from '@clerk/react';
import { useParams, useNavigate, Link, useOutletContext } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt, FaTrash, FaEdit, FaHeart } from 'react-icons/fa';
import { apiRequest } from '../services/api';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user } = useUser();
  const currentUserEmail = user?.primaryEmailAddress?.emailAddress;

  const { favorites, setFavorites } = useOutletContext();
  const isFavorite = favorites.includes(project?.id);

  const handleFavoriteClick = () => {
    setFavorites((prevFavorites) => {
      if (prevFavorites.includes(project.id)) {
        // אם ה-ID כבר במערך -> נסיר אותו
        return prevFavorites.filter((id) => id !== project.id);
      } else {
        // אם ה-ID לא במערך -> נוסיף אותו
        return [...prevFavorites, project.id];
      }
    });
  };

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true); // שים לב: אם שינית ל-setIsLoading בסטייט, עדכן גם כאן

        // מעבירים את הנתיב היחסי כולל ה-id של הפרויקט
        const data = await apiRequest(`/api/projects/${id}`);

        setProject(data);
      } catch (err) {
        // apiRequest תזרוק את השגיאה באופן אוטומטי במקרה של כישלון
        setError(err.message);
      } finally {
        setLoading(false); // או setIsLoading בהתאם לסטייט שלך
      }
    };

    if (id) {
      fetchProject();
    }
  }, [id]);

  const handleDelete = async () => {
    const isConfirmed = window.confirm('האם אתה בטוח שברצונך למחוק את הפרויקט? פעולה זו בלתי הפיכה.');

    if (!isConfirmed) {
      return;
    }

    try {
      // שימוש ב-apiRequest והעברת אובייקט ההגדרות (method, headers, body)
      await apiRequest(`/api/projects/delete/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email: currentUserEmail })
      });

      // אין צורך לבדוק !response.ok, אם הגענו לכאן - המחיקה הצליחה
      alert('הפרויקט נמחק בהצלחה');
      navigate('/');
    } catch (err) {
      // במקרה של שגיאה (למשל חוסר הרשאה), ה-catch יתפוס אותה מיד
      alert(`שגיאה: ${err.message}`);
    }
  };

  if (loading) return <div className="axl-loading-pulse"></div>;
  if (error) return <div className="axl-message">שגיאה: {error}</div>;
  if (!project) return <div className="axl-message">לא נמצא פרויקט.</div>;

  return (
    <div className="axl-project-page-container">
      <div className="axl-project-details axl-details-page">

        <div className="axl-image-wrapper">
          {project.img ? (
            <img src={project.img} alt={project.title} />
          ) : (
            <div className="axl-no-image">
              אין תמונה זמינה
            </div>
          )}
          <div className="axl-date-badge">
            {new Date(project.created_at).toLocaleDateString('he-IL')}
          </div>
        </div>

        <div className="axl-content">
          <h1>{project.title}</h1>
          <p>{project.description}</p>

          <div className="axl-footer">

            {/* עוטף את כל הכפתורים יחד כדי לסדר אותם בשורה */}
            <div className="axl-buttons-container">

              {/* צד אחד - קישורים חיצוניים */}
              <div className="axl-project-links">
                {project.githubLink && (
                  <a href={project.githubLink} className="axl-btn axl-btn-github" target="_blank" rel="noreferrer">
                    <FaGithub /> <span>GitHub</span>
                  </a>
                )}
                {project.website && (
                  <a href={project.website} className="axl-btn axl-btn-primary" target="_blank" rel="noreferrer">
                    <FaExternalLinkAlt /> <span>Live Demo</span>
                  </a>
                )}

                <button
                  onClick={handleFavoriteClick}
                  className={`axl-btn pink ${isFavorite ? 'is-fav' : ''}`}
                  type="button"
                >
                  {/* אפשר לשנות את הסטייל של הלב או הטקסט לפי האם הוא מסומן */}
                  <FaHeart style={{ color: isFavorite ? 'red' : 'inherit' }} />
                  <span>{isFavorite ? 'Love It!' : 'Fav'}</span>
                </button>
              </div>

              {/* צד שני - פעולות עריכה ומחיקה (רק ליוצר) */}
              {currentUserEmail === project.email && (
                <div className="axl-actions-wrapper">
                  <button onClick={handleDelete} className="axl-btn axl-btn-delete">
                    <FaTrash /> <span>מחק</span>
                  </button>
                  <Link to={`/edit/${project.id}`} className="axl-btn axl-btn-edit">
                    <FaEdit /> <span>ערוך</span>
                  </Link>
                </div>
              )}
            </div>

            <span className="axl-author">Developed by: <strong>{project.author}</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;