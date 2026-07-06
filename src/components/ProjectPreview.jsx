import React from 'react';
import { Link } from 'react-router-dom';

const ProjectPreview = ({ proj }) => {
  return (
    <Link to={`/project/${proj.id}`} className="axl-project-card">

      {/* בודק שיש תמונה כדי שלא יישבר */}
      {proj.img && <img src={proj.img} alt={proj.title} />}

      <div className="axl-project-card-content">
        <h3 className="axl-project-card-title">{proj.title}</h3>

        <p className="axl-project-card-desc">
          {/* תוכל לשלב פה את שם המחבר / התיאור */}
          <strong>{proj.author}</strong><br />
          {proj.desc}
        </p>
      </div>

    </Link>
  );
};

export default ProjectPreview;