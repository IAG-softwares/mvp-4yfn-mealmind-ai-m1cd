import StatsCard from '../components/StatsCard'
import FormComponent from '../components/FormComponent'
import DataTable from '../components/DataTable'

export default function Meal_plannerPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Meal Planner</h1>
        <p className="text-slate-400">Plan your weekly meals with AI-powered suggestions based on your schedule and preferences</p>
      </div>

      <div key="0" className="card">
        <p className="text-slate-400">Component: nav</p>
      </div>

      <div key="1" className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Meal Planner</h1>
          <p className="text-slate-400">Plan your weekly meals with AI assistance</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-primary"><i className="fa-solid fa-undefined mr-2"></i>undefined</button>
          <button className="btn-secondary"><i className="fa-solid fa-undefined mr-2"></i>undefined</button>
        </div>
      </div>

      <StatsCard key="2" data={[{"id":"weekly_meals_planned","label":"Meals This Week","icon":"calendar-check","value":15}]} />

      <FormComponent key="3" title="Add New Meal" fields={[{"name":"mealName","label":"Meal Name","type":"text","required":true},{"name":"mealType","label":"Meal Type","type":"select","required":true,"options":["Breakfast","Lunch","Dinner","Snack"]},{"name":"scheduledDate","label":"Scheduled Date","type":"date","required":true},{"name":"servings","label":"Number of Servings","type":"number","required":true},{"name":"cookingTime","label":"Cooking Time (minutes)","type":"number","required":false},{"name":"difficulty","label":"Difficulty Level","type":"select","required":false,"options":["Easy","Medium","Hard"]},{"name":"dietaryTags","label":"Dietary Tags","type":"select","required":false,"options":["Vegetarian","Vegan","Gluten-Free","Keto","Low-Carb","High-Protein"]},{"name":"notes","label":"Notes","type":"textarea","required":false}]} />

      <DataTable key="4" columns={["Meal Name","Type","Date","Servings","Difficulty","Dietary Tags"]} rows={[]} />
    </div>
  )
}
