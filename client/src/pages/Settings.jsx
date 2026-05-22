import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2, Receipt, Users, Bell, CreditCard,
  Clock, MapPin, Phone, Mail, Globe, FileText,
  Save, Plus, Trash2, Edit3, Check, X,
  IndianRupee, Percent, Hash, Package,
  ShieldCheck, UserPlus, AlertCircle, ChevronDown
} from 'lucide-react';
import toast from 'react-hot-toast';

// ─── helpers ──────────────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.38, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] },
  }),
};

function Card({ children, style = {} }) {
  return (
    <div style={{
      borderRadius: 18, overflow: 'hidden',
      background: 'rgba(255,255,255,0.025)',
      border: '1px solid rgba(255,255,255,0.07)',
      ...style,
    }}>
      <div style={{
        height: 3,
        background: 'linear-gradient(90deg,transparent,rgba(245,158,11,0.8) 40%,rgba(251,191,36,0.5) 70%,transparent)',
      }} />
      <div style={{ padding: '20px 22px' }}>{children}</div>
    </div>
  );
}

function SectionTitle({ icon: Icon, title, desc }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
        <Icon size={14} style={{ color: '#f59e0b' }} />
        <span style={{ fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.8)', letterSpacing: '0.04em' }}>
          {title}
        </span>
      </div>
      {desc && <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.28)', margin: 0 }}>{desc}</p>}
    </div>
  );
}

function Field({ label, children, half = false }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: half ? '1 1 45%' : '1 1 100%' }}>
      <label style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle = (extra = {}) => ({
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.09)',
  borderRadius: 10, padding: '10px 13px',
  fontSize: 13, color: 'rgba(255,255,255,0.82)',
  outline: 'none', fontFamily: 'inherit', width: '100%',
  boxSizing: 'border-box', transition: 'border-color 0.2s',
  ...extra,
});

function Input({ label, icon: Icon, half, ...props }) {
  const [focused, setFocused] = useState(false);
  return (
    <Field label={label} half={half}>
      <div style={{ position: 'relative' }}>
        {Icon && <Icon size={13} style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.22)', pointerEvents: 'none' }} />}
        <input
          {...props}
          onFocus={e => { setFocused(true); props.onFocus?.(e); }}
          onBlur={e  => { setFocused(false); props.onBlur?.(e); }}
          style={{
            ...inputStyle({ paddingLeft: Icon ? 32 : 13 }),
            borderColor: focused ? 'rgba(245,158,11,0.45)' : 'rgba(255,255,255,0.09)',
          }}
        />
      </div>
    </Field>
  );
}

function Select({ label, half, children, ...props }) {
  return (
    <Field label={label} half={half}>
      <div style={{ position: 'relative' }}>
        <select {...props} style={{
          ...inputStyle({ paddingRight: 32, appearance: 'none', cursor: 'pointer' }),
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='rgba(255,255,255,0.3)' stroke-width='1.5' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center',
        }}
          onFocus={e => e.target.style.borderColor = 'rgba(245,158,11,0.45)'}
          onBlur={e  => e.target.style.borderColor = 'rgba(255,255,255,0.09)'}
        >
          {children}
        </select>
      </div>
    </Field>
  );
}

function Toggle({ on, onChange }) {
  return (
    <div onClick={() => onChange(!on)} style={{
      width: 42, height: 24, borderRadius: 12, cursor: 'pointer', flexShrink: 0,
      background: on ? '#f59e0b' : 'rgba(255,255,255,0.08)',
      border: `1px solid ${on ? 'rgba(245,158,11,0.6)' : 'rgba(255,255,255,0.12)'}`,
      position: 'relative', transition: 'all 0.25s',
    }}>
      <motion.div
        animate={{ left: on ? 20 : 3 }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
        style={{ position: 'absolute', top: 3, width: 16, height: 16, borderRadius: '50%', background: on ? '#1a0f00' : 'rgba(255,255,255,0.45)' }}
      />
    </div>
  );
}

function SaveBtn({ onClick }) {
  return (
    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 7,
      padding: '10px 20px', borderRadius: 10, border: 'none', cursor: 'pointer',
      background: 'linear-gradient(135deg,#f59e0b,#d97706)',
      color: '#1a0f00', fontSize: 13, fontWeight: 700, fontFamily: 'inherit',
      boxShadow: '0 4px 16px rgba(245,158,11,0.22)',
    }}>
      <Save size={13} /> Save Changes
    </motion.button>
  );
}

// ─── TABS ─────────────────────────────────────────────────────────────────────
const TABS = [
  { id: 'business',  label: 'Business',      icon: Building2  },
  { id: 'billing',   label: 'Billing & Tax', icon: Receipt    },
  { id: 'team',      label: 'Team',          icon: Users      },
  { id: 'alerts',    label: 'Alerts',        icon: Bell       },
  { id: 'hours',     label: 'Business Hours',icon: Clock      },
];

// ─── DUMMY TEAM ───────────────────────────────────────────────────────────────
const INIT_TEAM = [
  { id: 1, name: 'Rajesh Kumar',  email: 'rajesh@jaisatya.com',  role: 'admin',   status: 'active'  },
  { id: 2, name: 'Priya Sharma',  email: 'priya@jaisatya.com',   role: 'manager', status: 'active'  },
  { id: 3, name: 'Amit Verma',    email: 'amit@jaisatya.com',    role: 'viewer',  status: 'pending' },
];

const ROLE_COLOR = { admin: '#f59e0b', manager: '#3b82f6', viewer: '#a78bfa' };

// ─── DAYS ─────────────────────────────────────────────────────────────────────
const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

// ─── PAGE ─────────────────────────────────────────────────────────────────────
export default function SettingsPage() {
  const [tab, setTab] = useState('business');

  // ── Business
  const [biz, setBiz] = useState({
    name: 'Jai Satya Lighting', tagline: 'Illuminating Your World',
    email: 'contact@jaisatya.com', phone: '+91 98765 43210',
    website: 'www.jaisatya.com', address: '14, Industrial Area Phase-2',
    city: 'Lucknow', state: 'Uttar Pradesh', pin: '226001', country: 'India',
  });

  // ── Billing
  const [billing, setBilling] = useState({
    gst: '09AABCU9603R1ZV', pan: 'AABCU9603R',
    invoicePrefix: 'JSL-', nextInvoice: '1042',
    paymentTerms: '30', currency: 'INR',
    taxRate: '18', shippingTax: '5',
    showGstOnInvoice: true, autoInvoice: true, sendInvoiceEmail: true,
  });

  // ── Team
  const [team, setTeam]   = useState(INIT_TEAM);
  const [invite, setInvite] = useState({ email: '', role: 'viewer' });
  const [showInvite, setShowInvite] = useState(false);

  // ── Alerts
  const [alerts, setAlerts] = useState({
    newOrder: true, lowStock: true, paymentFailed: true,
    newCustomer: false, dailyReport: true, weeklyReport: true,
    monthlyReport: false, stockThreshold: '10',
    emailAlerts: true, smsAlerts: false,
  });

  // ── Hours
  const [hours, setHours] = useState(
    DAYS.reduce((acc, d) => ({
      ...acc,
      [d]: { open: d !== 'Sunday', from: '09:00', to: '18:00' },
    }), {})
  );

  const removeTeam = (id) => {
    setTeam(t => t.filter(m => m.id !== id));
    toast.success('Member removed');
  };

  const sendInvite = () => {
    if (!invite.email) return toast.error('Enter email address');
    setTeam(t => [...t, { id: Date.now(), name: invite.email.split('@')[0], email: invite.email, role: invite.role, status: 'pending' }]);
    setInvite({ email: '', role: 'viewer' });
    setShowInvite(false);
    toast.success('Invite sent successfully!');
  };

  return (
    <motion.div initial="hidden" animate="show"
      variants={{ hidden:{opacity:0}, show:{opacity:1,transition:{staggerChildren:0.07}} }}
      style={{ maxWidth: 860, margin: '0 auto' }}
    >
      {/* Page header */}
      <motion.div variants={fadeUp} custom={0} style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: 'rgba(255,255,255,0.95)', margin: '0 0 4px' }}>
          Business Settings
        </h1>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', margin: 0 }}>
          Configure your company profile, billing, team and operations
        </p>
      </motion.div>

      {/* Tab bar */}
      <motion.div variants={fadeUp} custom={1} style={{
        display: 'flex', gap: 3, marginBottom: 20,
        background: 'rgba(255,255,255,0.025)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 12, padding: 4, overflowX: 'auto',
      }}>
        {TABS.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: 1, minWidth: 'max-content',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            padding: '9px 12px', borderRadius: 9, border: 'none', cursor: 'pointer',
            fontSize: 12, fontWeight: 600, fontFamily: 'inherit', transition: 'all 0.2s',
            background: tab === t.id ? 'rgba(245,158,11,0.15)' : 'transparent',
            color:      tab === t.id ? '#f59e0b' : 'rgba(255,255,255,0.38)',
          }}>
            <t.icon size={13} /> {t.label}
          </button>
        ))}
      </motion.div>

      <AnimatePresence mode="wait">

        {/* ── BUSINESS ──────────────────────────────────────────────────── */}
        {tab === 'business' && (
          <motion.div key="business"
            initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}
            transition={{duration:0.22}} style={{ display:'flex', flexDirection:'column', gap:16 }}
          >
            <Card>
              <SectionTitle icon={Building2} title="Company Information" desc="Basic details shown on invoices and reports" />
              <div style={{ display:'flex', flexWrap:'wrap', gap:14 }}>
                <Input label="Business Name"   value={biz.name}    half onChange={e=>setBiz(p=>({...p,name:e.target.value}))}    icon={Building2} />
                <Input label="Tagline"         value={biz.tagline} half onChange={e=>setBiz(p=>({...p,tagline:e.target.value}))} />
                <Input label="Business Email"  value={biz.email}   half onChange={e=>setBiz(p=>({...p,email:e.target.value}))}   icon={Mail} type="email" />
                <Input label="Phone Number"    value={biz.phone}   half onChange={e=>setBiz(p=>({...p,phone:e.target.value}))}   icon={Phone} />
                <Input label="Website"         value={biz.website} half onChange={e=>setBiz(p=>({...p,website:e.target.value}))} icon={Globe} />
              </div>
            </Card>

            <Card>
              <SectionTitle icon={MapPin} title="Business Address" desc="Used on invoices and shipping labels" />
              <div style={{ display:'flex', flexWrap:'wrap', gap:14 }}>
                <Field label="Street Address">
                  <input value={biz.address} onChange={e=>setBiz(p=>({...p,address:e.target.value}))}
                    style={inputStyle()} onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.45)'}
                    onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.09)'} />
                </Field>
                <Input label="City"       value={biz.city}    half onChange={e=>setBiz(p=>({...p,city:e.target.value}))} />
                <Input label="State"      value={biz.state}   half onChange={e=>setBiz(p=>({...p,state:e.target.value}))} />
                <Input label="PIN Code"   value={biz.pin}     half onChange={e=>setBiz(p=>({...p,pin:e.target.value}))} />
                <Select label="Country" value={biz.country} half onChange={e=>setBiz(p=>({...p,country:e.target.value}))}>
                  {['India','United States','United Kingdom','UAE','Singapore','Australia'].map(c=><option key={c} style={{background:'#0f0f17'}}>{c}</option>)}
                </Select>
              </div>
              <div style={{ marginTop:16, display:'flex', justifyContent:'flex-end' }}>
                <SaveBtn onClick={() => toast.success('Business profile saved!')} />
              </div>
            </Card>
          </motion.div>
        )}

        {/* ── BILLING & TAX ─────────────────────────────────────────────── */}
        {tab === 'billing' && (
          <motion.div key="billing"
            initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}
            transition={{duration:0.22}} style={{ display:'flex', flexDirection:'column', gap:16 }}
          >
            <Card>
              <SectionTitle icon={FileText} title="GST & Tax Details" desc="Your tax registration information" />
              <div style={{ display:'flex', flexWrap:'wrap', gap:14 }}>
                <Input label="GSTIN Number"   value={billing.gst}  half onChange={e=>setBilling(p=>({...p,gst:e.target.value}))}  icon={Hash} />
                <Input label="PAN Number"     value={billing.pan}  half onChange={e=>setBilling(p=>({...p,pan:e.target.value}))} />
                <Input label="GST Rate (%)"   value={billing.taxRate} half onChange={e=>setBilling(p=>({...p,taxRate:e.target.value}))} icon={Percent} type="number" />
                <Input label="Shipping Tax (%)" value={billing.shippingTax} half onChange={e=>setBilling(p=>({...p,shippingTax:e.target.value}))} icon={Percent} type="number" />
              </div>

              <div style={{ marginTop:16, display:'flex', flexDirection:'column', gap:0 }}>
                {[
                  { key:'showGstOnInvoice', label:'Show GST breakdown on invoices', desc:'Display CGST + SGST / IGST split on invoice' },
                ].map(({ key, label, desc }) => (
                  <div key={key} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 0', borderTop:'1px solid rgba(255,255,255,0.05)' }}>
                    <div>
                      <p style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.78)', margin:0 }}>{label}</p>
                      <p style={{ fontSize:11, color:'rgba(255,255,255,0.28)', margin:'3px 0 0' }}>{desc}</p>
                    </div>
                    <Toggle on={billing[key]} onChange={v=>setBilling(p=>({...p,[key]:v}))} />
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <SectionTitle icon={Receipt} title="Invoice Settings" desc="Configure how invoices are generated and sent" />
              <div style={{ display:'flex', flexWrap:'wrap', gap:14 }}>
                <Input label="Invoice Prefix"      value={billing.invoicePrefix} half onChange={e=>setBilling(p=>({...p,invoicePrefix:e.target.value}))} />
                <Input label="Next Invoice Number" value={billing.nextInvoice}   half onChange={e=>setBilling(p=>({...p,nextInvoice:e.target.value}))} icon={Hash} type="number" />
                <Select label="Payment Terms (Days)" value={billing.paymentTerms} half onChange={e=>setBilling(p=>({...p,paymentTerms:e.target.value}))}>
                  {['7','15','30','45','60'].map(d=><option key={d} value={d} style={{background:'#0f0f17'}}>{d} Days</option>)}
                </Select>
                <Select label="Default Currency" value={billing.currency} half onChange={e=>setBilling(p=>({...p,currency:e.target.value}))}>
                  {[['INR','₹ Indian Rupee'],['USD','$ US Dollar'],['EUR','€ Euro'],['GBP','£ British Pound'],['AED','د.إ UAE Dirham']].map(([v,l])=><option key={v} value={v} style={{background:'#0f0f17'}}>{l}</option>)}
                </Select>
              </div>

              {/* Preview badge */}
              <div style={{ marginTop:16, padding:'12px 16px', borderRadius:10, background:'rgba(245,158,11,0.06)', border:'1px solid rgba(245,158,11,0.15)', display:'flex', alignItems:'center', gap:10 }}>
                <FileText size={14} style={{ color:'#f59e0b', flexShrink:0 }} />
                <div>
                  <p style={{ fontSize:12, fontWeight:600, color:'rgba(255,255,255,0.7)', margin:0 }}>Next Invoice Preview</p>
                  <p style={{ fontSize:11, color:'rgba(255,255,255,0.35)', margin:'2px 0 0' }}>
                    Invoice #{billing.invoicePrefix}{billing.nextInvoice} · Due in {billing.paymentTerms} days · GST {billing.taxRate}%
                  </p>
                </div>
              </div>

              {[
                { key:'autoInvoice',      label:'Auto-generate invoice on order', desc:'Create invoice automatically when order is placed' },
                { key:'sendInvoiceEmail', label:'Email invoice to customer',      desc:'Automatically send invoice PDF to customer email' },
              ].map(({ key, label, desc }) => (
                <div key={key} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 0', borderTop:'1px solid rgba(255,255,255,0.05)', marginTop:4 }}>
                  <div>
                    <p style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.78)', margin:0 }}>{label}</p>
                    <p style={{ fontSize:11, color:'rgba(255,255,255,0.28)', margin:'3px 0 0' }}>{desc}</p>
                  </div>
                  <Toggle on={billing[key]} onChange={v=>setBilling(p=>({...p,[key]:v}))} />
                </div>
              ))}

              <div style={{ marginTop:16, display:'flex', justifyContent:'flex-end' }}>
                <SaveBtn onClick={() => toast.success('Billing settings saved!')} />
              </div>
            </Card>
          </motion.div>
        )}

        {/* ── TEAM ──────────────────────────────────────────────────────── */}
        {tab === 'team' && (
          <motion.div key="team"
            initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}
            transition={{duration:0.22}} style={{ display:'flex', flexDirection:'column', gap:16 }}
          >
            <Card>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:18 }}>
                <SectionTitle icon={Users} title="Team Members" desc="People who can access this dashboard" />
                <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.97}}
                  onClick={() => setShowInvite(v=>!v)} style={{
                    display:'flex', alignItems:'center', gap:6,
                    padding:'8px 14px', borderRadius:9, border:'none', cursor:'pointer',
                    background:'rgba(245,158,11,0.12)', border:'1px solid rgba(245,158,11,0.25)',
                    color:'#f59e0b', fontSize:12, fontWeight:600, fontFamily:'inherit',
                  }}>
                  <UserPlus size={13} /> Invite Member
                </motion.button>
              </div>

              {/* Invite form */}
              <AnimatePresence>
                {showInvite && (
                  <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}} exit={{opacity:0,height:0}}
                    style={{ overflow:'hidden', marginBottom:16 }}>
                    <div style={{ padding:'14px 16px', borderRadius:12, background:'rgba(245,158,11,0.06)', border:'1px solid rgba(245,158,11,0.2)', display:'flex', gap:10, flexWrap:'wrap', alignItems:'flex-end' }}>
                      <div style={{ flex:2, minWidth:200 }}>
                        <label style={{ fontSize:11, color:'rgba(255,255,255,0.4)', display:'block', marginBottom:5 }}>EMAIL ADDRESS</label>
                        <input value={invite.email} onChange={e=>setInvite(p=>({...p,email:e.target.value}))} placeholder="colleague@company.com"
                          style={{ ...inputStyle(), width:'100%' }}
                          onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.45)'}
                          onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.09)'} />
                      </div>
                      <div style={{ flex:1, minWidth:120 }}>
                        <label style={{ fontSize:11, color:'rgba(255,255,255,0.4)', display:'block', marginBottom:5 }}>ROLE</label>
                        <select value={invite.role} onChange={e=>setInvite(p=>({...p,role:e.target.value}))}
                          style={{ ...inputStyle({ appearance:'none', paddingRight:28, cursor:'pointer' }), width:'100%' }}
                          onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.45)'}
                          onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.09)'}>
                          <option value="viewer"  style={{background:'#0f0f17'}}>Viewer</option>
                          <option value="manager" style={{background:'#0f0f17'}}>Manager</option>
                          <option value="admin"   style={{background:'#0f0f17'}}>Admin</option>
                        </select>
                      </div>
                      <div style={{ display:'flex', gap:8 }}>
                        <motion.button whileTap={{scale:0.97}} onClick={sendInvite} style={{ display:'flex',alignItems:'center',gap:6, padding:'10px 16px',borderRadius:9,border:'none',cursor:'pointer', background:'linear-gradient(135deg,#f59e0b,#d97706)', color:'#1a0f00',fontSize:12,fontWeight:700,fontFamily:'inherit' }}>
                          <Check size={13}/> Send
                        </motion.button>
                        <button onClick={()=>setShowInvite(false)} style={{ display:'flex',alignItems:'center', padding:'10px 12px',borderRadius:9,border:'1px solid rgba(255,255,255,0.1)',cursor:'pointer', background:'transparent',color:'rgba(255,255,255,0.4)',fontFamily:'inherit' }}>
                          <X size={13}/>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Member list */}
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {team.map((m, i) => (
                  <motion.div key={m.id} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*0.06}}
                    style={{ display:'flex', alignItems:'center', gap:14, padding:'12px 14px', borderRadius:12, background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.06)' }}>
                    {/* Avatar */}
                    <div style={{ width:38, height:38, borderRadius:10, flexShrink:0,
                      background:`linear-gradient(135deg,${ROLE_COLOR[m.role]}33,${ROLE_COLOR[m.role]}18)`,
                      border:`1px solid ${ROLE_COLOR[m.role]}30`,
                      display:'flex',alignItems:'center',justifyContent:'center',
                      fontSize:14,fontWeight:700,color:ROLE_COLOR[m.role] }}>
                      {m.name[0].toUpperCase()}
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <p style={{ fontSize:13,fontWeight:600,color:'rgba(255,255,255,0.82)',margin:0 }}>{m.name}</p>
                      <p style={{ fontSize:11,color:'rgba(255,255,255,0.3)',margin:'2px 0 0' }}>{m.email}</p>
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                      <span style={{ fontSize:10,fontWeight:700,letterSpacing:'0.06em',padding:'3px 10px',borderRadius:20,
                        background:`${ROLE_COLOR[m.role]}18`, border:`1px solid ${ROLE_COLOR[m.role]}35`,
                        color:ROLE_COLOR[m.role], textTransform:'uppercase' }}>
                        {m.role}
                      </span>
                      {m.status === 'pending' && (
                        <span style={{ fontSize:10,fontWeight:600,padding:'3px 9px',borderRadius:20,
                          background:'rgba(251,191,36,0.1)',border:'1px solid rgba(251,191,36,0.25)',color:'#fbbf24' }}>
                          Pending
                        </span>
                      )}
                      {m.role !== 'admin' && (
                        <button onClick={()=>removeTeam(m.id)} style={{ background:'none',border:'none',cursor:'pointer',padding:4,display:'flex',color:'rgba(239,68,68,0.55)',transition:'color 0.2s' }}
                          onMouseEnter={e=>e.currentTarget.style.color='rgba(239,68,68,0.9)'}
                          onMouseLeave={e=>e.currentTarget.style.color='rgba(239,68,68,0.55)'}>
                          <Trash2 size={14}/>
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Role guide */}
              <div style={{ marginTop:18, padding:'12px 16px', borderRadius:10, background:'rgba(255,255,255,0.02)', border:'1px solid rgba(255,255,255,0.06)' }}>
                <p style={{ fontSize:11,fontWeight:700,color:'rgba(255,255,255,0.45)',margin:'0 0 8px',letterSpacing:'0.06em' }}>ROLE PERMISSIONS</p>
                <div style={{ display:'flex', gap:16, flexWrap:'wrap' }}>
                  {[['Admin','Full access — manage everything',ROLE_COLOR.admin],['Manager','View + edit data, no settings',ROLE_COLOR.manager],['Viewer','Read-only access',ROLE_COLOR.viewer]].map(([role,desc,color])=>(
                    <div key={role} style={{ display:'flex',alignItems:'center',gap:6 }}>
                      <div style={{ width:7,height:7,borderRadius:'50%',background:color,flexShrink:0 }}/>
                      <span style={{ fontSize:11,fontWeight:600,color }}>{role}</span>
                      <span style={{ fontSize:11,color:'rgba(255,255,255,0.28)' }}>— {desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* ── ALERTS ────────────────────────────────────────────────────── */}
        {tab === 'alerts' && (
          <motion.div key="alerts"
            initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}
            transition={{duration:0.22}} style={{ display:'flex', flexDirection:'column', gap:16 }}
          >
            <Card>
              <SectionTitle icon={Bell} title="Delivery Channels" desc="How you receive alerts" />
              {[
                { key:'emailAlerts', label:'Email Notifications', desc:'Send alerts to your business email address', },
                { key:'smsAlerts',   label:'SMS Notifications',   desc:'Send alerts via SMS to registered mobile number' },
              ].map(({key,label,desc},i,arr)=>(
                <div key={key} style={{ display:'flex',alignItems:'center',justifyContent:'space-between',padding:'13px 0', borderBottom: i<arr.length-1?'1px solid rgba(255,255,255,0.05)':'none' }}>
                  <div>
                    <p style={{ fontSize:13,fontWeight:600,color:'rgba(255,255,255,0.8)',margin:0 }}>{label}</p>
                    <p style={{ fontSize:11,color:'rgba(255,255,255,0.3)',margin:'3px 0 0' }}>{desc}</p>
                  </div>
                  <Toggle on={alerts[key]} onChange={v=>{setAlerts(p=>({...p,[key]:v})); toast(v?`${label} enabled`:`${label} disabled`);}} />
                </div>
              ))}
            </Card>

            <Card>
              <SectionTitle icon={Package} title="Operational Alerts" desc="Get notified about important business events" />
              {[
                { key:'newOrder',      label:'New Order Received',   desc:'Alert when a customer places a new order',     color:'#22c55e' },
                { key:'lowStock',      label:'Low Stock Warning',    desc:'Alert when product stock falls below threshold',color:'#f59e0b' },
                { key:'paymentFailed', label:'Payment Failed',       desc:'Alert when a payment transaction fails',       color:'#ef4444' },
                { key:'newCustomer',   label:'New Customer Signup',  desc:'Alert when a new customer registers',          color:'#3b82f6' },
              ].map(({key,label,desc,color},i,arr)=>(
                <div key={key} style={{ display:'flex',alignItems:'center',justifyContent:'space-between',padding:'13px 0',borderBottom:i<arr.length-1?'1px solid rgba(255,255,255,0.05)':'none' }}>
                  <div style={{ display:'flex',alignItems:'center',gap:10 }}>
                    <div style={{ width:8,height:8,borderRadius:'50%',background:color,flexShrink:0 }}/>
                    <div>
                      <p style={{ fontSize:13,fontWeight:600,color:'rgba(255,255,255,0.8)',margin:0 }}>{label}</p>
                      <p style={{ fontSize:11,color:'rgba(255,255,255,0.3)',margin:'3px 0 0' }}>{desc}</p>
                    </div>
                  </div>
                  <Toggle on={alerts[key]} onChange={v=>{setAlerts(p=>({...p,[key]:v})); toast(v?`${label} on`:`${label} off`);}} />
                </div>
              ))}

              {/* Stock threshold */}
              <div style={{ marginTop:16, padding:'12px 14px', borderRadius:10, background:'rgba(245,158,11,0.05)', border:'1px solid rgba(245,158,11,0.15)', display:'flex', alignItems:'center', justifyContent:'space-between', gap:12 }}>
                <div>
                  <p style={{ fontSize:13,fontWeight:600,color:'rgba(255,255,255,0.75)',margin:0 }}>Low Stock Threshold</p>
                  <p style={{ fontSize:11,color:'rgba(255,255,255,0.3)',margin:'3px 0 0' }}>Alert when stock drops below this quantity</p>
                </div>
                <input type="number" value={alerts.stockThreshold} onChange={e=>setAlerts(p=>({...p,stockThreshold:e.target.value}))}
                  style={{ ...inputStyle(), width:80, textAlign:'center' }}
                  onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.45)'}
                  onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.09)'} />
              </div>
            </Card>

            <Card>
              <SectionTitle icon={FileText} title="Reports" desc="Scheduled report delivery to your inbox" />
              {[
                { key:'dailyReport',   label:'Daily Summary',   desc:'Receive a daily overview of orders and revenue'   },
                { key:'weeklyReport',  label:'Weekly Report',   desc:'Detailed weekly performance report every Monday'  },
                { key:'monthlyReport', label:'Monthly Report',  desc:'Full monthly analytics report on the 1st'         },
              ].map(({key,label,desc},i,arr)=>(
                <div key={key} style={{ display:'flex',alignItems:'center',justifyContent:'space-between',padding:'13px 0',borderBottom:i<arr.length-1?'1px solid rgba(255,255,255,0.05)':'none' }}>
                  <div>
                    <p style={{ fontSize:13,fontWeight:600,color:'rgba(255,255,255,0.8)',margin:0 }}>{label}</p>
                    <p style={{ fontSize:11,color:'rgba(255,255,255,0.3)',margin:'3px 0 0' }}>{desc}</p>
                  </div>
                  <Toggle on={alerts[key]} onChange={v=>{setAlerts(p=>({...p,[key]:v})); toast(v?`${label} enabled`:`${label} disabled`);}} />
                </div>
              ))}
              <div style={{ marginTop:16, display:'flex', justifyContent:'flex-end' }}>
                <SaveBtn onClick={()=>toast.success('Alert preferences saved!')} />
              </div>
            </Card>
          </motion.div>
        )}

        {/* ── BUSINESS HOURS ────────────────────────────────────────────── */}
        {tab === 'hours' && (
          <motion.div key="hours"
            initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}
            transition={{duration:0.22}}
          >
            <Card>
              <SectionTitle icon={Clock} title="Business Hours" desc="Set when your business is open for orders and support" />
              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                {DAYS.map((day, i) => (
                  <motion.div key={day} initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} transition={{delay:i*0.05}}
                    style={{ display:'flex',alignItems:'center',gap:14,padding:'11px 14px',borderRadius:11,
                      background: hours[day].open ? 'rgba(245,158,11,0.05)' : 'rgba(255,255,255,0.02)',
                      border:`1px solid ${hours[day].open ? 'rgba(245,158,11,0.15)' : 'rgba(255,255,255,0.05)'}`,
                      transition:'all 0.2s',
                    }}>
                    {/* Day */}
                    <div style={{ width:90, flexShrink:0 }}>
                      <p style={{ fontSize:13,fontWeight:600,color: hours[day].open?'rgba(255,255,255,0.82)':'rgba(255,255,255,0.35)',margin:0,transition:'color 0.2s' }}>
                        {day}
                      </p>
                    </div>
                    {/* Toggle */}
                    <Toggle on={hours[day].open} onChange={v=>setHours(p=>({...p,[day]:{...p[day],open:v}}))} />
                    {/* Time pickers */}
                    <AnimatePresence>
                      {hours[day].open ? (
                        <motion.div initial={{opacity:0,width:0}} animate={{opacity:1,width:'auto'}} exit={{opacity:0,width:0}}
                          style={{ display:'flex',alignItems:'center',gap:8,overflow:'hidden' }}>
                          <input type="time" value={hours[day].from}
                            onChange={e=>setHours(p=>({...p,[day]:{...p[day],from:e.target.value}}))}
                            style={{ ...inputStyle({width:110,textAlign:'center',colorScheme:'dark'}) }}
                            onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.45)'}
                            onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.09)'} />
                          <span style={{ fontSize:11,color:'rgba(255,255,255,0.3)',flexShrink:0 }}>to</span>
                          <input type="time" value={hours[day].to}
                            onChange={e=>setHours(p=>({...p,[day]:{...p[day],to:e.target.value}}))}
                            style={{ ...inputStyle({width:110,textAlign:'center',colorScheme:'dark'}) }}
                            onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.45)'}
                            onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.09)'} />
                        </motion.div>
                      ) : (
                        <motion.span initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
                          style={{ fontSize:12,color:'rgba(255,255,255,0.2)',fontStyle:'italic' }}>
                          Closed
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>

              {/* Quick presets */}
              <div style={{ marginTop:18, display:'flex', gap:8, flexWrap:'wrap', alignItems:'center' }}>
                <span style={{ fontSize:11,color:'rgba(255,255,255,0.3)',marginRight:4 }}>Quick set:</span>
                {[
                  { label:'Mon–Fri',  fn:()=>{ const u={...hours}; DAYS.forEach(d=>{ u[d]={...u[d],open:!['Saturday','Sunday'].includes(d)};}); setHours(u); toast('Mon–Fri set!'); } },
                  { label:'Mon–Sat',  fn:()=>{ const u={...hours}; DAYS.forEach(d=>{ u[d]={...u[d],open:d!=='Sunday'};}); setHours(u); toast('Mon–Sat set!'); } },
                  { label:'All Days', fn:()=>{ const u={...hours}; DAYS.forEach(d=>{ u[d]={...u[d],open:true};}); setHours(u); toast('All days open!'); } },
                ].map(({label,fn})=>(
                  <button key={label} onClick={fn} style={{ padding:'5px 12px',borderRadius:8,border:'1px solid rgba(245,158,11,0.2)',background:'rgba(245,158,11,0.08)',color:'#f59e0b',fontSize:11,fontWeight:600,cursor:'pointer',fontFamily:'inherit' }}>
                    {label}
                  </button>
                ))}
              </div>

              <div style={{ marginTop:18, display:'flex', justifyContent:'flex-end' }}>
                <SaveBtn onClick={()=>toast.success('Business hours saved!')} />
              </div>
            </Card>
          </motion.div>
        )}

      </AnimatePresence>
    </motion.div>
  );
}