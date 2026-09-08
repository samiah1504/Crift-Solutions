-- Optional seed: mirrors the structured TypeScript content slugs into the
-- reference tables so reporting can join against them.

insert into public.industries (slug, name, card_hook) values
  ('schools', 'Schools', 'Fees, attendance, results, staff and parents — connected in one system.'),
  ('hospitals-clinics', 'Hospitals & Clinics', 'Patients, appointments, billing, staff and records — managed, not scattered.'),
  ('retail', 'Retail Stores', 'Stock, staff and money — finally under your control.'),
  ('online-sellers', 'Online Sellers', 'Orders, payments, customers and deliveries — out of your chats.'),
  ('fashion-houses', 'Fashion Houses', 'Orders, measurements, deposits, tailors and fittings — tracked.'),
  ('food-production', 'Food & Raw Food Production', 'Raw materials, batches, costing and margins.'),
  ('real-estate', 'Real Estate', 'Properties, clients, agents, inspections and payments.'),
  ('hajj-umrah', 'Hajj & Umrah Services', 'Pilgrims, packages, payments, visas, groups and accommodation.'),
  ('interior-design', 'Interior Design', 'Clients, projects, procurement, vendors, payments and installation.'),
  ('construction', 'Construction', 'Sites, materials, contractors, billing and progress.'),
  ('logistics-distribution', 'Logistics & Distribution', 'Orders, dispatch, drivers, vehicles and proof of delivery.'),
  ('restaurants', 'Restaurants', 'Ingredients, recipes, waste and sales.'),
  ('salons-beauty', 'Salons & Beauty Businesses', 'Clients, appointments, staff commissions and product sales.'),
  ('manufacturing', 'Manufacturing', 'Raw materials in, finished goods out, true costs known.'),
  ('professional-services', 'Professional Services', 'Clients, projects, time, invoices and profitability.'),
  ('ecommerce', 'E-commerce', 'Orders, stock, payments, shipping and returns.'),
  ('other', 'Other', 'Show us how your business works.')
on conflict (slug) do nothing;

insert into public.solutions (slug, name, category) values
  ('inventory-management', 'Inventory Management', 'operations'),
  ('order-management', 'Order Management', 'operations'),
  ('procurement', 'Procurement & Purchasing', 'operations'),
  ('warehouse-management', 'Warehouse Management', 'operations'),
  ('production-management', 'Production Management', 'operations'),
  ('project-management', 'Project Management', 'operations'),
  ('delivery-management', 'Delivery Management', 'operations'),
  ('staff-management', 'Staff Management', 'people'),
  ('attendance', 'Attendance & Time', 'people'),
  ('task-management', 'Task Management', 'people'),
  ('payroll', 'Payroll', 'people'),
  ('invoicing', 'Invoicing & Receipts', 'money'),
  ('expenses', 'Expense Management', 'money'),
  ('financial-management', 'Financial Management', 'money'),
  ('profitability', 'Profitability Tracking', 'money'),
  ('customer-management', 'Customer Management (CRM)', 'customers'),
  ('client-portal', 'Client & Customer Portals', 'customers'),
  ('supplier-management', 'Supplier Management', 'customers'),
  ('business-dashboards', 'Business Dashboards', 'control'),
  ('reporting', 'Reporting & Analytics', 'control'),
  ('approval-workflows', 'Approval Workflows', 'control'),
  ('document-management', 'Document Management', 'control'),
  ('workflow-automation', 'Workflow Automation', 'automation'),
  ('notifications', 'Notifications & Messaging', 'automation'),
  ('integrations', 'Integrations', 'automation'),
  ('custom-systems', 'Custom Business Systems', 'automation')
on conflict (slug) do nothing;
