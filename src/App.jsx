import { useContext, useState } from "react";
import { places } from "./data.js";
import { getImageUrl } from "./utils.js";
import { ImgSizeContext } from "./Contexts/ImgSizeContexts.js";

function App() {
  const [isLarge, setIsLarge] = useState(false);
  const imageSize = isLarge ? 150 : 100;

  return (
    <>
      <div className="p-3">
        <label htmlFor="input">
          <input
            id="input"
            type="checkbox"
            checked={isLarge}
            onChange={(e) => {
              setIsLarge(e.target.checked);
            }}
          />
          Use large images
        </label>
        <hr />
        <ImgSizeContext.Provider value={imageSize}>
          <List />
        </ImgSizeContext.Provider>
      </div>
    </>
  );
}

function List() {
  const listItems = places.map((place) => (
    <li key={place.id}>
      <Place place={place} />
    </li>
  ));
  return <ul>{listItems}</ul>;
}

function Place({ place }) {
  return (
    <>
      <PlaceImage place={place} />
      <p>
        <b>{place.name}</b>
        {": " + place.description}
      </p>
    </>
  );
}

function PlaceImage({ place }) {
  const imgSizeContext = useContext(ImgSizeContext);

  return (
    <img
      src={getImageUrl(place)}
      alt={place.name}
      width={imgSizeContext}
      height={imgSizeContext}
    />
  );
}

export default App;
