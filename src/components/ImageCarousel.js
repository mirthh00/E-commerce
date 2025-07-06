import React, { useState } from "react";

const ImageCarousel = ({ files }) => {
  const [index, setIndex] = useState(0);

  const prevImage = () => {
    setIndex((prev) => (prev === 0 ? files.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setIndex((prev) => (prev === files.length - 1 ? 0 : prev + 1));
  };

  return (
    <div style={{ textAlign: "center" }}>
      <div>
        <img
          src={URL.createObjectURL(files[index])}
          alt={`Slide ${index}`}
          style={{ width: 400, height: 200, borderRadius: 8 }}
        />
      </div>
      <div style={{ marginTop: 10 }}>
        <button onClick={prevImage}>⟨ Prev</button>
        <span style={{ margin: "0 10px" }}>{index + 1} / {files.length}</span>
        <button onClick={nextImage}>Next ⟩</button>
      </div>
    </div>
  );
};

export default ImageCarousel;



