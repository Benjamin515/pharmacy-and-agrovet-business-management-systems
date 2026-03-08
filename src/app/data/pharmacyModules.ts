export interface Feature {
  name: string;
  description: string;
  subFeatures?: string[];
}

export interface Module {
  id: string;
  name: string;
  icon: string;
  description: string;
  features: Feature[];
}

export const pharmacyModules: Module[] = [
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
          "Tax identification numbers",
          "License and permit tracking"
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
          "Branch-specific pricing (if applicable)"
        ]
      },
      {
        name: "Dashboard & Analytics",
        description: "Real-time business insights",
        subFeatures: [
          "Sales overview (daily, weekly, monthly)",
          "Revenue and profit tracking",
          "Top-selling products",
          "Inventory alerts (low stock, expiring items)",
          "Customer statistics",
          "Branch comparison reports",
          "Financial summaries"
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
          "Language and localization"
        ]
      }
    ]
  },
  {
    id: "inventory-management",
    name: "Inventory & Stock Management",
    icon: "Package",
    description: "Complete inventory control, tracking, and optimization",
    features: [
      {
        name: "Product Catalogue Management",
        description: "Comprehensive product database",
        subFeatures: [
          "Medicine/product registration",
          "Generic and brand names",
          "Product categorization (prescription, OTC, controlled substances)",
          "Dosage forms and strengths",
          "Barcode/SKU generation and management",
          "Product images and descriptions",
          "Alternative/substitute products",
          "Manufacturer information"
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
          "Stock location tracking (shelf, bin, etc.)",
          "Reserved stock management",
          "Stock valuation (FIFO, LIFO, Weighted Average)"
        ]
      },
      {
        name: "Expiry Management",
        description: "Critical date tracking for pharmaceuticals",
        subFeatures: [
          "Expiry date tracking by batch",
          "Near-expiry alerts (30, 60, 90 days)",
          "Expired stock identification",
          "FEFO (First Expired First Out) enforcement",
          "Expiry management reports",
          "Automatic removal/quarantine of expired items"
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
          "Audit trail for all adjustments"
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
          "Automatic inventory updates"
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
          "Reorder suggestions"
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
          "Quick product search (name, barcode, generic)",
          "Barcode scanner integration",
          "Shopping cart management",
          "Quantity and price modification",
          "Discount application (item/transaction level)",
          "Tax calculation (VAT 16% in Kenya)",
          "Multiple payment methods support",
          "Split payment handling",
          "Customer selection for transaction",
          "Quick keys for common items"
        ]
      },
      {
        name: "Prescription Processing",
        description: "Pharmacy-specific prescription management",
        subFeatures: [
          "Prescription entry and capture",
          "Prescription image/document upload",
          "Prescription verification",
          "Controlled substance tracking",
          "Prescription history per customer",
          "Refill management",
          "Drug interaction checking",
          "Dosage instructions printing",
          "Pharmacist approval for controlled drugs"
        ]
      },
      {
        name: "Payment Processing",
        description: "Multiple payment channels",
        subFeatures: [
          "Cash payments",
          "MPesa integration (STK Push, Till Number)",
          "Card payments (POS machine integration)",
          "Bank transfers",
          "Credit/account sales",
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
          "Receipt customization (business logo, details)",
          "Email/SMS receipt delivery",
          "Receipt reprinting",
          "Invoice numbering system",
          "Receipt history and search",
          "Credit note generation"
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
          "Credit note issuance"
        ]
      },
      {
        name: "Insurance & Scheme Sales",
        description: "Third-party billing support",
        subFeatures: [
          "Insurance provider management",
          "Patient insurance verification",
          "Co-payment calculation",
          "Insurance claim creation",
          "Claim submission tracking",
          "Claim reconciliation",
          "Corporate account management"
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
          "Discount analysis"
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
          "Supplier categorization",
          "Credit terms and conditions",
          "Supplier rating and evaluation",
          "Payment terms management",
          "Supplier documents (licenses, contracts)",
          "Multiple contacts per supplier"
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
          "Supplier selection",
          "Email PO to suppliers",
          "PO tracking and status updates",
          "PO amendments and cancellations",
          "Partial deliveries handling"
        ]
      },
      {
        name: "Goods Receipt",
        description: "Incoming inventory management",
        subFeatures: [
          "GRN (Goods Received Note) creation",
          "Quality inspection checklist",
          "Batch/lot number recording",
          "Expiry date capture",
          "Quantity verification",
          "Damaged goods documentation",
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
          "Supplier statement generation"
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
          "Price comparison",
          "Procurement cost analysis"
        ]
      }
    ]
  },
  {
    id: "customer-management",
    name: "Customer Management",
    icon: "Users",
    description: "Customer relationships and loyalty programs",
    features: [
      {
        name: "Customer Database",
        description: "Comprehensive customer information",
        subFeatures: [
          "Customer registration",
          "Contact information (phone, email, address)",
          "Customer categorization (regular, walk-in, corporate)",
          "Customer identification (ID/passport)",
          "Insurance information",
          "Allergy information",
          "Emergency contacts",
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
          "Prescription history",
          "Return history",
          "Payment history"
        ]
      },
      {
        name: "Loyalty Program",
        description: "Customer retention features",
        subFeatures: [
          "Loyalty points system",
          "Points earning rules",
          "Points redemption",
          "Membership tiers",
          "Special offers for members",
          "Birthday/anniversary discounts",
          "Loyalty card generation"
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
          "Credit suspension for defaults"
        ]
      },
      {
        name: "Customer Communication",
        description: "Engagement and notifications",
        subFeatures: [
          "SMS notifications (prescription ready, promotions)",
          "Email marketing",
          "Prescription refill reminders",
          "Birthday/special occasion messages",
          "Promotional campaigns",
          "Bulk messaging",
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
          "Customer debt aging report"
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
          "Revenue forecasting"
        ]
      },
      {
        name: "Expense Management",
        description: "Business expense tracking",
        subFeatures: [
          "Expense categorization (utilities, salaries, rent, etc.)",
          "Expense entry and recording",
          "Expense approval workflow",
          "Recurring expenses setup",
          "Expense reports by category/period",
          "Budget vs. actual analysis"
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
          "Petty cash management"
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
          "Period comparison"
        ]
      },
      {
        name: "Tax Management",
        description: "Tax calculation and compliance (Kenya)",
        subFeatures: [
          "VAT calculation and tracking (16%)",
          "Zero-rated and exempt items management",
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
          "Bank statement import"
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
          "Custom financial reports"
        ]
      }
    ]
  },
  {
    id: "regulatory",
    name: "Regulatory & Compliance (Kenya)",
    icon: "FileCheck",
    description: "Compliance with Kenyan pharmacy regulations",
    features: [
      {
        name: "Pharmacy Practice License",
        description: "PPB licensing compliance",
        subFeatures: [
          "License information storage",
          "License expiry tracking",
          "Renewal reminders",
          "License document management",
          "Inspection checklist compliance"
        ]
      },
      {
        name: "Controlled Substances Register",
        description: "Narcotic and psychotropic drug control",
        subFeatures: [
          "Controlled drug categorization (Schedule 1-5)",
          "Special register for controlled drugs",
          "Receipt and dispensing documentation",
          "Running balance tracking",
          "Prescription validation for controlled drugs",
          "PPB reporting requirements",
          "Audit trail for controlled substances"
        ]
      },
      {
        name: "Pharmacist Management",
        description: "Professional staff registration",
        subFeatures: [
          "Pharmacist registration details",
          "PPB registration number tracking",
          "License validity monitoring",
          "Continuing professional development (CPD) tracking",
          "Indemnity insurance tracking",
          "Duty roster management"
        ]
      },
      {
        name: "Product Registration",
        description: "PPB product approval tracking",
        subFeatures: [
          "Product registration number storage",
          "Registered vs. unregistered identification",
          "Registration expiry tracking",
          "Alert for unregistered products",
          "Import permit tracking"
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
          "Tax compliance reports"
        ]
      },
      {
        name: "Adverse Drug Reaction Reporting",
        description: "Pharmacovigilance",
        subFeatures: [
          "ADR incident recording",
          "Patient information capture",
          "Drug information documentation",
          "Severity classification",
          "PPB notification system",
          "ADR history tracking"
        ]
      },
      {
        name: "Audit & Compliance Reports",
        description: "Regulatory documentation",
        subFeatures: [
          "Dispensing log",
          "Controlled substances register",
          "Temperature monitoring logs (cold chain)",
          "Staff training records",
          "Inspection readiness checklist",
          "Compliance audit trail"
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
          "Multi-branch access control"
        ]
      },
      {
        name: "Role-Based Access Control (RBAC)",
        description: "Granular permission system",
        subFeatures: [
          "Predefined roles (Owner, Manager, Pharmacist, Cashier, etc.)",
          "Custom role creation",
          "Module-level permissions",
          "Feature-level permissions",
          "Read/write/delete permissions",
          "Branch-specific permissions",
          "Price viewing restrictions"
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
          "Suspicious activity alerts"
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
          "Sensitive data masking"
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
          "Failed login attempts"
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
        name: "Prescription Refill Management",
        description: "Automatic refill processing",
        subFeatures: [
          "Refill schedule tracking",
          "Automatic refill reminders",
          "Refill approval workflow",
          "Refill history",
          "Chronic medication management"
        ]
      },
      {
        name: "Drug Information Database",
        description: "Clinical reference system",
        subFeatures: [
          "Drug monographs",
          "Drug interaction checker",
          "Contraindications database",
          "Dosage guidelines",
          "Allergy alerts",
          "Pregnancy/breastfeeding warnings"
        ]
      },
      {
        name: "Online/Tele-pharmacy",
        description: "Digital service delivery",
        subFeatures: [
          "Online ordering portal",
          "Virtual consultation scheduling",
          "Digital prescription submission",
          "Delivery management",
          "Online payment integration",
          "Customer mobile app"
        ]
      },
      {
        name: "Marketing & Promotions",
        description: "Sales and marketing tools",
        subFeatures: [
          "Promotional campaign management",
          "Discount schemes setup",
          "Bundle offers",
          "Flash sales",
          "Referral program",
          "Coupon generation and redemption"
        ]
      },
      {
        name: "Equipment & Asset Management",
        description: "Non-drug inventory tracking",
        subFeatures: [
          "Medical equipment inventory",
          "Asset tagging and tracking",
          "Maintenance scheduling",
          "Depreciation tracking",
          "Equipment rental management"
        ]
      },
      {
        name: "HR & Payroll Integration",
        description: "Staff management features",
        subFeatures: [
          "Staff attendance tracking",
          "Leave management",
          "Shift scheduling",
          "Commission calculation",
          "Performance tracking",
          "Payroll data export"
        ]
      },
      {
        name: "Mobile Application",
        description: "Mobile access for management",
        subFeatures: [
          "Mobile dashboard",
          "Real-time sales monitoring",
          "Inventory checks",
          "Approval workflows",
          "Report viewing",
          "Alerts and notifications"
        ]
      },
      {
        name: "API & Integrations",
        description: "Third-party system connectivity",
        subFeatures: [
          "MPesa API integration",
          "Insurance company APIs",
          "TIMS/eTIMS integration",
          "Accounting software export (QuickBooks, Sage)",
          "SMS gateway integration",
          "Email service integration",
          "Bank API connections"
        ]
      }
    ]
  }
];
