import { useEffect, useState } from "react";

function App() {
  const [phones, setPhones] = useState([]);

  useEffect(() => {
    async function getUser() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();

        // sirf phone numbers store karo
        const phoneList = data.map(user => user.phone);
        setPhones(phoneList);

      } catch (error) {
        console.error("Error:", error);
      }
    }

    getUser();
  }, []);

  return (
    <div>
      <h2>Phone Numbers</h2>

      {phones.map((phone, index) => (
        <p key={index}>{phone}</p>
      ))}
      
    </div>
  );
}

export default App;