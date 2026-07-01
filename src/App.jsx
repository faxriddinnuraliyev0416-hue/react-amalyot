import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState("")
  const [surname, setSurname] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${name}, Surname: ${surname}, Email: ${email}, Password: ${password}, `)
}
  return (
    <>  
      <form onSubmit={handleSubmit}>
        <label >Name</label><br />
        <input className="" onChange={(e) => setName(e.target.value)} value={name} type="text" /><br />
        <label >Surname</label><br />
        <input onChange={(e) => setSurname(e.target.value)} value={surname} type="text" /><br />
        <label >Email</label><br />
        <input onChange={(e) => setEmail(e.target.value)} value={email} type="email" /><br />
        <label >Password</label><br />
        <input onChange={(e) => setPassword(e.target.value)} value={password} type="password" /><br />
        <button type='submit'>submit</button>
     </form>
    </>
  )
}

export default App
