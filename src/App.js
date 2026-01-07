import './App.css';
import { useContactForm } from "./contactForm.js";
function App() {
    const { formData, handleChange, handleSubmit } = useContactForm();

  return (
    <div className="App">
      <header className="App-header">
        <h1>This is  my first code <br/>for reacte.js</h1>
        <div className='App-head'>
          <div className='App-logo'>logo</div>
          <nav className='App-navbar'>
            <a href='/'>home</a>
            <a href='/'>about</a>
            <a href='/'>server</a>
            <a href='/'>contact</a>
          </nav>
          <div className='App-login'>
          <a href='/'>Login</a>
        </div>

        </div>
        <div className="App-contact">
      <h2>Contact Us</h2>
       <form onSubmit={handleSubmit}>
     {/* Name */}
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
        />
        <br /><br />

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
        />
        <br /><br />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
        />
        <br /><br />

        {/* Message */}
        <textarea
          name="message"
          placeholder="Write message"
          value={formData.message}
          onChange={handleChange}
        />

    
     <button className='btn'>Submit</button>      
     </form>
    </div>
      </header>
    </div>
    
  );
}

export default App;

// import { useState } from "react";
// import "./App.css";

// function App() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [message, setMessage] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert(
//       "Name: " + name +
//       "\nEmail: " + email +
//       "\nMessage: " + message
//     );
//   };

//   return (
//     <div className="App">
//       <h2>Contact Us</h2>

//       <form onSubmit={handleSubmit} className="contact-form">
//         <input
//           type="text"
//           placeholder="Enter your name"
//           value={name}
//           onChange={(e) => setName(e.target.value)}
//           required
//         />

//         <input
//           type="email"
//           placeholder="Enter your email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <textarea
//           placeholder="Enter your message"
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//           required
//         ></textarea>

//         <button type="submit">Send</button>
//       </form>
//     </div>
//   );
// }

// export default App;

