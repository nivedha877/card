import React from "react";

 function App() {
  return (
    <div className="flex gap-4">
      <Widget
        text="Welcome to My App"
        buttonLabel="Click Me"
        onClick={() => alert("Button 1 Clicked")}
      />

      <Widget
        text="Another Widget"
        buttonLabel="Submit"
        onClick={() => alert("Button 2 Clicked")}
      />
    </div>
  );
}
export default App;