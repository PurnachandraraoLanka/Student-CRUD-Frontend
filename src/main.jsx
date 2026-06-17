import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import StudentCRUD from './StudentCRUD.jsx';
import "bootstrap/dist/css/bootstrap.min.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <StudentCRUD/>
  </StrictMode>,
)
