import React from "react";

const Rating = () => {
  const rating = Math.floor(Math.random() * 5) + 1;

  return (
    <div className="rating-component">
      {Array(rating).fill(
        <span className="star full" style={{ fontSize: 30 }}>
          &#9733;
        </span>
      )}
      {Array(5 - rating).fill(
        <span className="star empty" style={{ fontSize: 30 }}>
          &#9734;
        </span>
      )}
    </div>
  );
};

export default Rating;
