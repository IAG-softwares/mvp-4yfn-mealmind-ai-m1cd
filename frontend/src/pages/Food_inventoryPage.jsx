import StatsCard from '../components/StatsCard'
import FormComponent from '../components/FormComponent'
import DataTable from '../components/DataTable'

export default function Food_inventoryPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Food Inventory</h1>
        <p className="text-slate-400">Track your food inventory with expiration monitoring and waste reduction</p>
      </div>

      <div key="0" className="card">
        <p className="text-slate-400">Component: nav</p>
      </div>

      <div key="1" className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Food Inventory</h1>
          <p className="text-slate-400">Track your food with smart expiration monitoring</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-primary"><i className="fa-solid fa-undefined mr-2"></i>undefined</button>
          <button className="btn-secondary"><i className="fa-solid fa-undefined mr-2"></i>undefined</button>
          <button className="btn-secondary"><i className="fa-solid fa-undefined mr-2"></i>undefined</button>
        </div>
      </div>

      <StatsCard key="2" data={[{"id":"items_expiring_soon","label":"Expiring Soon","icon":"exclamation-triangle","value":3},{"id":"total_inventory_value","label":"Total Value","icon":"coins","value":"$245.80"}]} />

      <div key="3" className="card">
        <p className="text-slate-400">Component: card</p>
      </div>

      <FormComponent key="4" title="Add Inventory Item" fields={[{"name":"itemName","label":"Item Name","type":"text","required":true},{"name":"quantity","label":"Quantity","type":"number","required":true},{"name":"unit","label":"Unit","type":"select","required":true,"options":["pieces","lbs","kg","oz","cups","liters","packages"]},{"name":"purchaseDate","label":"Purchase Date","type":"date","required":true},{"name":"expirationDate","label":"Expiration Date","type":"date","required":false},{"name":"location","label":"Storage Location","type":"select","required":false,"options":["Refrigerator","Freezer","Pantry","Counter"]},{"name":"category","label":"Category","type":"select","required":true,"options":["Produce","Meat","Dairy","Pantry","Frozen","Bakery","Snacks","Beverages"]},{"name":"cost","label":"Cost","type":"currency","required":false}]} />

      <DataTable key="5" columns={["Item","Quantity","Location","Purchase Date","Expires","Status"]} rows={[]} />
    </div>
  )
}
