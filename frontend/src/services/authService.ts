import api from "../api/api";

export const login = async (
  username: string,
  password: string
) => {
  console.log("Sending:", { username, password });

  const response = await api.post("/token/", {
    username,
    password,
  });

  console.log("Received:", response.data);

  return response.data;
};