import { useState } from "react";
import { EmbeddedChat } from "@embeddedchat/react";

function App() {
  const [channel, setChannel] = useState("general");
  const [anonymous, setAnonymous] = useState(true);
  const [themeColor, setThemeColor] = useState("#000000");

  return (
    <div style={{ height: "100vh" }}>
      <div style={{ padding: "10px", background: "#f5f5f5" }}>
        <label>Channel: </label>
        <select onChange={(e) => setChannel(e.target.value)}>
          <option value="general">General</option>
          <option value="random">Random</option>
        </select>

        <label style={{ marginLeft: "10px" }}>
          Anonymous Mode:
        </label>
        <input
          type="checkbox"
          checked={anonymous}
          onChange={() => setAnonymous(!anonymous)}
        />

        <label style={{ marginLeft: "10px" }}>
          Header Color:
        </label>
        <input
          type="color"
          value={themeColor}
          onChange={(e) => setThemeColor(e.target.value)}
        />
      </div>

      <EmbeddedChat
        host="https://demo.qa.rocket.chat"
        channelName={channel}
        anonymousMode={anonymous}
        headerColor={themeColor}
      />
    </div>
  );
}

export default App;