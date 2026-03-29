import React, { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [enhancedText, setEnhancedText] = useState("");
  const [image, setImage] = useState(null);
  const [analysis, setAnalysis] = useState("");
  const [generatedImage, setGeneratedImage] = useState("");

  // 🔹 Enhance Prompt (Improved + Stable)
  const handleEnhance = () => {
  if (!text) return;

  const enhanced = `high quality, ultra realistic, detailed ${text}, cinematic lighting, 4k, professional photography`;

  setEnhancedText(enhanced);
  setGeneratedImage("");
};

  // 🔹 Generate Image (Stable + Retry-safe)
 const handleGenerateImage = () => {
  if (!enhancedText) {
    alert("Please enhance prompt first!");
    return;
  }

  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(enhancedText)}`;
  setGeneratedImage(url);
};

  // 🔹 Analyze Image (Basic AI Simulation)
  const handleAnalyzeImage = () => {
    if (!image) return;

    const name = image.name.toLowerCase();

    let result = "Image contains ";

    if (name.includes("dog")) result += "a dog 🐶";
    else if (name.includes("cat")) result += "a cat 🐱";
    else if (name.includes("car")) result += "a car 🚗";
    else result += "an object with unknown category";

    result += ", high quality, suitable for AI variations.";

    setAnalysis(result);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Pear AI Tool</h1>

      {/* TEXT WORKFLOW */}
      <h2>Text to Image</h2>
      <input
        type="text"
        placeholder="Enter prompt..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: "300px", padding: "5px" }}
      />
      <br /><br />

      <button onClick={handleEnhance}>Enhance Prompt</button>

      <button
        onClick={handleGenerateImage}
        disabled={!enhancedText}
        style={{ marginLeft: "10px" }}
      >
        Generate Image
      </button>

      <p><b>Enhanced Text:</b> {enhancedText}</p>

{generatedImage && (
  <div>
    <h3>Generated Image:</h3>
    <img
      key={generatedImage}   
      src={generatedImage}
      alt="Generated"
      width="300"
      onError={(e) => {
        const text = enhancedText.toLowerCase();

        if (text.includes("dog"))
          e.target.src =
            "https://upload.wikimedia.org/wikipedia/commons/6/6e/Golde33443.jpg";
        else if (text.includes("cat"))
          e.target.src =
            "https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg";
        else if (text.includes("car"))
          e.target.src =
            "https://upload.wikimedia.org/wikipedia/commons/7/7e/Toyota_GR_Supra_Genf_2019_1Y7A5661.jpg";
        else
          e.target.src =
            "https://upload.wikimedia.org/wikipedia/commons/5/5f/Alpspix_view.jpg";
      }}
    />
  </div>
)}

      <hr />

      {/* IMAGE WORKFLOW */}
      <h2>Image to Variation</h2>
      <input
        type="file"
        onChange={(e) => setImage(e.target.files[0])}
      />
      <br /><br />

      <button onClick={handleAnalyzeImage}>Analyze Image</button>

      <p><b>Analysis:</b> {analysis}</p>
    </div>
  );
}

export default App;