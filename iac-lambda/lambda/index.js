export const handler = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const data = await res.json();

  return {
    statusCode: 200,
    body: JSON.stringify(data)
  };
};
