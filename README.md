# Garasi Tracker

Next.js full-stack + Supabase

Stacks:
- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase PostgreSQL
- Supabase Auth
- Supabase Storage
- Server Actions untuk mutation
- RLS untuk keamanan data
- Lucide React seperti sekarang

## Structure
```
├── App Router
├── UI / Tailwind
├── Client Components
│   └── Interaksi dashboard
│
├── Server Actions / Route Handlers
│   └── CRUD kendaraan, servis, sparepart, dll
│
└── Supabase
    ├── PostgreSQL Database
    ├── Auth
    ├── Storage → foto kendaraan
    └── Row Level Security
```

## Database Structure 
```
profiles
└── id
    name

vehicles
├── id
├── user_id
├── type                 -- Mobil / Motor
├── plate
├── color
├── year
├── model
├── cc
├── fuel
├── owner
├── vin
├── engine_no
├── stnk_date
├── insurance
├── insurance_policy
├── towing_number
├── document_location
├── avg_daily_km
└── image_url

vehicle_odometer_logs
├── id
├── vehicle_id
├── odometer
└── recorded_at

spare_parts
├── id
├── vehicle_id
├── name
├── last_service_km
├── max_life_km
├── last_service_date
└── estimated_price

service_histories
├── id
├── vehicle_id
├── part_name
├── service_date
├── odometer
├── mechanic_notes
└── cost

symptoms
├── id
├── vehicle_id
├── title
├── severity
├── status
├── date
└── note

service_checklists
├── id
├── vehicle_id
├── package
├── item
└── checked

oil_reminders
├── id
├── vehicle_id
├── name
├── last_date
├── max_months
└── note

driver_licenses
├── id
├── user_id
├── type
├── number
└── expiry_date

expenses
├── id
├── vehicle_id
├── category
├── description
├── amount
└── expense_date
```

## Split Component 

```
App
├── Navbar
├── Main Menu
├── Dashboard
├── Sub Menu
├── Official Detail
├── Odometer
├── Sparepart
├── Troubleshoot
├── Oil Reminder
├── Checklist
├── Service History
├── Expense
├── Driver License
└── Emergency

app/
├── page.tsx
├── dashboard/
│   └── page.tsx
│
├── vehicles/
│   └── [vehicleId]/
│       ├── page.tsx
│       ├── spareparts/
│       ├── services/
│       ├── symptoms/
│       └── expenses/
│
└── api/

components/
├── layout/
│   ├── Navbar.tsx
│   └── VehicleSwitcher.tsx
│
├── dashboard/
│   ├── VehicleHero.tsx
│   ├── ExpenseChart.tsx
│   ├── SmartAlert.tsx
│   └── SparepartHealth.tsx
│
├── vehicles/
│   ├── VehicleInfo.tsx
│   ├── OdometerForm.tsx
│   ├── SparepartList.tsx
│   ├── SymptomList.tsx
│   ├── ServiceHistory.tsx
│   └── ...
│
└── ui/

lib/
├── supabase/
│   ├── client.ts
│   └── server.ts
│
└── queries/
    ├── vehicles.ts
    ├── services.ts
    ├── spareparts.ts
    └── expenses.ts
```