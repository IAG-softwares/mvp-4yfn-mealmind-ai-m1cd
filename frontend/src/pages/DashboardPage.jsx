import StatsCard from '../components/StatsCard'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-slate-400">Overview of your weekly meal planning, shopping progress, and food inventory status</p>
      </div>

      <div key="0" className="card">
        <p className="text-slate-400">Component: nav</p>
      </div>

      <div key="1" className="card">
        <p className="text-slate-400">Component: hero</p>
      </div>

      <StatsCard key="2" data={[{"id":"weekly_meals_planned","label":"Meals Planned","icon":"calendar-check","value":15},{"id":"shopping_budget","label":"Shopping Budget","icon":"dollar-sign","value":"$127.50"},{"id":"items_expiring_soon","label":"Items Expiring Soon","icon":"exclamation-triangle","value":3},{"id":"total_inventory_value","label":"Inventory Value","icon":"coins","value":"$245.80"},{"id":"shopping_completion","label":"Shopping Complete","icon":"check-circle","value":"78%"}]} />

      <div key="3" className="card">
        <p className="text-slate-400">Component: card</p>
      </div>

      <div key="4" className="card">
        <p className="text-slate-400">Component: card</p>
      </div>
    </div>
  )
}
