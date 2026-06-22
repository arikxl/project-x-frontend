import React from 'react'
import { Link } from 'react-router-dom';

const style = `
/* From Uiverse.io by gharsh11032000 */
.card {
  position: relative;
  width: 300px;
  height: 200px;
  background: linear-gradient(-45deg, #f89b29 0%, #ff0f7b 100% );
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  transition: all 0.6s cubic-bezier(0.23, 1, 0.320, 1);
}


.card:hover {
  transform: rotate(-5deg) scale(1.1);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
}

.card__content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(-45deg);
  width: 98%;
  height: 98%;
  border-radius: 10px;
  padding: 20px;
  box-sizing: border-box;
  background-color: #fff;
  opacity: 0;
  transition: all 0.6s cubic-bezier(0.23, 1, 0.320, 1);
}

.card:hover .card__content {
  transform: translate(-50%, -50%) rotate(0deg);
  opacity: 1;
}

.card__title {
  margin: 0;
  font-size: 24px;
  color: #333;
  font-weight: 700;
}

.card__description {
  margin: 10px 0 0;
  font-size: 14px;
  color: #777;
  line-height: 1.4;
}

img{
  width:97%;
  height:96%;
  border-radius:10px;
  object-fit:cover;
}

`;



const ProjectPreview = ({ proj }) => {
  console.log(proj.title)
  return (
    <>
      <style>{style}</style>
      <Link to={`/project/${proj.id}`} className="card">

        <img src={ proj.img} />
        
        <div className="card__content">
          <p className="card__title">{ proj.title}</p>
          <p className="card__description">
          {proj.author }
            { proj.desc}
          </p>
        </div>
      </Link>




    </>



    // <h2>{proj.title }</h2>
  )
}

export default ProjectPreview