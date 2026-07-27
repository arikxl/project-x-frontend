import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate, useParams } from 'react-router-dom';
import { apiRequest } from '../services/api';
import { useUser, useAuth } from '@clerk/react';

const ProjectFormPage = () => {
  const { user, isSignedIn, isLoaded } = useUser();
  const { getToken } = useAuth();
  const navigate = useNavigate();

  const { id } = useParams();
  const isEditMode = Boolean(id);

  // 1. הוספנו סטייט שבודק הרשאות (מתחיל כ-true רק במצב עריכה)
  const [isCheckingAuth, setIsCheckingAuth] = useState(isEditMode);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [img, setImg] = useState('');
  const [githubLink, setGithubLink] = useState('');
  const [website, setWebsite] = useState('');

  useEffect(() => {
    const fetchProjectData = async () => {
      if (isEditMode && id) {
        try {
          const data = await apiRequest(`/api/projects/${id}`);

          console.log("🚀 Project data from DB:", data);
          console.log("👤 Current Clerk User ID:", user.id);

          // 2. הבדיקה הקריטית: האם המשתמש המחובר הוא בעלי הפרויקט?
          // חשוב: תשנה את 'data.userId' לשם השדה האמיתי שמייצג את המזהה במסד הנתונים שלך 
          // (למשל: data.email, data.authorId או data.clerk_id)
          const projectOwnerIdentifier = data.email;

          if (projectOwnerIdentifier !== user?.primaryEmailAddress?.emailAddress) {
            console.warn("ניסיון גישה לפרויקט שאינו של המשתמש");
            navigate('/', { replace: true }); // מעיף אותו החוצה ולא מאפשר לו לחזור עם כפתור 'אחורה' בדפדפן
            return; // עוצרים את המשך הפונקציה
          }

          setTitle(data.title || '');
          setDescription(data.description || '');
          setImg(data.img || '');
          setGithubLink(data.githubLink || '');
          setWebsite(data.website || '');

          // 3. אישרנו שהפרויקט שלו - אפשר להסיר את מסך הטעינה
          setIsCheckingAuth(false);

        } catch (error) {
          console.error("שגיאה בשליפת פרטי הפרויקט:", error.message);
          navigate('/', { replace: true });
        }
      }
    };

    // 4. אנחנו מריצים את השליפה רק אחרי ש-Clerk נטען ויש לנו אובייקט user להשוות מולו
    if (isLoaded && isSignedIn) {
      if (isEditMode) {
        fetchProjectData();
      } else {
        setIsCheckingAuth(false); // במצב יצירה אין מה לבדוק
      }
    }
  }, [id, isEditMode, isLoaded, isSignedIn, user, navigate]);

  const submitForm = async (e) => {
    e.preventDefault();
    const token = await getToken();

    const projectData = {
      title,
      description,
      img,
      githubLink,
      website,
    };

    const apiPath = isEditMode
      ? `/api/projects/edit/${id}`
      : `/api/projects/create`;

    const fetchMethod = isEditMode ? 'PUT' : 'POST';

    try {
      await apiRequest(apiPath, {
        method: fetchMethod,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(projectData),
      });

      navigate('/');
    } catch (error) {
      console.error("שגיאה בשליחת הנתונים:", error.message);
    }
  };

  const handleFileChange = async (event) => {
    // ... השארתי ללא שינוי ...
    const file = event.target.files[0];
    if (!file) return;

    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
      const filePath = `uploads/${fileName}`;

      const { data, error } = await supabase.storage
        .from('project-img')
        .upload(filePath, file);

      if (error) throw error;

      const { data: urlData } = supabase.storage
        .from('project-img')
        .getPublicUrl(filePath);

      setImg(urlData.publicUrl);
    } catch (error) {
      console.error("שגיאה בהעלאה:", error.message);
    }
  };

  // 5. הוספנו את isCheckingAuth כדי להציג את האנימציה גם בזמן שאנחנו מוודאים הרשאות
  if (!isLoaded || isCheckingAuth) {
    return (
      <div className="axl-status-wrapper">
        <div className="axl-loading-pulse"></div>
        <p className="axl-status-text">טוען נתונים ומוודא הרשאות...</p>
      </div>
    );
  }

  if (!isSignedIn) {
    return (
      <div className="axl-status-wrapper">
        <div className="axl-auth-card">
          <p className="axl-alert-text">גישה מוגבלת</p>
          <p className="axl-status-text">עליך להיות מחובר כדי לנהל פרויקטים.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="axl-form-container">
      {/* ... ה-JSX של הטופס ללא שינוי ... */}
      <h1 className="axl-form-title">
        {isEditMode ? 'Edit Project' : 'Create a New Project'}
      </h1>

      <form onSubmit={submitForm} className="axl-project-form">

        <div className='axl-form-group'>
          <label className="axl-label">Project Title</label>
          <input
            type="text"
            className="axl-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="E.g. My Awesome App"
            required
          />
        </div>

        <div className='axl-form-group'>
          <label className="axl-label">Project Description</label>
          <textarea
            className="axl-textarea"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Tell us about your project..."
          />
        </div>

        <div className="axl-form-row">
          <div className='axl-form-group'>
            <label className="axl-label">Github Link</label>
            <input
              type="text"
              className="axl-input"
              value={githubLink}
              onChange={(e) => setGithubLink(e.target.value)}
              placeholder="https://github.com/..."
            />
          </div>

          <div className='axl-form-group'>
            <label className="axl-label">Website Link</label>
            <input
              type="text"
              className="axl-input"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://myproject.com"
            />
          </div>
        </div>

        <div className='axl-form-group'>
          <label className="axl-label">Project Image</label>
          {img && (
            <div style={{ marginBottom: '10px' }}>
              <img src={img} alt="Project Preview" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }} />
            </div>
          )}
          <input
            type="file"
            className="axl-file-input"
            accept="image/*"
            onChange={handleFileChange}
          />
          {img && <p className="axl-upload-status">✓ Image is ready</p>}
        </div>

        <button type='submit' className="axl-submit-btn">
          {isEditMode ? 'Save Changes' : 'Create Project'}
        </button>

      </form>
    </div>
  )
}

export default ProjectFormPage;