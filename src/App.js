import { useEffect, useState } from "react";
import { generateMockData } from "./data/mockData";
import { getData, saveData } from "./utils/storage";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const storedData = getData();

    if (storedData) {
      console.log("Using Local Storage Data");
      setData(storedData);
    } else {
      console.log("Generating New Data");

      const newData = generateMockData();

      saveData(newData);

      setData(newData);
    }
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Analytics Data</h1>

      {data.map((item, index) => (
        <div key={index}>
          <h3>
            {item.name} : {item.sales}
          </h3>
        </div>
      ))}
    </div>
  );
}

export default App;