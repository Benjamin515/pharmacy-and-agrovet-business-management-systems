import { Module } from "./pharmacyModules";

export const agrovetModules: Module[] = [
  {
    id: "business-admin",
    name: "Business Management & Administration",
    icon: "Building2",
    description: "Core business setup, configuration, and administrative controls",
    features: [
      {
        name: "Business Profile Management",
        description: "Complete business information and branding",
        subFeatures: [
          "Business registration details",
          "Logo and branding management",
          "Contact information",
          "Operating hours configuration",
          "Tax identification numbers (PIN, VAT)",
          "License and permit tracking (veterinary retail license)"
        ]
      },
      {
        name: "Branch Management",
        description: "Multi-branch support and operations",
        subFeatures: [
          "Add/remove branches",
          "Branch-specific configurations",
          "Inter-branch transfers",
          "Branch performance comparison",
          "Centralized vs. decentralized inventory",
          "Branch-specific pricing",
          "Regional management"
        ]
      },
      {
        name: "Dashboard & Analytics",
        description: "Real-time business insights",
        subFeatures: [
          "Sales overview (daily, weekly, monthly, seasonal)",
          "Revenue and profit tracking",
          "Top-selling products by category (feed, drugs, equipment)",
          "Inventory alerts (low stock, expiring items)",
          "Customer and farmer statistics",
          "Branch comparison reports",
          "Financial summaries",
          "Seasonal trends analysis"
        ]
      },
      {
        name: "System Configuration",
        description: "System-wide settings and preferences",
        subFeatures: [
          "Currency and tax settings",
          "Receipt/invoice templates",
          "Notification preferences",
          "Backup and restore settings",
          "Integration settings (MPesa, banks, etc.)",
          "Language and localization",
          "Unit of measure configuration"
        ]
      }
    ]
  },
  {
    id: "inventory-management",
    name: "Inventory & Stock Management",
    icon: "Package",
    description: "Complete inventory control for diverse agrovet products",
    features: [
      {
        name: "Product Catalogue Management",
        description: "Comprehensive product database for all categories",
        subFeatures: [
          "Product registration (feeds, drugs, equipment, seeds, etc.)",
          "Product categorization (animal health, poultry, dairy, crop, equipment)",
          "Sub-categorization (veterinary drugs, vaccines, dewormers, etc.)",
          "Packaging unit management (bags, bottles, liters, kg)",
          "Barcode/SKU generation and management",
          "Product images and descriptions",
          "Alternative/substitute products",
          "Manufacturer and supplier information",
          "Active ingredient tracking",
          "Species-specific products (cattle, poultry, goats, etc.)"
        ]
      },
      {
        name: "Stock Tracking & Control",
        description: "Real-time inventory monitoring",
        subFeatures: [
          "Current stock levels per branch",
          "Batch/lot number tracking",
          "Serial number tracking (for equipment)",
          "Minimum and maximum stock levels",
          "Reorder point alerts",
          "Stock location tracking (warehouse, shelf, bin)",
          "Reserved stock management",
          "Stock valuation (FIFO, LIFO, Weighted Average)",
          "Bulk vs. retail stock separation"
        ]
      },
      {
        name: "Expiry Management",
        description: "Critical date tracking for perishables and drugs",
        subFeatures: [
          "Expiry date tracking by batch (drugs, vaccines, feeds)",
          "Near-expiry alerts (30, 60, 90 days)",
          "Expired stock identification",
          "FEFO (First Expired First Out) enforcement",
          "Expiry management reports",
          "Automatic removal/quarantine of expired items",
          "Manufacturing date tracking"
        ]
      },
      {
        name: "Bulk & Retail Stock Management",
        description: "Handling different packaging sizes",
        subFeatures: [
          "Bulk purchase recording (bags, sacks)",
          "Retail repackaging tracking",
          "Unit conversion management",
          "Bulk-to-retail conversion rates",
          "Packaging loss accounting",
          "Mixed unit sales support"
        ]
      },
      {
        name: "Stock Adjustments",
        description: "Inventory corrections and modifications",
        subFeatures: [
          "Stock addition/reduction",
          "Damage and wastage recording",
          "Stock take/physical count",
          "Variance reporting",
          "Adjustment approval workflow",
          "Reason codes for adjustments",
          "Audit trail for all adjustments",
          "Spillage and contamination tracking"
        ]
      },
      {
        name: "Stock Transfers",
        description: "Inter-branch inventory movement",
        subFeatures: [
          "Transfer request creation",
          "Transfer approval workflow",
          "In-transit tracking",
          "Transfer receipt confirmation",
          "Transfer history and reporting",
          "Automatic inventory updates",
          "Vehicle/transport assignment"
        ]
      },
      {
        name: "Inventory Reports",
        description: "Comprehensive stock analytics",
        subFeatures: [
          "Current stock report",
          "Stock movement report",
          "Fast/slow moving items",
          "Dead stock identification",
          "Stock valuation report",
          "Expiry report",
          "Stock age analysis",
          "Reorder suggestions",
          "Category-wise stock report"
        ]
      }
    ]
  },
  {
    id: "sales-pos",
    name: "Sales & Point of Sale (POS)",
    icon: "ShoppingCart",
    description: "Efficient checkout, billing, and sales processing",
    features: [
      {
        name: "POS Interface",
        description: "Fast and intuitive checkout experience",
        subFeatures: [
          "Quick product search (name, barcode, category)",
          "Barcode scanner integration",
          "Shopping cart management",
          "Quantity and price modification",
          "Bulk sales support (50kg bags, bulk feed)",
          "Discount application (item/transaction level)",
          "Tax calculation (VAT 16% in Kenya)",
          "Multiple payment methods support",
          "Split payment handling",
          "Customer selection for transaction",
          "Quick keys for common items",
          "Weight-based pricing"
        ]
      },
      {
        name: "Prescription & Advisory Sales",
        description: "Veterinary product sales with professional advice",
        subFeatures: [
          "Veterinary prescription entry",
          "Prescription document upload",
          "Dosage calculation by animal weight",
          "Usage instructions printing",
          "Controlled veterinary drug tracking",
          "Treatment regimen setup",
          "Withdrawal period information",
          "Species-specific recommendations"
        ]
      },
      {
        name: "Payment Processing",
        description: "Multiple payment channels",
        subFeatures: [
          "Cash payments",
          "MPesa integration (STK Push, Till Number, Paybill)",
          "Card payments (POS machine integration)",
          "Bank transfers",
          "Credit/account sales (farmers credit)",
          "Cooperative society payments",
          "Split payments (multiple methods)",
          "Change calculation",
          "Payment confirmation and receipts"
        ]
      },
      {
        name: "Receipt & Invoice Management",
        description: "Documentation and printing",
        subFeatures: [
          "Digital and printed receipts",
          "Invoice generation",
          "Delivery note generation",
          "Receipt customization (business logo, details)",
          "Email/SMS receipt delivery",
          "Receipt reprinting",
          "Invoice numbering system",
          "Receipt history and search",
          "Credit note generation",
          "Tax invoice for VAT registered customers"
        ]
      },
      {
        name: "Sales Returns & Refunds",
        description: "Return processing workflow",
        subFeatures: [
          "Return authorization",
          "Full/partial returns",
          "Return reason tracking",
          "Refund processing (cash, MPesa reversal)",
          "Stock restoration",
          "Return reporting",
          "Credit note issuance",
          "Damaged product returns"
        ]
      },
      {
        name: "Bulk & Wholesale Sales",
        description: "Large volume transaction management",
        subFeatures: [
          "Wholesale pricing tiers",
          "Bulk discount schemes",
          "Quotation generation",
          "Order booking for later delivery",
          "Delivery scheduling",
          "Partial delivery tracking",
          "Farmer cooperatives/groups sales"
        ]
      },
      {
        name: "Sales Reports",
        description: "Sales performance analysis",
        subFeatures: [
          "Daily sales summary",
          "Sales by product/category",
          "Sales by payment method",
          "Cashier performance",
          "Hourly sales trends",
          "Best/worst selling products",
          "Sales comparison (period over period)",
          "Discount analysis",
          "Seasonal sales patterns",
          "Product category performance"
        ]
      }
    ]
  },
  {
    id: "procurement",
    name: "Supplier & Procurement Management",
    icon: "Truck",
    description: "Supplier relationships and purchase order management",
    features: [
      {
        name: "Supplier Database",
        description: "Comprehensive supplier information",
        subFeatures: [
          "Supplier registration and profiles",
          "Contact information management",
          "Supplier categorization (feed mills, pharma, equipment)",
          "Credit terms and conditions",
          "Supplier rating and evaluation",
          "Payment terms management",
          "Supplier documents (licenses, contracts)",
          "Multiple contacts per supplier",
          "Manufacturer vs. distributor classification"
        ]
      },
      {
        name: "Purchase Order Management",
        description: "Streamlined procurement workflow",
        subFeatures: [
          "Purchase requisition creation",
          "Auto-generation based on reorder levels",
          "Purchase order creation",
          "PO approval workflow",
          "Supplier selection and comparison",
          "Email PO to suppliers",
          "PO tracking and status updates",
          "PO amendments and cancellations",
          "Partial deliveries handling",
          "Bulk ordering for seasonal demand"
        ]
      },
      {
        name: "Goods Receipt",
        description: "Incoming inventory management",
        subFeatures: [
          "GRN (Goods Received Note) creation",
          "Quality inspection checklist",
          "Batch/lot number recording",
          "Manufacturing and expiry date capture",
          "Quantity verification (weight, count)",
          "Damaged goods documentation",
          "Temperature-sensitive product checks",
          "Automatic stock updates",
          "Discrepancy reporting",
          "Supplier invoice matching"
        ]
      },
      {
        name: "Supplier Payments",
        description: "Accounts payable management",
        subFeatures: [
          "Supplier invoice recording",
          "Payment scheduling",
          "Partial payment support",
          "Payment method tracking",
          "Payment history",
          "Outstanding balance tracking",
          "Payment reminders",
          "Supplier statement generation",
          "Bulk payment processing"
        ]
      },
      {
        name: "Procurement Reports",
        description: "Purchasing analytics",
        subFeatures: [
          "Purchase order history",
          "Supplier performance report",
          "Purchase by supplier/product",
          "Outstanding orders",
          "Delivery performance",
          "Price comparison and trends",
          "Procurement cost analysis",
          "Seasonal procurement patterns"
        ]
      }
    ]
  },
  {
    id: "customer-management",
    name: "Customer & Farmer Management",
    icon: "Users",
    description: "Customer relationships and farmer profiles",
    features: [
      {
        name: "Customer/Farmer Database",
        description: "Comprehensive customer information",
        subFeatures: [
          "Farmer/customer registration",
          "Contact information (phone, email, address, location)",
          "Farm information (size, location, livestock count)",
          "Customer categorization (small-scale, commercial, cooperative)",
          "Customer identification (ID/passport)",
          "Livestock/farming details (dairy, poultry, mixed farming)",
          "Preferred communication method",
          "Customer notes and preferences"
        ]
      },
      {
        name: "Purchase History",
        description: "Complete transaction tracking",
        subFeatures: [
          "Transaction history per customer",
          "Purchase frequency analysis",
          "Product purchase patterns",
          "Total spending tracking",
          "Seasonal buying patterns",
          "Treatment/product history by farm",
          "Return history",
          "Payment history"
        ]
      },
      {
        name: "Loyalty Program",
        description: "Customer retention features",
        subFeatures: [
          "Loyalty points system",
          "Points earning rules (volume-based)",
          "Points redemption",
          "Membership tiers",
          "Special offers for members",
          "Seasonal promotions",
          "Loyalty card generation",
          "Volume discount tracking"
        ]
      },
      {
        name: "Customer Credit Management",
        description: "Credit sales and accounts receivable",
        subFeatures: [
          "Credit limit assignment",
          "Credit sales recording",
          "Payment collection",
          "Outstanding balance tracking",
          "Credit period management",
          "Overdue accounts identification",
          "Customer statement generation",
          "Credit suspension for defaults",
          "Payment reminder SMS",
          "Installment payment plans"
        ]
      },
      {
        name: "Farm Management Integration",
        description: "Advisory and farm tracking",
        subFeatures: [
          "Farm profile (livestock inventory, crops)",
          "Vaccination schedules",
          "Treatment history",
          "Feed consumption tracking",
          "Advisory services recording",
          "Veterinary visit scheduling",
          "Farm performance tracking"
        ]
      },
      {
        name: "Customer Communication",
        description: "Engagement and notifications",
        subFeatures: [
          "SMS notifications (offers, reminders)",
          "Bulk SMS for campaigns",
          "Seasonal farming tips and advice",
          "Product availability alerts",
          "Weather and farming advisories",
          "Payment reminders",
          "Promotional campaigns",
          "Communication history tracking"
        ]
      },
      {
        name: "Customer Reports",
        description: "Customer analytics",
        subFeatures: [
          "Customer list with statistics",
          "Top customers by spending",
          "Customer acquisition trends",
          "Customer retention analysis",
          "Loyalty program performance",
          "Customer debt aging report",
          "Customer segmentation by farming type"
        ]
      }
    ]
  },
  {
    id: "financial",
    name: "Financial Tracking & Reporting",
    icon: "DollarSign",
    description: "Complete financial management and accounting",
    features: [
      {
        name: "Revenue Management",
        description: "Income tracking and analysis",
        subFeatures: [
          "Sales revenue tracking",
          "Revenue by branch/department",
          "Revenue by payment method",
          "Revenue by product category",
          "Daily/weekly/monthly revenue reports",
          "Revenue forecasting",
          "Seasonal revenue analysis"
        ]
      },
      {
        name: "Expense Management",
        description: "Business expense tracking",
        subFeatures: [
          "Expense categorization (utilities, salaries, rent, transport)",
          "Expense entry and recording",
          "Expense approval workflow",
          "Recurring expenses setup",
          "Expense reports by category/period",
          "Budget vs. actual analysis",
          "Delivery and logistics costs"
        ]
      },
      {
        name: "Cash Management",
        description: "Cash flow and till management",
        subFeatures: [
          "Opening/closing till balance",
          "Cash in/out recording",
          "Till reconciliation",
          "Cash variance reporting",
          "Float management",
          "Cash deposit tracking",
          "Petty cash management",
          "Daily banking"
        ]
      },
      {
        name: "Profit & Loss",
        description: "Profitability analysis",
        subFeatures: [
          "Income statement generation",
          "Gross profit calculation",
          "Net profit analysis",
          "Profit by product/category",
          "Profit by branch",
          "Profit margin analysis",
          "Period comparison",
          "Seasonal profitability trends"
        ]
      },
      {
        name: "Tax Management",
        description: "Tax calculation and compliance (Kenya)",
        subFeatures: [
          "VAT calculation and tracking (16%)",
          "Zero-rated items management (agricultural inputs)",
          "Exempt items identification",
          "VAT reports for KRA filing",
          "Tax period management",
          "Tax payment tracking",
          "TIMS/eTIMS integration preparation",
          "Withholding tax tracking"
        ]
      },
      {
        name: "Banking & Payments",
        description: "Bank account management",
        subFeatures: [
          "Bank account registration",
          "Bank transaction recording",
          "Bank reconciliation",
          "MPesa transaction tracking",
          "Payment gateway reconciliation",
          "Bank statement import",
          "Multiple bank account management"
        ]
      },
      {
        name: "Financial Reports",
        description: "Comprehensive financial reporting",
        subFeatures: [
          "Profit & Loss statement",
          "Cash flow statement",
          "Balance sheet",
          "Trial balance",
          "Aged receivables report",
          "Aged payables report",
          "Financial summary dashboard",
          "Custom financial reports",
          "Branch financial comparison"
        ]
      }
    ]
  },
  {
    id: "regulatory",
    name: "Regulatory & Compliance (Kenya)",
    icon: "FileCheck",
    description: "Compliance with Kenyan veterinary and agricultural regulations",
    features: [
      {
        name: "Veterinary Retail License",
        description: "Kenya Veterinary Board compliance",
        subFeatures: [
          "License information storage",
          "License expiry tracking",
          "Renewal reminders",
          "License document management",
          "Inspection checklist compliance",
          "Veterinary practice license (if applicable)"
        ]
      },
      {
        name: "Controlled Veterinary Drugs",
        description: "Special handling for restricted products",
        subFeatures: [
          "Controlled drug categorization",
          "Special register for controlled drugs",
          "Receipt and dispensing documentation",
          "Running balance tracking",
          "Prescription validation requirements",
          "Regulatory reporting",
          "Audit trail for controlled substances"
        ]
      },
      {
        name: "Product Registration & Approval",
        description: "Veterinary product compliance",
        subFeatures: [
          "Product registration number tracking",
          "PCPB (Pest Control Products Board) approval",
          "Kenya Veterinary Board approval",
          "Import permit tracking",
          "Registration expiry monitoring",
          "Alert for unregistered products"
        ]
      },
      {
        name: "TIMS/eTIMS Compliance",
        description: "KRA electronic tax system",
        subFeatures: [
          "eTIMS integration readiness",
          "Electronic invoice generation",
          "Control unit interface",
          "Fiscal receipt printing",
          "Daily Z-report submission",
          "Tax compliance reports",
          "Real-time VAT transmission"
        ]
      },
      {
        name: "Veterinary Staff Management",
        description: "Professional staff registration",
        subFeatures: [
          "Veterinarian/animal health assistant registration",
          "Kenya Veterinary Board registration number",
          "License validity monitoring",
          "Professional indemnity insurance",
          "CPD (Continuing Professional Development) tracking",
          "Duty roster management"
        ]
      },
      {
        name: "Adverse Event Reporting",
        description: "Product safety monitoring",
        subFeatures: [
          "Adverse reaction recording (animals)",
          "Product complaint documentation",
          "Incident severity classification",
          "Regulatory notification system",
          "Follow-up tracking",
          "Report history"
        ]
      },
      {
        name: "Cold Chain & Storage Compliance",
        description: "Temperature-sensitive product management",
        subFeatures: [
          "Temperature monitoring logs",
          "Cold storage equipment tracking",
          "Temperature excursion alerts",
          "Calibration schedules",
          "Vaccine storage compliance",
          "Storage condition documentation"
        ]
      },
      {
        name: "Audit & Compliance Reports",
        description: "Regulatory documentation",
        subFeatures: [
          "Dispensing log",
          "Controlled substances register",
          "Temperature monitoring records",
          "Staff training records",
          "Inspection readiness checklist",
          "Compliance audit trail",
          "Product recall documentation"
        ]
      }
    ]
  },
  {
    id: "user-security",
    name: "User Management & Security",
    icon: "Shield",
    description: "Role-based access control and security",
    features: [
      {
        name: "User Management",
        description: "Staff account administration",
        subFeatures: [
          "User account creation",
          "User profile management",
          "Password management",
          "Active/inactive user status",
          "User branch assignment",
          "Multi-branch access control",
          "Employee ID linking"
        ]
      },
      {
        name: "Role-Based Access Control (RBAC)",
        description: "Granular permission system",
        subFeatures: [
          "Predefined roles (Owner, Manager, Veterinarian, Sales Person, Cashier)",
          "Custom role creation",
          "Module-level permissions",
          "Feature-level permissions",
          "Read/write/delete permissions",
          "Branch-specific permissions",
          "Price viewing restrictions",
          "Discount authorization levels"
        ]
      },
      {
        name: "Activity Tracking & Audit",
        description: "Complete system audit trail",
        subFeatures: [
          "User login/logout tracking",
          "Transaction logging",
          "Modification history",
          "Deletion tracking",
          "IP address logging",
          "Session management",
          "Suspicious activity alerts",
          "Critical action notifications"
        ]
      },
      {
        name: "Data Security",
        description: "Protection and backup",
        subFeatures: [
          "Data encryption",
          "Automatic backup scheduling",
          "Manual backup creation",
          "Backup restoration",
          "Data export controls",
          "Sensitive data masking",
          "Cloud backup options"
        ]
      },
      {
        name: "User Reports",
        description: "User activity analytics",
        subFeatures: [
          "User activity report",
          "Login history",
          "User performance metrics",
          "Permission audit report",
          "Failed login attempts",
          "Sales person commission report"
        ]
      }
    ]
  },
  {
    id: "additional",
    name: "Additional Features",
    icon: "Settings",
    description: "Extended functionality and integrations",
    features: [
      {
        name: "Veterinary Advisory Services",
        description: "Professional consultation tracking",
        subFeatures: [
          "Consultation scheduling",
          "Farm visit planning",
          "Advisory notes and recommendations",
          "Treatment plans",
          "Follow-up scheduling",
          "Service charge tracking",
          "Advisory history per farm"
        ]
      },
      {
        name: "Delivery Management",
        description: "Product delivery and logistics",
        subFeatures: [
          "Delivery order creation",
          "Delivery scheduling",
          "Driver/vehicle assignment",
          "Route planning",
          "Delivery status tracking",
          "Proof of delivery capture",
          "Delivery charges calculation",
          "Failed delivery management"
        ]
      },
      {
        name: "Equipment Rental & Hire Purchase",
        description: "Asset financing and rental",
        subFeatures: [
          "Rental product catalog",
          "Rental agreement creation",
          "Deposit management",
          "Rental period tracking",
          "Return processing",
          "Hire purchase schemes",
          "Installment payment tracking",
          "Asset repossession management"
        ]
      },
      {
        name: "Cooperative/Group Sales",
        description: "Bulk sales to farmer groups",
        subFeatures: [
          "Cooperative registration",
          "Group order management",
          "Bulk discount schemes",
          "Member allocation tracking",
          "Group credit management",
          "Payment collection per member",
          "Group performance reporting"
        ]
      },
      {
        name: "Marketing & Promotions",
        description: "Sales and marketing tools",
        subFeatures: [
          "Promotional campaign management",
          "Seasonal discount schemes",
          "Bundle offers (feed + supplements)",
          "Flash sales",
          "Referral program",
          "Coupon generation and redemption",
          "Product demo tracking"
        ]
      },
      {
        name: "Agricultural Calendar Integration",
        description: "Seasonal planning tools",
        subFeatures: [
          "Planting season reminders",
          "Vaccination schedule templates",
          "Seasonal product recommendations",
          "Weather-based advisories",
          "Crop cycle tracking",
          "Livestock breeding cycle management"
        ]
      },
      {
        name: "Mobile Application",
        description: "Mobile access for management and customers",
        subFeatures: [
          "Mobile dashboard (management)",
          "Real-time sales monitoring",
          "Inventory checks",
          "Approval workflows",
          "Report viewing",
          "Alerts and notifications",
          "Customer/farmer mobile app",
          "Mobile ordering",
          "Mobile payments"
        ]
      },
      {
        name: "Training & Knowledge Base",
        description: "Product information and staff training",
        subFeatures: [
          "Product usage guides",
          "Video tutorials",
          "Dosage calculators",
          "Disease identification guide",
          "Staff training materials",
          "FAQ management",
          "Best practices documentation"
        ]
      },
      {
        name: "Weather & Market Integration",
        description: "External data integration",
        subFeatures: [
          "Weather forecast integration",
          "Market price tracking (livestock, produce)",
          "Commodity price alerts",
          "Farming advisories based on weather",
          "Seasonal demand forecasting"
        ]
      },
      {
        name: "Equipment & Asset Management",
        description: "Non-product inventory tracking",
        subFeatures: [
          "Equipment inventory (scales, pumps, etc.)",
          "Asset tagging and tracking",
          "Maintenance scheduling",
          "Depreciation tracking",
          "Equipment warranty management",
          "Repair history"
        ]
      },
      {
        name: "HR & Payroll Integration",
        description: "Staff management features",
        subFeatures: [
          "Staff attendance tracking",
          "Leave management",
          "Shift scheduling",
          "Commission calculation (sales-based)",
          "Performance tracking",
          "Payroll data export",
          "Target setting and tracking"
        ]
      },
      {
        name: "API & Integrations",
        description: "Third-party system connectivity",
        subFeatures: [
          "MPesa API integration",
          "TIMS/eTIMS integration",
          "Accounting software export (QuickBooks, Sage)",
          "SMS gateway integration",
          "Email service integration",
          "Bank API connections",
          "Weather API integration",
          "Supplier EDI integration"
        ]
      }
    ]
  }
];
