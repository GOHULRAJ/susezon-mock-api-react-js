import axios from "axios";

const DOMAIN = "https://testapi.susezon.com";

export const callApi = async ({ method, endpoint, headers, body }) => {

  const start = Date.now();

  const response = await axios({
    method,
    url: DOMAIN + endpoint,
    headers,
    data: body
  });

  const end = Date.now();

  return {
    data: response.data,
    status: response.status,
    time: end - start
  };

};