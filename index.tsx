import React, { useState, useEffect, useMemo, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { createPortal } from 'react-dom';

// --- Icons (Feather UI) ---
const Icons = {
  Grid: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>,
  Package: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"></line><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>,
  FileText: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>,
  Settings: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>,
  LogOut: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>,
  Plus: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>,
  Trash: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>,
  Printer: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>,
  Users: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>,
  DollarSign: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>,
  X: (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
};

// --- Utilities ---
const generateId = () => Math.random().toString(36).substr(2, 9);
const formatDate = (date: string) => new Date(date).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
const formatCurrency = (amount: number, currency: string) => new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);

// --- Types ---
interface Tenant {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  status: 'active' | 'suspended';
  subscriptionType: 'basic' | 'pro' | 'enterprise';
  lastPaymentDate?: string;
  createdAt: string;
  settings: AgencySettings;
}

interface AgencySettings {
  companyName: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  currency: string;
  taxRate: number;
  logoUrl?: string;
  paymentMethods: PaymentMethod[];
  footerText: string;
  invoicePrefix: string;
  quotePrefix: string;
}

interface PaymentMethod {
  id: string;
  name: string;
  details: string;
}

interface ProductStandard {
  id: string;
  name: string;
  pricePerM2: number;
  setupFee: number;
  wastePercent: number;
}

interface Product {
  id: string;
  tenantId: string;
  code: string;
  title: string;
  description: string;
  type: 'dimensional' | 'fixed';
  unit: string;
  standards: ProductStandard[];
}

interface LineItem {
  id: string;
  productId: string;
  productName: string;
  standardName: string;
  width: number;
  height: number;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  details: string;
}

interface Document {
  id: string;
  tenantId: string;
  number: string;
  type: 'quote' | 'invoice';
  clientName: string;
  clientPhone: string;
  clientAddress?: string;
  items: LineItem[];
  subtotal: number;
  taxAmount: number;
  taxRate: number;
  total: number;
  status: 'draft' | 'accepted' | 'paid' | 'rejected' | 'pending';
  date: string;
}

// --- Initial Data Seeds ---
const DEFAULT_AGENCY_SETTINGS: AgencySettings = {
  companyName: 'My Print Agency',
  address: '123 Market Street, City Center',
  phone: '+1 234 567 890',
  email: 'contact@agency.com',
  website: 'www.agency.com',
  currency: 'USD',
  taxRate: 0,
  paymentMethods: [
    { id: 'pm1', name: 'Bank Transfer', details: 'Acc: 123-456-7890 (National Bank)' },
    { id: 'pm2', name: 'Mobile Money', details: 'Pay to: +252 61 555 5555' }
  ],
  footerText: 'Thank you for your business. Please pay within 7 days.',
  invoicePrefix: 'INV-',
  quotePrefix: 'QT-'
};

// --- Components ---
const Button = ({ children, variant = 'primary', className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'ghost' }) => {
  const base = "px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 text-sm focus:ring-2 focus:ring-offset-1 focus:outline-none";
  const variants = {
    primary: "bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-900",
    secondary: "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 focus:ring-slate-200 shadow-sm",
    danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-600",
    success: "bg-emerald-600 text-white hover:bg-emerald-700 focus:ring-emerald-600",
    ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:ring-slate-100"
  };
  return <button className={`${base} ${variants[variant]} ${className || ''}`} {...props}>{children}</button>;
};

const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input {...props} className={`bg-white border border-slate-200 rounded-lg px-3 py-2.5 w-full text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all ${props.className || ''}`} />
);

const Card = ({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement> & { children?: React.ReactNode }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-slate-200 ${className || ''}`} {...props}>{children}</div>
);

// --- Print Template (A5) ---
const A5InvoiceTemplate = ({ doc, settings }: { doc: Document, settings: AgencySettings }) => {
  if (!doc) return null;

  return (
    <div className="w-[148mm] h-[209mm] mx-auto bg-white relative text-slate-800 shadow-xl overflow-hidden font-sans flex flex-col">
      {/* Header Content */}
      <div className="px-[10mm] pt-[10mm] pb-6 border-b border-slate-200 flex justify-between items-start">
        <div className="w-1/2">
          {settings.logoUrl && (
            <img src={settings.logoUrl} alt="Logo" className="h-12 mb-3 object-contain" />
          )}
          {!settings.logoUrl && (
            <h1 className="text-xl font-extrabold uppercase tracking-tight text-slate-900 mb-2">{settings.companyName}</h1>
          )}
          <div className="text-[10px] text-slate-500 leading-relaxed max-w-[50mm]">
            <p className="font-semibold text-slate-700">{settings.companyName}</p>
            <p className="whitespace-pre-wrap">{settings.address}</p>
          </div>
        </div>
        <div className="w-1/2 text-right">
          <h2 className="text-3xl font-light text-slate-300 uppercase tracking-widest">{doc.type === 'quote' ? 'Quote' : 'Invoice'}</h2>
          <div className="flex flex-col items-end mt-2">
            <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-0.5">{doc.type === 'quote' ? 'Ref #' : 'Invoice #'}</span>
            <span className="text-lg font-bold text-slate-900">{doc.number}</span>
          </div>
        </div>
      </div>

      {/* Info Strip */}
      <div className="px-[10mm] py-6 flex items-start gap-8">
        <div className="flex-1">
          <h3 className="text-[9px] font-bold uppercase text-slate-400 tracking-wider mb-2">Bill To</h3>
          <p className="font-bold text-slate-900 text-sm">{doc.clientName}</p>
          {doc.clientPhone && <p className="text-xs text-slate-500 mt-1">{doc.clientPhone}</p>}
          {doc.clientAddress && <p className="text-xs text-slate-500 mt-0.5 whitespace-pre-wrap">{doc.clientAddress}</p>}
        </div>
        <div className="w-1/3 space-y-3">
          <div className="flex justify-between text-xs border-b border-slate-100 pb-1">
            <span className="text-slate-500">Date</span>
            <span className="font-medium text-slate-900">{formatDate(doc.date)}</span>
          </div>
          {doc.status !== 'pending' && (
            <div className="flex justify-between text-xs border-b border-slate-100 pb-1">
              <span className="text-slate-500">Status</span>
              <span className={`font-bold uppercase ${doc.status === 'paid' ? 'text-emerald-600' : 'text-slate-700'}`}>{doc.status}</span>
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="px-[10mm] flex-1">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b-2 border-slate-100 text-slate-900">
              <th className="py-2 text-left w-1/2 font-bold uppercase text-[10px] tracking-wider">Description</th>
              <th className="py-2 text-center font-bold uppercase text-[10px] tracking-wider">Qty</th>
              <th className="py-2 text-right w-20 font-bold uppercase text-[10px] tracking-wider">Price</th>
              <th className="py-2 text-right w-24 font-bold uppercase text-[10px] tracking-wider">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {doc.items.map((item, i) => (
              <tr key={i}>
                <td className="py-3 pr-2 align-top">
                  <span className="font-semibold block text-slate-800 text-sm mb-0.5">{item.productName}</span>
                  <span className="text-[10px] text-slate-500">{item.details}</span>
                </td>
                <td className="py-3 text-center align-top text-slate-600">{item.quantity}</td>
                <td className="py-3 text-right align-top text-slate-600">{formatCurrency(item.unitPrice, settings.currency)}</td>
                <td className="py-3 text-right font-bold text-slate-900 align-top">{formatCurrency(item.subtotal, settings.currency)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Area */}
      <div className="px-[10mm] pb-[10mm] pt-4 mt-auto">
        <div className="flex gap-8 border-t border-slate-200 pt-4">
          <div className="w-7/12">
            <h4 className="text-[10px] font-bold uppercase text-slate-400 mb-2">Payment Details</h4>
            <div className="space-y-2">
              {settings.paymentMethods.map(pm => (
                <div key={pm.id} className="text-[10px] text-slate-600">
                  <span className="font-bold text-slate-800 mr-2">{pm.name}:</span>
                  <span className="font-mono">{pm.details}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100">
              <p className="text-[9px] text-slate-400">{settings.footerText}</p>
            </div>
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Subtotal</span>
              <span>{formatCurrency(doc.subtotal, settings.currency)}</span>
            </div>
            {doc.taxAmount > 0 && (
              <div className="flex justify-between text-xs text-slate-500">
                <span>Tax ({doc.taxRate}%)</span>
                <span>{formatCurrency(doc.taxAmount, settings.currency)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold text-slate-900 pt-2 border-t border-slate-200 mt-2">
              <span>Total</span>
              <span>{formatCurrency(doc.total, settings.currency)}</span>
            </div>
          </div>
        </div>

        <div className="text-center mt-8 pt-4 border-t border-slate-100">
          <div className="flex justify-center items-center gap-4 text-[9px] text-slate-400 font-medium uppercase tracking-widest">
            {settings.phone && <span>{settings.phone}</span>}
            {settings.phone && settings.email && <span>•</span>}
            {settings.email && <span>{settings.email}</span>}
            {settings.email && settings.website && <span>•</span>}
            {settings.website && <span>{settings.website}</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Helper: PrintPortal (Fixes Minified Error #31) ---
const PrintPortal = ({ doc, settings }: { doc: Document, settings: AgencySettings }) => {
  const printRoot = document.getElementById('print-portal');
  if (!printRoot) return null;

  return (
    <>
      <div className="print-preview-wrapper">
        <A5InvoiceTemplate doc={doc} settings={settings} />
      </div>
      {createPortal(
        <A5InvoiceTemplate doc={doc} settings={settings} />,
        printRoot
      )}
    </>
  );
};

// --- Application Logic ---
function App() {
  const [session, setSession] = useState<{ type: 'super_admin' | 'tenant', tenantId?: string } | null>(null);
  const [tenants, setTenants] = useState<Tenant[]>(() => {
    const s = localStorage.getItem('exisabi_tenants');
    return s ? JSON.parse(s) : [];
  });
  const [products, setProducts] = useState<Product[]>(() => {
    const s = localStorage.getItem('exisabi_products');
    return s ? JSON.parse(s) : [];
  });
  const [documents, setDocuments] = useState<Document[]>(() => {
    const s = localStorage.getItem('exisabi_docs');
    return s ? JSON.parse(s) : [];
  });

  useEffect(() => localStorage.setItem('exisabi_tenants', JSON.stringify(tenants)), [tenants]);
  useEffect(() => localStorage.setItem('exisabi_products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('exisabi_docs', JSON.stringify(documents)), [documents]);

  const currentTenant = session?.type === 'tenant' ? tenants.find(t => t.id === session.tenantId) : null;

  const AuthView = () => {
    const [mode, setMode] = useState<'login' | 'signup'>('login');
    const [creds, setCreds] = useState({ identifier: '', password: '', businessName: '' });

    const handleLogin = (e: React.FormEvent) => {
      e.preventDefault();
      if (creds.identifier === 'admin' && creds.password === '4321') {
        setSession({ type: 'super_admin' });
        return;
      }
      const tenant = tenants.find(t => t.email === creds.identifier && t.passwordHash === creds.password);
      if (tenant) {
        if (tenant.status === 'suspended') {
          alert('Account suspended. Contact Exisabi Support.');
          return;
        }
        setSession({ type: 'tenant', tenantId: tenant.id });
      } else {
        alert('Invalid credentials');
      }
    };

    const handleSignup = (e: React.FormEvent) => {
      e.preventDefault();
      if (!creds.businessName || !creds.identifier || !creds.password) return;
      if (tenants.find(t => t.email === creds.identifier)) {
        alert('Email already registered');
        return;
      }
      const newTenant: Tenant = {
        id: generateId(),
        name: creds.businessName,
        email: creds.identifier,
        passwordHash: creds.password,
        status: 'active',
        subscriptionType: 'basic',
        createdAt: new Date().toISOString(),
        settings: { ...DEFAULT_AGENCY_SETTINGS, companyName: creds.businessName }
      };
      setTenants([...tenants, newTenant]);
      setSession({ type: 'tenant', tenantId: newTenant.id });
    };

    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-slate-50">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-2">Exisabi</h1>
            <p className="text-slate-500 font-medium">Enterprise Agency Management</p>
          </div>

          <Card className="p-8 shadow-xl border-0 ring-1 ring-slate-100">
            <div className="flex gap-4 mb-8 border-b border-slate-100 pb-1">
              <button onClick={() => setMode('login')} className={`flex-1 pb-3 text-sm font-semibold transition-colors ${mode === 'login' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'}`}>Sign In</button>
              <button onClick={() => setMode('signup')} className={`flex-1 pb-3 text-sm font-semibold transition-colors ${mode === 'signup' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-400'}`}>Sign Up</button>
            </div>

            <form onSubmit={mode === 'login' ? handleLogin : handleSignup} className="space-y-5">
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Business Name</label>
                  <Input placeholder="e.g. Acme Print Studio" value={creds.businessName} onChange={e => setCreds({ ...creds, businessName: e.target.value })} />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">{mode === 'login' ? 'Email or Username' : 'Email Address'}</label>
                <Input placeholder={mode === 'login' ? "admin" : "you@example.com"} value={creds.identifier} onChange={e => setCreds({ ...creds, identifier: e.target.value })} />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase">Password</label>
                <Input type="password" placeholder="••••••••" value={creds.password} onChange={e => setCreds({ ...creds, password: e.target.value })} />
              </div>

              <Button className="w-full py-3 text-base shadow-lg shadow-blue-500/20 bg-blue-600 hover:bg-blue-700" type="submit">
                {mode === 'login' ? 'Access Dashboard' : 'Create Account'}
              </Button>
            </form>


          </Card>

          <p className="text-center text-xs text-slate-400 mt-8">&copy; 2025 Exisabi Systems. All rights reserved.</p>
        </div>
      </div>
    );
  };

  const SuperAdminPanel = () => {
    const [view, setView] = useState<'overview' | 'businesses' | 'settings'>('overview');
    const [searchTerm, setSearchTerm] = useState('');
    const [editingTenant, setEditingTenant] = useState<Tenant | null>(null);

    // --- Stats Helpers ---
    const totalTenants = tenants.length;
    const activeTenants = tenants.filter(t => t.status === 'active').length;
    const totalRevenue = tenants.reduce((acc, t) => acc + (t.subscriptionType === 'enterprise' ? 99 : t.subscriptionType === 'pro' ? 49 : 0), 0);
    const totalSystemDocs = documents.length;
    const filteredTenants = tenants.filter(t => t.name.toLowerCase().includes(searchTerm.toLowerCase()));

    const updateTenant = (id: string, updates: Partial<Tenant>) => {
      setTenants(tenants.map(t => t.id === id ? { ...t, ...updates } : t));
    };

    const deleteTenant = (id: string) => {
      if (confirm('Are you sure? This will delete all tenant data.')) {
        setTenants(tenants.filter(t => t.id !== id));
        setDocuments(documents.filter(d => d.tenantId !== id));
        setProducts(products.filter(p => p.tenantId !== id));
      }
    };

    const Overview = () => {
      // --- Aggregation Logic reused from previous step ---
      const paidDocs = documents.filter(d => d.status === 'paid');
      const revenueByTenant = paidDocs.reduce((acc, doc) => { acc[doc.tenantId] = (acc[doc.tenantId] || 0) + doc.total; return acc; }, {} as Record<string, number>);
      const topAgencies = Object.entries(revenueByTenant).map(([id, total]) => ({ id, name: tenants.find(t => t.id === id)?.name || 'Unknown', total })).sort((a, b) => b.total - a.total).slice(0, 5);
      const productSales = paidDocs.flatMap(d => d.items).reduce((acc, item) => { acc[item.productName] = (acc[item.productName] || 0) + item.subtotal; return acc; }, {} as Record<string, number>);
      const topProducts = Object.entries(productSales).map(([name, total]) => ({ name, total })).sort((a, b) => b.total - a.total).slice(0, 5);
      const aov = paidDocs.length > 0 ? (paidDocs.reduce((a, b) => a + b.total, 0) / paidDocs.length) : 0;
      // Trend Data
      const trendData = Array.from({ length: 6 }).map((_, i) => {
        const d = new Date(); d.setMonth(new Date().getMonth() - (5 - i));
        const monthlyTotal = paidDocs.filter(doc => { const docDate = new Date(doc.date); return docDate.getMonth() === d.getMonth() && docDate.getFullYear() === d.getFullYear(); }).reduce((a, b) => a + b.total, 0);
        return { label: d.toLocaleString('default', { month: 'short' }), val: monthlyTotal };
      });
      const maxTrend = Math.max(...trendData.map(d => d.val), 100);

      return (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-800">Platform Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="p-6 border-l-4 border-l-blue-500">
              <h3 className="text-slate-500 text-sm font-medium uppercase">Total Businesses</h3>
              <p className="text-3xl font-bold text-slate-900 mt-2">{totalTenants}</p>
            </Card>
            <Card className="p-6 border-l-4 border-l-emerald-500">
              <h3 className="text-slate-500 text-sm font-medium uppercase">Monthly Recurring</h3>
              <p className="text-3xl font-bold text-slate-900 mt-2">${totalRevenue}</p>
            </Card>
            <Card className="p-6 border-l-4 border-l-amber-500 flex flex-col justify-between">
              <h3 className="text-slate-500 text-sm font-medium uppercase">Total Revenue (All Time)</h3>
              <p className="text-3xl font-bold text-slate-900 mt-1">{formatCurrency(paidDocs.reduce((a, b) => a + b.total, 0), 'USD')}</p>
            </Card>
            <Card className="p-6 border-l-4 border-l-purple-500">
              <h3 className="text-slate-500 text-sm font-medium uppercase">Active Users</h3>
              <p className="text-3xl font-bold text-slate-900 mt-2">{activeTenants}</p>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 col-span-2">
              <h3 className="text-slate-400 text-xs font-bold uppercase mb-6">Revenue Growth</h3>
              <div className="flex items-end gap-4 h-48">
                {trendData.map((d, i) => (
                  <div key={i} className="flex-1 flex flex-col justify-end items-center group">
                    <div className="text-xs font-bold text-slate-600 mb-2">{formatCurrency(d.val, 'USD')}</div>
                    <div className="w-full bg-blue-500 rounded-t-sm relative overflow-hidden" style={{ height: `${(d.val / maxTrend) * 100}%`, minHeight: '4px' }}></div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase mt-2">{d.label}</div>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-6">
              <h3 className="text-slate-400 text-xs font-bold uppercase mb-4">Top Agencies</h3>
              <div className="space-y-4">
                {topAgencies.map((a, i) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-slate-400 text-xs">#{i + 1}</span>
                      <span className="font-bold text-slate-700">{a.name}</span>
                    </div>
                    <span className="font-bold text-emerald-600">{formatCurrency(a.total, 'USD')}</span>
                  </div>
                ))}
                {topAgencies.length === 0 && <p className="text-slate-400 italic text-sm">No data available</p>}
              </div>
            </Card>
          </div>
        </div>
      );
    };

    const BusinessManager = () => (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-800">Business Management</h2>
          <div className="w-64 bg-white rounded-lg shadow-sm">
            <Input placeholder="Search name or ID..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          </div>
        </div>

        <Card className="overflow-hidden border-0 shadow-md">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#f8fafc] border-b border-slate-200 text-slate-500 font-semibold uppercase text-xs tracking-wider">
              <tr>
                <th className="p-4 pl-6">Business</th>
                <th className="p-4">Subscription</th>
                <th className="p-4">Status</th>
                <th className="p-4">Revenue Gen.</th>
                <th className="p-4 text-right pr-6">Management</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredTenants.map(t => {
                const rev = documents.filter(d => d.tenantId === t.id && d.status === 'paid').reduce((a, b) => a + b.total, 0);
                return (
                  <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 pl-6">
                      <div className="font-bold text-slate-900 text-base mb-0.5">{t.name}</div>
                      <div className="text-xs text-slate-400 flex items-center gap-2">
                        <span>{t.email}</span>
                        <span className="bg-slate-100 px-1 rounded border border-slate-200 font-mono">ID: {t.id}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide
                                ${t.subscriptionType === 'enterprise' ? 'bg-purple-100 text-purple-700 border border-purple-200' :
                          t.subscriptionType === 'pro' ? 'bg-blue-100 text-blue-700 border border-blue-200' :
                            'bg-slate-100 text-slate-600 border border-slate-200'}`}>
                        {t.subscriptionType}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${t.status === 'active' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                        <span className={`text-xs font-bold uppercase ${t.status === 'active' ? 'text-emerald-700' : 'text-red-700'}`}>{t.status}</span>
                      </div>
                    </td>
                    <td className="p-4 font-mono font-medium text-slate-600">
                      {formatCurrency(rev, 'USD')}
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <Button onClick={() => setEditingTenant(t)} className="text-xs bg-slate-900 text-white shadow-md hover:bg-slate-800">Manage</Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>

        {/* Edit Tenant Modal */}
        {editingTenant && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="w-full max-w-lg p-0 overflow-hidden shadow-2xl">
              <div className="bg-slate-900 p-6 flex justify-between items-start">
                <div>
                  <h3 className="text-white font-bold text-lg">Manage Business</h3>
                  <p className="text-slate-400 text-sm mt-1">{editingTenant.name}</p>
                </div>
                <button onClick={() => setEditingTenant(null)} className="text-slate-400 hover:text-white"><Icons.X /></button>
              </div>
              <div className="p-6 space-y-6">
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider border-b border-slate-100 pb-2">Profile & Access</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="text-[10px] uppercase font-bold text-slate-500">Company Name</label><Input value={editingTenant.name} onChange={e => setEditingTenant({ ...editingTenant, name: e.target.value })} /></div>
                    <div><label className="text-[10px] uppercase font-bold text-slate-500">Email Login</label><Input value={editingTenant.email} onChange={e => setEditingTenant({ ...editingTenant, email: e.target.value })} /></div>
                  </div>
                  <Button variant="secondary" className="w-full border-dashed" onClick={() => {
                    const newPass = prompt("Set new password for " + editingTenant.name);
                    if (newPass) { updateTenant(editingTenant.id, { passwordHash: newPass }); alert("Password updated."); }
                  }}>Reset Password</Button>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider border-b border-slate-100 pb-2">Subscription & Status</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-500">Plan</label>
                      <select
                        className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white"
                        value={editingTenant.subscriptionType}
                        onChange={e => setEditingTenant({ ...editingTenant, subscriptionType: e.target.value as any })}
                      >
                        <option value="basic">Basic</option>
                        <option value="pro">Pro ($49/mo)</option>
                        <option value="enterprise">Enterprise ($99/mo)</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-500">Account Status</label>
                      <select
                        className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white"
                        value={editingTenant.status}
                        onChange={e => setEditingTenant({ ...editingTenant, status: e.target.value as any })}
                      >
                        <option value="active">Active</option>
                        <option value="suspended">Suspended</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg flex justify-between items-center border border-slate-100">
                  <div className="text-xs text-red-600 font-bold">Danger Zone</div>
                  <Button variant="danger" className="text-xs" onClick={() => { deleteTenant(editingTenant.id); setEditingTenant(null); }}>Delete Business</Button>
                </div>
              </div>
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setEditingTenant(null)}>Cancel</Button>
                <Button onClick={() => { updateTenant(editingTenant.id, editingTenant); setEditingTenant(null); }}>Save Changes</Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    );

    const SettingsView = () => (
      <div className="max-w-2xl mx-auto space-y-6">
        <h2 className="text-2xl font-bold text-slate-800">Platform Settings</h2>
        <Card className="p-6">
          <h3 className="font-bold text-sm text-slate-800 mb-4">Global Configuration</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
              <div>
                <div className="font-bold text-sm text-slate-700">Maintenance Mode</div>
                <div className="text-xs text-slate-500">Prevent all users from logging in (Excludes Admins)</div>
              </div>
              <div className="relative inline-block w-12 h-6 rounded-full bg-slate-200 cursor-pointer shadow-inner"><span className="block w-6 h-6 rounded-full bg-white shadow absolute left-0 transition-all"></span></div>
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
              <div>
                <div className="font-bold text-sm text-slate-700">Allow New Registrations</div>
                <div className="text-xs text-slate-500">Public signup page availability</div>
              </div>
              <div className="relative inline-block w-12 h-6 rounded-full bg-blue-500 cursor-pointer shadow-inner"><span className="block w-6 h-6 rounded-full bg-white shadow absolute right-0 transition-all"></span></div>
            </div>
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="font-bold text-sm text-slate-800 mb-4">System Announcements</h3>
          <textarea className="w-full border border-slate-200 rounded-lg p-3 text-sm h-24" placeholder="Broadcast a message to all user dashboards..." />
          <Button className="mt-4 w-full">Broadcast Message</Button>
        </Card>
      </div>
    );

    return (
      <div className="min-h-screen bg-slate-50 flex">
        {/* Sidebar */}
        <aside className="w-64 bg-[#0f172a] text-white flex flex-col fixed h-screen z-20 shadow-xl">
          <div className="p-6 flex items-center gap-3 border-b border-white/10">
            <div className="bg-blue-600 p-2 rounded-lg font-bold shadow-lg shadow-blue-500/50">EX</div>
            <div>
              <h1 className="font-bold text-lg leading-none tracking-tight">CORTEX</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-0.5">Super Admin</p>
            </div>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            {[
              { id: 'overview', label: 'Platform Overview', icon: Icons.Grid },
              { id: 'businesses', label: 'Businesses', icon: Icons.Users },
              { id: 'settings', label: 'Settings', icon: Icons.Settings }
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setView(item.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all
                             ${view === item.id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
              >
                <item.icon />
                {item.label}
              </button>
            ))}
          </nav>
          <div className="p-4 border-t border-white/10">
            <button onClick={() => setSession(null)} className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-white transition-colors w-full px-2">
              <Icons.LogOut /> Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 ml-64 p-8 overflow-y-auto">
          {view === 'overview' && <Overview />}
          {view === 'businesses' && <BusinessManager />}
          {view === 'settings' && <SettingsView />}
        </main>
      </div>
    );
  };

  const TenantApp = () => {
    if (!currentTenant) return null;
    const [view, setView] = useState<'dashboard' | 'pos' | 'products' | 'invoices' | 'settings'>('dashboard');
    const [previewDoc, setPreviewDoc] = useState<Document | null>(null);
    const myProducts = products.filter(p => p.tenantId === currentTenant.id);
    const myDocs = documents.filter(d => d.tenantId === currentTenant.id);

    const Sidebar = () => (
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen fixed left-0 top-0 z-20">
        <div className="p-6 border-b border-slate-100">
          <h2 className="font-extrabold text-xl text-slate-900 tracking-tight truncate">{currentTenant.name}</h2>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Business Admin</p>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: Icons.Grid },
            { id: 'pos', label: 'New Sale / Quote', icon: Icons.Plus },
            { id: 'invoices', label: 'Documents', icon: Icons.FileText },
            { id: 'products', label: 'Products', icon: Icons.Package },
            { id: 'settings', label: 'Agency Settings', icon: Icons.Settings },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setView(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-all ${view === item.id
                ? 'bg-blue-50 text-blue-700 ring-1 ring-blue-100'
                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
            >
              <item.icon />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-100">
          <Button variant="ghost" className="w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700" onClick={() => setSession(null)}>
            <Icons.LogOut /> Logout
          </Button>
        </div>
      </aside>
    );

    const SettingsPage = () => {
      const [formData, setFormData] = useState<AgencySettings>(currentTenant.settings);

      const saveSettings = () => {
        const updatedTenant = { ...currentTenant, settings: formData };
        setTenants(tenants.map(t => t.id === currentTenant.id ? updatedTenant : t));
        alert('Settings saved successfully!');
      };

      const onLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
          if (file.size > 500000) return alert('File too large (max 500kb)');
          const reader = new FileReader();
          reader.onloadend = () => {
            setFormData({ ...formData, logoUrl: reader.result as string });
          };
          reader.readAsDataURL(file);
        }
      };

      const updatePaymentMethod = (index: number, field: keyof PaymentMethod, val: string) => {
        const pms = [...formData.paymentMethods];
        pms[index] = { ...pms[index], [field]: val };
        setFormData({ ...formData, paymentMethods: pms });
      };

      return (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Agency Settings</h2>
              <p className="text-slate-500 text-sm">Configure how your agency appears on invoices.</p>
            </div>
            <Button onClick={saveSettings}>Save Changes</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 space-y-4">
              <h3 className="font-bold text-sm uppercase text-slate-400 mb-4">Company Info</h3>
              <div className="bg-slate-50 border border-slate-100 rounded-lg p-4 flex items-center gap-4">
                <div className="w-16 h-16 bg-white border border-slate-200 rounded-lg flex items-center justify-center overflow-hidden">
                  {formData.logoUrl ? <img src={formData.logoUrl} className="w-full h-full object-contain" /> : <Icons.Package />}
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Company Logo</label>
                  <input type="file" accept="image/*" onChange={onLogoUpload} className="text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                  <p className="text-[10px] text-slate-400 mt-1">Max 500KB. PNG or JPG recommended.</p>
                </div>
              </div>
              <div><label className="text-xs font-bold text-slate-700">Agency Name</label><Input value={formData.companyName} onChange={e => setFormData({ ...formData, companyName: e.target.value })} /></div>
              <div><label className="text-xs font-bold text-slate-700">Address (Multi-line for invoice)</label><textarea className="w-full border border-slate-200 rounded-lg p-3 text-sm" rows={3} value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-xs font-bold text-slate-700">Phone</label><Input value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} /></div>
                <div><label className="text-xs font-bold text-slate-700">Email</label><Input value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} /></div>
              </div>
            </Card>

            <Card className="p-6 space-y-4">
              <h3 className="font-bold text-sm uppercase text-slate-400 mb-4">Financials & Prefixes</h3>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-xs font-bold text-slate-700">Currency (Symbol)</label><Input value={formData.currency} onChange={e => setFormData({ ...formData, currency: e.target.value })} /></div>
                <div><label className="text-xs font-bold text-slate-700">Tax Rate (%)</label><Input type="number" value={formData.taxRate} onChange={e => setFormData({ ...formData, taxRate: parseFloat(e.target.value) })} /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-xs font-bold text-slate-700">Inv Prefix</label><Input value={formData.invoicePrefix} onChange={e => setFormData({ ...formData, invoicePrefix: e.target.value })} /></div>
                <div><label className="text-xs font-bold text-slate-700">Qt Prefix</label><Input value={formData.quotePrefix} onChange={e => setFormData({ ...formData, quotePrefix: e.target.value })} /></div>
              </div>
              <div><label className="text-xs font-bold text-slate-700">Invoice Footer Message</label><Input value={formData.footerText} onChange={e => setFormData({ ...formData, footerText: e.target.value })} /></div>
            </Card>

            <Card className="p-6 space-y-4 md:col-span-2">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-sm uppercase text-slate-400">Payment Methods (Printed on Invoice)</h3>
                <Button variant="secondary" className="text-xs" onClick={() => setFormData({ ...formData, paymentMethods: [...formData.paymentMethods, { id: generateId(), name: 'New Method', details: '' }] })}>+ Add Method</Button>
              </div>
              <div className="space-y-3">
                {formData.paymentMethods.map((pm, idx) => (
                  <div key={pm.id} className="flex gap-4 items-center bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <div className="w-1/3">
                      <Input value={pm.name} placeholder="Method Name (e.g. Bank)" onChange={e => updatePaymentMethod(idx, 'name', e.target.value)} />
                    </div>
                    <div className="flex-1">
                      <Input value={pm.details} placeholder="Details (e.g. Acc Number)" onChange={e => updatePaymentMethod(idx, 'details', e.target.value)} />
                    </div>
                    <Button variant="danger" className="px-3" onClick={() => setFormData({ ...formData, paymentMethods: formData.paymentMethods.filter((_, i) => i !== idx) })}><Icons.Trash /></Button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      );
    };

    const POS = () => {
      const [type, setType] = useState<'quote' | 'invoice'>('invoice');
      const [paymentStatus, setPaymentStatus] = useState<'paid' | 'pending'>('paid');
      const [client, setClient] = useState({ name: '', phone: '', address: '' });
      const [items, setItems] = useState<LineItem[]>([]);
      const [selProdId, setSelProdId] = useState('');
      const [selStdId, setSelStdId] = useState('');
      const [dims, setDims] = useState({ w: 0, h: 0 });
      const [qty, setQty] = useState(1);
      const product = myProducts.find(p => p.id === selProdId);
      const standard = product?.standards.find(s => s.id === selStdId);
      const price = useMemo(() => {
        if (!product || !standard) return 0;
        let unit = 0;
        if (product.type === 'dimensional') {
          const area = (dims.w / 100) * (dims.h / 100);
          const waste = area * (standard.wastePercent / 100);
          unit = ((area + waste) * standard.pricePerM2);
        } else {
          unit = standard.pricePerM2;
        }
        return (unit * qty) + standard.setupFee;
      }, [product, standard, dims, qty]);
      const addItem = () => {
        if (!product || !standard) return;
        setItems([...items, {
          id: generateId(),
          productId: product.id,
          productName: product.title,
          standardName: standard.name,
          width: dims.w,
          height: dims.h,
          quantity: qty,
          unitPrice: price / qty,
          subtotal: price,
          details: product.type === 'dimensional' ? `${dims.w}x${dims.h}cm • ${standard.name}` : `${standard.name}`
        }]);
        setDims({ w: 0, h: 0 });
        setQty(1);
      };
      const save = () => {
        if (!client.name || items.length === 0) return alert('Fill details');
        const sub = items.reduce((a, b) => a + b.subtotal, 0);
        const tax = sub * (currentTenant.settings.taxRate / 100);
        const newDoc: Document = {
          id: generateId(),
          tenantId: currentTenant.id,
          number: (type === 'quote' ? currentTenant.settings.quotePrefix : currentTenant.settings.invoicePrefix) + Math.floor(Date.now() / 1000),
          type,
          clientName: client.name,
          clientPhone: client.phone,
          clientAddress: client.address,
          items,
          subtotal: sub,
          taxAmount: tax,
          taxRate: currentTenant.settings.taxRate,
          total: sub + tax,
          status: type === 'quote' ? 'draft' : paymentStatus,
          date: new Date().toISOString()
        };
        setDocuments([...documents, newDoc]);
        setView('invoices');
      };

      return (
        <div className="grid grid-cols-12 gap-6 h-[calc(100vh-4rem)]">
          <div className="col-span-8 flex flex-col gap-6 overflow-y-auto pr-2 pb-20">
            <Card className="p-6">
              <div className="flex gap-4 mb-4">
                <button onClick={() => setType('invoice')} className={`flex-1 py-3 font-bold rounded-lg border ${type === 'invoice' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200'}`}>New Invoice</button>
                <button onClick={() => setType('quote')} className={`flex-1 py-3 font-bold rounded-lg border ${type === 'quote' ? 'bg-amber-500 text-white border-amber-500' : 'bg-white text-slate-600 border-slate-200'}`}>New Quote</button>
              </div>
              {type === 'invoice' && (
                <div className="mb-4 bg-blue-50 p-3 rounded-lg border border-blue-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-blue-900">Payment Status</span>
                  <div className="flex bg-white rounded-lg p-1 border border-slate-200">
                    <button onClick={() => setPaymentStatus('paid')} className={`px-3 py-1 text-xs font-bold rounded ${paymentStatus === 'paid' ? 'bg-emerald-500 text-white' : 'text-slate-500 hover:bg-slate-50'}`}>PAID</button>
                    <button onClick={() => setPaymentStatus('pending')} className={`px-3 py-1 text-xs font-bold rounded ${paymentStatus === 'pending' ? 'bg-amber-500 text-white' : 'text-slate-500 hover:bg-slate-50'}`}>PENDING</button>
                  </div>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <Input placeholder="Client Name" value={client.name} onChange={e => setClient({ ...client, name: e.target.value })} />
                <Input placeholder="Client Phone" value={client.phone} onChange={e => setClient({ ...client, phone: e.target.value })} />
                <div className="col-span-2">
                  <Input placeholder="Client Address (Optional)" value={client.address} onChange={e => setClient({ ...client, address: e.target.value })} />
                </div>
              </div>
            </Card>

            <Card className="p-6 flex-1">
              <h3 className="font-bold text-slate-800 mb-4">Add Items</h3>
              <div className="grid grid-cols-12 gap-3 items-end">
                <div className="col-span-4">
                  <label className="text-[10px] font-bold uppercase text-slate-400">Product</label>
                  <select className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white" value={selProdId} onChange={e => { setSelProdId(e.target.value); setSelStdId('') }}>
                    <option value="">Select...</option>
                    {myProducts.map(p => <option key={p.id} value={p.id}>{p.code} - {p.title}</option>)}
                  </select>
                </div>
                <div className="col-span-4">
                  <label className="text-[10px] font-bold uppercase text-slate-400">Standard</label>
                  <select className="w-full border border-slate-200 rounded-lg p-2.5 text-sm bg-white" value={selStdId} onChange={e => setSelStdId(e.target.value)} disabled={!selProdId}>
                    <option value="">Select...</option>
                    {product?.standards.map(s => <option key={s.id} value={s.id}>{s.name} ({formatCurrency(s.pricePerM2, currentTenant.settings.currency)})</option>)}
                  </select>
                </div>
                {product?.type === 'dimensional' ? (
                  <>
                    <div className="col-span-2"><label className="text-[10px] font-bold uppercase text-slate-400">W (cm)</label><Input type="number" value={dims.w || ''} onChange={e => setDims({ ...dims, w: parseFloat(e.target.value) })} /></div>
                    <div className="col-span-2"><label className="text-[10px] font-bold uppercase text-slate-400">H (cm)</label><Input type="number" value={dims.h || ''} onChange={e => setDims({ ...dims, h: parseFloat(e.target.value) })} /></div>
                  </>
                ) : (
                  <div className="col-span-4"></div>
                )}
                <div className="col-span-2"><label className="text-[10px] font-bold uppercase text-slate-400">Qty</label><Input type="number" value={qty} onChange={e => setQty(parseInt(e.target.value))} /></div>
                <div className="col-span-2">
                  <Button className="w-full h-[42px]" onClick={addItem} disabled={!standard}>Add</Button>
                </div>
              </div>
            </Card>
          </div>
          <div className="col-span-4 bg-white border-l border-slate-200 h-full flex flex-col p-6 shadow-xl relative z-10">
            <h3 className="font-bold text-lg mb-4">Current {type === 'invoice' ? 'Sale' : 'Quote'}</h3>
            <div className="flex-1 overflow-y-auto space-y-3">
              {items.map((it, idx) => (
                <div key={idx} className="flex justify-between items-start text-sm border-b border-slate-50 pb-2 group">
                  <div>
                    <div className="font-medium text-slate-900">{it.productName}</div>
                    <div className="text-xs text-slate-500">{it.details} x {it.quantity}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">{formatCurrency(it.subtotal, currentTenant.settings.currency)}</div>
                    <button onClick={() => setItems(items.filter((_, i) => i !== idx))} className="text-red-500 text-xs hover:underline opacity-0 group-hover:opacity-100">Remove</button>
                  </div>
                </div>
              ))}
              {items.length === 0 && <div className="text-center text-slate-400 text-sm mt-10">No items added</div>}
            </div>
            <div className="border-t border-slate-200 pt-4 mt-4 space-y-2">
              <div className="flex justify-between text-sm"><span>Subtotal</span><span>{formatCurrency(items.reduce((a, b) => a + b.subtotal, 0), currentTenant.settings.currency)}</span></div>
              <div className="flex justify-between text-sm"><span>Tax</span><span>{formatCurrency(items.reduce((a, b) => a + b.subtotal, 0) * (currentTenant.settings.taxRate / 100), currentTenant.settings.currency)}</span></div>
              <div className="flex justify-between text-xl font-extrabold text-slate-900 mt-2"><span>Total</span><span>{formatCurrency(items.reduce((a, b) => a + b.subtotal, 0) * (1 + currentTenant.settings.taxRate / 100), currentTenant.settings.currency)}</span></div>
              <Button className="w-full mt-4 py-3" onClick={save}>Finalize & Save</Button>
            </div>
          </div>
        </div>
      );
    };

    const ProductsList = () => {
      const [isAdding, setIsAdding] = useState(false);
      const [newProd, setNewProd] = useState<Partial<Product>>({ type: 'dimensional', standards: [], tenantId: currentTenant.id });

      const saveProduct = () => {
        if (!newProd.title || !newProd.code) return;
        setProducts([...products, { ...newProd, id: generateId(), standards: newProd.standards || [] } as Product]);
        setIsAdding(false);
        setNewProd({ type: 'dimensional', standards: [], tenantId: currentTenant.id });
      };

      if (isAdding) {
        return (
          <div className="max-w-3xl mx-auto">
            <Card className="p-8">
              <div className="flex justify-between mb-6"><h2 className="text-2xl font-bold">Add Product</h2><Button variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button></div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-xs font-bold text-slate-500">Code</label><Input value={newProd.code} onChange={e => setNewProd({ ...newProd, code: e.target.value })} /></div>
                  <div><label className="text-xs font-bold text-slate-500">Name</label><Input value={newProd.title} onChange={e => setNewProd({ ...newProd, title: e.target.value })} /></div>
                </div>
                <div><label className="text-xs font-bold text-slate-500">Description</label><Input value={newProd.description} onChange={e => setNewProd({ ...newProd, description: e.target.value })} /></div>
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="text-xs font-bold text-slate-500">Type</label><select className="w-full border border-slate-200 rounded-lg p-2.5" value={newProd.type} onChange={e => setNewProd({ ...newProd, type: e.target.value as any })}><option value="dimensional">Dimensional (WxH)</option><option value="fixed">Fixed Price</option></select></div>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 mt-4">
                  <div className="flex justify-between items-center mb-2"><h3 className="font-bold text-sm">Standards / Pricing</h3><Button variant="secondary" className="text-xs" onClick={() => setNewProd({ ...newProd, standards: [...(newProd.standards || []), { id: generateId(), name: 'Standard', pricePerM2: 0, setupFee: 0, wastePercent: 0 }] })}>+ Add Standard</Button></div>
                  {newProd.standards?.map((s, i) => (
                    <div key={s.id} className="grid grid-cols-12 gap-2 mb-2 items-end">
                      <div className="col-span-4"><label className="text-[10px]">Name</label><Input value={s.name} onChange={e => { const ns = [...newProd.standards!]; ns[i].name = e.target.value; setNewProd({ ...newProd, standards: ns }) }} /></div>
                      <div className="col-span-3"><label className="text-[10px]">Price</label><Input type="number" value={s.pricePerM2} onChange={e => { const ns = [...newProd.standards!]; ns[i].pricePerM2 = parseFloat(e.target.value); setNewProd({ ...newProd, standards: ns }) }} /></div>
                      <div className="col-span-2"><label className="text-[10px]">Setup</label><Input type="number" value={s.setupFee} onChange={e => { const ns = [...newProd.standards!]; ns[i].setupFee = parseFloat(e.target.value); setNewProd({ ...newProd, standards: ns }) }} /></div>
                      <div className="col-span-2"><label className="text-[10px]">Waste%</label><Input type="number" value={s.wastePercent} onChange={e => { const ns = [...newProd.standards!]; ns[i].wastePercent = parseFloat(e.target.value); setNewProd({ ...newProd, standards: ns }) }} /></div>
                      <div className="col-span-1"><Button variant="danger" className="px-2" onClick={() => setNewProd({ ...newProd, standards: newProd.standards?.filter((_, idx) => idx !== i) })}>X</Button></div>
                    </div>
                  ))}
                </div>
                <Button className="w-full mt-4" onClick={saveProduct}>Create Product</Button>
              </div>
            </Card>
          </div>
        );
      }

      return (
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-800">My Products</h2>
            <Button onClick={() => setIsAdding(true)}><Icons.Plus /> New Product</Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myProducts.map(p => (
              <Card key={p.id} className="p-5 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-bold uppercase tracking-wide">{p.code}</span>
                  <span className="text-xs text-slate-400 font-medium uppercase">{p.type}</span>
                </div>
                <h3 className="font-bold text-lg text-slate-800">{p.title}</h3>
                <p className="text-sm text-slate-500 mb-4 h-10 line-clamp-2">{p.description}</p>
                <div className="border-t border-slate-100 pt-3 mt-2">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-1">{p.standards.length} Pricing Standards</p>
                  <div className="space-y-1">
                    {p.standards.slice(0, 3).map(s => (
                      <div key={s.id} className="flex justify-between text-xs">
                        <span>{s.name}</span>
                        <span className="font-medium font-mono">{formatCurrency(s.pricePerM2, currentTenant.settings.currency)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      );
    };

    const InvoicesList = () => (
      <div>
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Documents History</h2>
        <Card className="overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="p-4">Number</th>
                <th className="p-4">Client</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-right">Total</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myDocs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(d => (
                <tr key={d.id} className="hover:bg-slate-50">
                  <td className="p-4 font-bold text-slate-800">{d.number}</td>
                  <td className="p-4">{d.clientName}</td>
                  <td className="p-4 text-slate-500">{formatDate(d.date)}</td>
                  <td className="p-4 text-right font-bold">{formatCurrency(d.total, currentTenant.settings.currency)}</td>
                  <td className="p-4 text-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${d.status === 'paid' ? 'bg-emerald-100 text-emerald-700' :
                      d.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>{d.status}</span>
                  </td>
                  <td className="p-4 text-center">
                    <Button variant="secondary" className="px-3 py-1 text-xs" onClick={() => setPreviewDoc(d)}>
                      View / Print
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    );

    const Dashboard = () => {
      const revenue = myDocs.filter(d => d.status === 'paid').reduce((a, b) => a + b.total, 0);
      const openInv = myDocs.filter(d => d.type === 'invoice' && d.status === 'pending').length;

      return (
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-slate-900">Dashboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 bg-gradient-to-br from-blue-600 to-blue-800 text-white border-0 shadow-lg shadow-blue-500/20">
              <p className="text-blue-100 text-sm font-medium uppercase mb-1">Total Revenue</p>
              <p className="text-4xl font-extrabold">{formatCurrency(revenue, currentTenant.settings.currency)}</p>
            </Card>
            <Card className="p-6 border-l-4 border-l-amber-500">
              <p className="text-slate-500 text-sm font-medium uppercase mb-1">Pending Invoices</p>
              <p className="text-3xl font-extrabold text-slate-800">{openInv}</p>
            </Card>
            <Card className="p-6 border-l-4 border-l-purple-500">
              <p className="text-slate-500 text-sm font-medium uppercase mb-1">Total Documents</p>
              <p className="text-3xl font-extrabold text-slate-800">{myDocs.length}</p>
            </Card>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="font-bold text-slate-800 mb-4">Quick Actions</h3>
              <div className="flex gap-4">
                <Button className="flex-1 py-4 flex-col gap-2 h-auto hover:-translate-y-1" onClick={() => setView('pos')}>
                  <Icons.Plus className="w-6 h-6" />
                  <span>New Invoice</span>
                </Button>
                <Button variant="secondary" className="flex-1 py-4 flex-col gap-2 h-auto hover:-translate-y-1" onClick={() => setView('products')}>
                  <Icons.Package className="w-6 h-6" />
                  <span>Add Product</span>
                </Button>
              </div>
            </Card>
          </div>
        </div>
      );
    };

    return (
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar />
        <main className="flex-1 ml-64 p-8 overflow-y-auto">
          {view === 'dashboard' && <Dashboard />}
          {view === 'pos' && <POS />}
          {view === 'products' && <ProductsList />}
          {view === 'invoices' && <InvoicesList />}
          {view === 'settings' && <SettingsPage />}
        </main>

        {previewDoc && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl max-h-[90vh] overflow-y-auto flex flex-col w-auto max-w-5xl">
              <div className="flex justify-between items-center p-4 border-b border-slate-100 sticky top-0 bg-white z-10">
                <h3 className="font-bold">Document Preview</h3>
                <div className="flex gap-2">
                  <Button variant="secondary" onClick={() => setPreviewDoc(null)}>Close</Button>
                  <Button onClick={() => window.print()}><Icons.Printer /> Print A5</Button>
                </div>
              </div>
              <div className="p-8 bg-slate-100 flex justify-center">
                <div className="shadow-xl">
                  <PrintPortal doc={previewDoc} settings={currentTenant.settings} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  if (!session) return <AuthView />;
  if (session.type === 'super_admin') return <SuperAdminPanel />;
  return <TenantApp />;
}

const root = createRoot(document.getElementById('root')!);
root.render(<App />);