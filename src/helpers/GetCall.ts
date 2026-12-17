interface Params {
  url: string;
  auth?: boolean
}

export const GetCall = async ({ url, auth = false}: Params) => {
  const response = await fetch(`/api${url}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    },
    credentials: auth ? 'include' : undefined
  });

  const result = await response.json();
  return result;
}