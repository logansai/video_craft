import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [num1, setNum1] = useState(""); // State for input value 1
  const [num2, setNum2] = useState(""); // State for input value 2
  const [array, setArray] = useState([]);
  const [addResult, setAddResult] = useState(null);
  const [videoid, setVideoid] = useState("");
  const [transcriptResult, setTranscriptResult] = useState([]);

  const fetchAPI = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/users");
      setArray(response.data.users);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const fetchADDAPI = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/result", {
        params: {
          num1: parseInt(num1), // Convert input value 1 to integer
          num2: parseInt(num2), // Convert input value 2 to integer
        },
      });
      setAddResult(response.data.result);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const fetchTranscriptsAPI = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/transcripts", {
        params: {
          video_id: videoid,
        },
      });
      // const transcriptText = response.data[0].transcript_text[2].text;
      const transcriptText = response.data[0].transcript_text;
      // Now 'transcriptText' contains the array of transcript texts
      // Do something with the transcriptText, e.g., set it in state
      setTranscriptResult(transcriptText);
    } catch (error) {
      console.error("Error Fetching Data: ", error);
    }
  };
  // const fetchADDAPI = async () => {
  //   try {
  //     const response = await axios.get("http://localhost:8080/api/result", {
  //       params: {
  //         num1: 7,
  //         num2: 10
  //       }
  //     });
  //     setAddResult(response.data.result);
  //   } catch (error) {
  //     console.error("Error fetching data:", error);
  //   }
  // };

  useEffect(() => {
    fetchAPI();
    fetchADDAPI();
    fetchTranscriptsAPI();
  }, []);

  return (
    <main className="w-full h-full">
      <h1 className="flex items-center justify-center font-bold">Heading</h1>

      <div className="flex flex-col items-center justify-center">
        {array.map((user, index) => (
          <div key={index}>
            <span>{user}</span>
            {/* <br /> */}
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center justify-center pt-8">
        <p>Addition</p>
        <div>
          <span>Enter value 1: </span>
          <input
            type="number"
            value={num1}
            onChange={(e) => setNum1(e.target.value)}
          />
        </div>
        <div>
          <span>Enter value 2: </span>
          <input
            type="number"
            value={num2}
            onChange={(e) => setNum2(e.target.value)}
          />
        </div>
        <button onClick={fetchADDAPI}>Calculate</button>
        <div>
          <span>Result: </span>
          <span>{addResult}</span>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center mt-10">
        <span>Enter video id: </span>
        <input
          type="text"
          value={videoid}
          onChange={(e) => setVideoid(e.target.value)}
        />
      <button onClick={fetchTranscriptsAPI}>Fetch Transcripts</button> {/* Changed button text */}
      <div>
        <span>Transcript: </span>
        <span>{transcriptResult}</span>
      </div>
      <div>
      <h1>Transcripts</h1>
      {transcriptResult.map((item, index) => (
        <div key={index}>
          <pre>{JSON.stringify(item, null, 2)}</pre>
        </div>
      ))}
    </div>
      </div>

    </main>
  );
}
