import React from "react";

const ImageText = ({ blindText, data }) => {
  return (
    <section id="imgTextType" className="section">
      <h2 className="blind">{blindText}</h2>
      <div className="imgText_inner container">
        <div className="imgText_txt">
          <div className="small">{data.subtitle}</div>
          <h3 className="title">{data.title}</h3>
          <div className="desc">{data.desc}</div>
          <ul className="list">
            {data.lists.map((list, index) => (
              <li key={index}>
                <a href="/">{list}</a>
              </li>
            ))}
          </ul>
        </div>

        {data.recipes.map((recipe) => (
          <div className={`imgText_img ${recipe.className}`} key={recipe.id}>
            <a href="/" className={recipe.btnClass}>
              {recipe.text}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ImageText;
