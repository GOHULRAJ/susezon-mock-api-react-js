import { useState } from "react";
import { callApi } from "../services/apiService";

function ApiPlayground() {

  const [method, setMethod] = useState("POST");
  const [endpoint, setEndpoint] = useState("/customer/otp/request");

  const [headers, setHeaders] = useState(
`{
 "Content-Type": "application/json"
}`
  );

  const [body, setBody] = useState(
`{
 "username": "customer1@susezon.com"
}`
  );

  const [response, setResponse] = useState(null);
  const [status, setStatus] = useState(null);
  const [time, setTime] = useState(null);
  const [loading, setLoading] = useState(false);

  const sendRequest = async () => {

    try {

      setLoading(true);

      const parsedHeaders = headers ? JSON.parse(headers) : {};
      const parsedBody = body ? JSON.parse(body) : {};

      const res = await callApi({
        method,
        endpoint,
        headers: parsedHeaders,
        body: parsedBody
      });

      setResponse(res.data);
      setStatus(res.status);
      setTime(res.time);

    } catch (error) {

      if (error.response) {

        setResponse(error.response.data);
        setStatus(error.response.status);

      } else {

        setResponse({ error: error.message });

      }

    }

    setLoading(false);

  };

  const methodColor = {
    GET: "bg-green-500",
    POST: "bg-blue-500",
    PUT: "bg-yellow-500",
    DELETE: "bg-red-500"
  };

  return (

    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-6">

        <h1 className="text-2xl font-bold mb-6">
          Susezon API Playground
        </h1>

        <p className="text-gray-500 mb-6">
          Domain: https://testapi.susezon.com
        </p>

        {/* Request Row */}

        <div className="flex gap-3 mb-6">

          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className={`text-white px-3 py-2 rounded ${methodColor[method]}`}
          >
            <option>GET</option>
            <option>POST</option>
            <option>PUT</option>
            <option>DELETE</option>
          </select>

          <input
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            className="flex-1 border p-2 rounded"
          />

          <button
            onClick={sendRequest}
            className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
          >
            Send
          </button>

        </div>

        {/* Headers */}

        <div className="mb-6">

          <h2 className="font-semibold mb-2">
            Headers
          </h2>

          <textarea
            value={headers}
            onChange={(e) => setHeaders(e.target.value)}
            className="w-full border rounded p-3 font-mono"
            rows="6"
          />

        </div>

        {/* Body */}

        <div className="mb-6">

          <h2 className="font-semibold mb-2">
            Request Body
          </h2>

          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="w-full border rounded p-3 font-mono"
            rows="8"
          />

        </div>

        {/* Response Info */}

        <div className="flex gap-6 mb-3">

          {status && (
            <div className="text-sm font-semibold">
              Status: {status}
            </div>
          )}

          {time && (
            <div className="text-sm font-semibold">
              Time: {time} ms
            </div>
          )}

        </div>

        {/* Response */}

        <div>

          <h2 className="font-semibold mb-2">
            Response
          </h2>

          <pre className="bg-black text-green-400 p-4 rounded overflow-auto max-h-96">
            {loading
              ? "Loading..."
              : JSON.stringify(response, null, 2)}
          </pre>

        </div>

      </div>

    </div>

  );

}

export default ApiPlayground;