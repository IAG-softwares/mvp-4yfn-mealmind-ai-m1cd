import { Router } from 'express'
import mealsRoutes from './meals.js'
import shoppingRoutes from './shopping.js'
import inventoryRoutes from './inventory.js'
import aiRoutes from './ai.js'
import dashboardRoutes from './dashboard.js'

const router = Router()

router.use('/meals', mealsRoutes)
router.use('/shopping', shoppingRoutes)
router.use('/inventory', inventoryRoutes)
router.use('/ai', aiRoutes)
router.use('/dashboard', dashboardRoutes)

export default router
