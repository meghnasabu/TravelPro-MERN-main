import { createRoot } from 'react-dom/client'
import { BrowserRouter} from 'react-router'
import MainRoutes from './Routes/MainRoutes.jsx'
import '../public/styles/theme.css'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <MainRoutes />
  </BrowserRouter>,
)
