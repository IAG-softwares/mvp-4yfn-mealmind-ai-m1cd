import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import DashboardPage from './pages/DashboardPage'
import Meal_plannerPage from './pages/Meal_plannerPage'
import Shopping_listPage from './pages/Shopping_listPage'
import Food_inventoryPage from './pages/Food_inventoryPage'

function App() {
  return (
    <Layout>
      <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/meal-planner" element={<Meal_plannerPage />} />
          <Route path="/shopping-list" element={<Shopping_listPage />} />
          <Route path="/food-inventory" element={<Food_inventoryPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}

export default App
