import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Contagem = {cont}</h1>
      <button>Incrementar</button>
    </div>
  );
}

export default App;
