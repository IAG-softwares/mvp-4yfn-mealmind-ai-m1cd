import StatsCard from '../components/StatsCard'
import FormComponent from '../components/FormComponent'
import DataTable from '../components/DataTable'

export default function Shopping_listPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Shopping List</h1>
        <p className="text-slate-400">Smart shopping list generated from your meal plans with budget tracking</p>
      </div>

      <div key="0" className="card">
        <p className="text-slate-400">Component: nav</p>
      </div>

      <div key="1" className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Shopping List</h1>
          <p className="text-slate-400">Smart shopping list with budget optimization</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-primary"><i className="fa-solid fa-undefined mr-2"></i>undefined</button>
          <button className="btn-secondary"><i className="fa-solid fa-undefined mr-2"></i>undefined</button>
          <button className="btn-secondary"><i className="fa-solid fa-undefined mr-2"></i>undefined</button>
        </div>
      </div>

      <StatsCard key="2" data={[{"id":"shopping_budget","label":"Weekly Budget","icon":"dollar-sign","value":"$127.50"},{"id":"shopping_completion","label":"Completion","icon":"check-circle","value":"78%"}]} />

      <FormComponent key="3" title="Add Shopping Item" fields={[{"name":"itemName","label":"Item Name","type":"text","required":true},{"name":"quantity","label":"Quantity","type":"number","required":true},{"name":"unit","label":"Unit","type":"select","required":true,"options":["pieces","lbs","kg","oz","cups","liters","gallons","packages"]},{"name":"category","label":"Category","type":"select","required":true,"options":["Produce","Meat","Dairy","Pantry","Frozen","Bakery","Snacks","Beverages"]},{"name":"estimatedPrice","label":"Estimated Price","type":"currency","required":false},{"name":"priority","label":"Priority","type":"select","required":false,"options":["High","Medium","Low"]},{"name":"store","label":"Preferred Store","type":"text","required":false}]} />

      <DataTable key="4" columns={["Item","Quantity","Category","Price","Priority","Purchased"]} rows={[]} />
    </div>
  )
}
