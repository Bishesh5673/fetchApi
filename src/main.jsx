import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Cart from './assets/Cart.jsx'
import Recipes from './assets/Recipes.jsx'
import Users from './assets/Users.jsx'
import Quotes from './assets/Quotes.jsx'

createRoot(document.getElementById('root')).render(
  <>
    <App/>
    <Cart/>
    <Recipes/>
    <Users/>
    <Quotes/>
  </>,
)
