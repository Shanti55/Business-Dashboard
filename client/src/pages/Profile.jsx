import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Mail, Phone, MapPin, Building2,
  Edit3, Camera, Save, X, Shield, Zap, TrendingUp,
  ShoppingCart, Star, Award, CheckCircle2, Lock,
  Bell, Eye, EyeOff, Copy, Check, Upload, Trash2, ImageIcon
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const container = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.07 } },
};

// ── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, color = '#f59e0b', index }) {
  return (
    <motion.div
      variants={fadeUp} custom={index}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      style={{
        borderRadius: 16, padding: '18px 20px',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', flexDirection: 'column', gap: 10,
        cursor: 'default', transition: 'border-color 0.2s',
      }}
      onMouseEnter={e => e.currentTarget.style.borderColor = `${color}33`}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'}
    >
      <div style={{ width: 36, height: 36, borderRadius: 10, background: `${color}18`, border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={16} style={{ color }} />
      </div>
      <div>
        <p style={{ fontSize: 22, fontWeight: 700, color: 'rgba(255,255,255,0.92)', margin: 0, lineHeight: 1 }}>{value}</p>
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', margin: '4px 0 0', letterSpacing: '0.04em' }}>{label}</p>
      </div>
    </motion.div>
  );
}

// ── Info Row ──────────────────────────────────────────────────────────────────
function InfoRow({ icon: Icon, label, value, editing, name, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ width: 34, height: 34, borderRadius: 9, flexShrink: 0, background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={14} style={{ color: '#f59e0b' }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', margin: '0 0 2px', letterSpacing: '0.04em' }}>{label}</p>
        {editing ? (
          <input name={name} defaultValue={value} onChange={onChange} style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(245,158,11,0.35)', borderRadius: 8, padding: '5px 10px', fontSize: 13, color: 'rgba(255,255,255,0.88)', outline: 'none', fontFamily: 'inherit' }} />
        ) : (
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.78)', margin: 0, fontWeight: 500 }}>{value || '—'}</p>
        )}
      </div>
    </div>
  );
}

// ── Toggle ────────────────────────────────────────────────────────────────────
function Toggle({ on, onChange }) {
  return (
    <div onClick={() => onChange(!on)} style={{ width: 42, height: 24, borderRadius: 12, cursor: 'pointer', background: on ? 'rgba(245,158,11,0.8)' : 'rgba(255,255,255,0.1)', border: `1px solid ${on ? 'rgba(245,158,11,0.6)' : 'rgba(255,255,255,0.12)'}`, position: 'relative', transition: 'all 0.25s ease', flexShrink: 0 }}>
      <div style={{ position: 'absolute', top: 3, left: on ? 20 : 3, width: 16, height: 16, borderRadius: '50%', background: on ? '#1a0f00' : 'rgba(255,255,255,0.5)', transition: 'left 0.25s ease' }} />
    </div>
  );
}

// ── Copy Badge ────────────────────────────────────────────────────────────────
function CopyBadge({ text }) {
  const [copied, setCopied] = useState(false);
  return (
    <button onClick={() => { navigator.clipboard.writeText(text).catch(()=>{}); setCopied(true); setTimeout(()=>setCopied(false),1800); }} type="button" style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, padding: 0 }}>
      {copied ? <Check size={12} style={{ color: '#22c55e' }} /> : <Copy size={12} style={{ color: 'rgba(255,255,255,0.25)' }} />}
    </button>
  );
}

// ── Avatar with image support ─────────────────────────────────────────────────
function AvatarDisplay({ name, size = 88, src }) {
  const initials = name ? name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() : 'U';
  if (src) {
    return (
      <img src={src} alt={name} style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', boxShadow: '0 0 0 3px rgba(245,158,11,0.25), 0 8px 32px rgba(245,158,11,0.2)', display: 'block' }} />
    );
  }
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', background: 'linear-gradient(135deg,#f59e0b 0%,#d97706 50%,#ea580c 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.32, fontWeight: 800, color: '#1a0f00', letterSpacing: '-0.02em', flexShrink: 0, boxShadow: '0 0 0 3px rgba(245,158,11,0.25), 0 8px 32px rgba(245,158,11,0.2)' }}>
      {initials}
    </div>
  );
}

// ── Photo Upload Modal ────────────────────────────────────────────────────────
function PhotoModal({ onClose, onSave, current }) {
  const [preview,  setPreview]  = useState(current || null);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef(null);

  const handleFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) { toast.error('Please select an image file'); return; }
    if (file.size > 5 * 1024 * 1024)    { toast.error('Image must be under 5MB'); return; }
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault(); setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 20 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        style={{ width: '100%', maxWidth: 440, background: 'rgba(14,14,22,0.98)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 20, overflow: 'hidden', boxShadow: '0 32px 80px rgba(0,0,0,0.6)' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 20px', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Camera size={14} style={{ color: '#f59e0b' }} />
            </div>
            <span style={{ fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,0.9)' }}>Update Profile Photo</span>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, display: 'flex', color: 'rgba(255,255,255,0.35)', borderRadius: 6, transition: 'color 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.color='rgba(255,255,255,0.8)'}
            onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.35)'}>
            <X size={18} />
          </button>
        </div>

        <div style={{ padding: '20px' }}>
          {/* Preview */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
            <div style={{ position: 'relative' }}>
              {preview ? (
                <img src={preview} alt="Preview" style={{ width: 100, height: 100, borderRadius: '50%', objectFit: 'cover', border: '3px solid rgba(245,158,11,0.4)', boxShadow: '0 0 0 6px rgba(245,158,11,0.08)' }} />
              ) : (
                <div style={{ width: 100, height: 100, borderRadius: '50%', background: 'linear-gradient(135deg,#f59e0b,#ea580c)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid rgba(245,158,11,0.4)', boxShadow: '0 0 0 6px rgba(245,158,11,0.08)' }}>
                  <ImageIcon size={32} style={{ color: '#1a0f00' }} />
                </div>
              )}
              {preview && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ position: 'absolute', bottom: 2, right: 2, width: 24, height: 24, borderRadius: '50%', background: '#22c55e', border: '2px solid rgba(14,14,22,1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Check size={11} style={{ color: '#fff' }} />
                </motion.div>
              )}
            </div>
          </div>

          {/* Drop zone */}
          <div
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current?.click()}
            style={{
              border: `2px dashed ${dragging ? 'rgba(245,158,11,0.6)' : 'rgba(255,255,255,0.12)'}`,
              borderRadius: 14, padding: '24px 20px', textAlign: 'center', cursor: 'pointer',
              background: dragging ? 'rgba(245,158,11,0.06)' : 'rgba(255,255,255,0.02)',
              transition: 'all 0.2s', marginBottom: 14,
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(245,158,11,0.4)'; e.currentTarget.style.background = 'rgba(245,158,11,0.04)'; }}
            onMouseLeave={e => { if (!dragging) { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'; e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; } }}
          >
            <Upload size={22} style={{ color: dragging ? '#f59e0b' : 'rgba(255,255,255,0.25)', margin: '0 auto 10px', display: 'block' }} />
            <p style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.65)', margin: '0 0 4px' }}>
              {dragging ? 'Drop image here!' : 'Click to upload or drag & drop'}
            </p>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.28)', margin: 0 }}>
              JPG, PNG, WEBP — max 5MB
            </p>
          </div>

          {/* Hidden file input */}
          <input ref={fileRef} type="file" accept="image/*" style={{ display: 'none' }}
            onChange={e => handleFile(e.target.files[0])} />

          {/* Quick options */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
            <button onClick={() => fileRef.current?.click()} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '9px 14px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.09)', background: 'rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.6)', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s' }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor='rgba(245,158,11,0.35)';e.currentTarget.style.color='#f59e0b';}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor='rgba(255,255,255,0.09)';e.currentTarget.style.color='rgba(255,255,255,0.6)';}}>
              <Upload size={13}/> Browse File
            </button>
            {preview && (
              <button onClick={() => setPreview(null)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, padding: '9px 14px', borderRadius: 10, border: '1px solid rgba(239,68,68,0.2)', background: 'rgba(239,68,68,0.06)', color: 'rgba(239,68,68,0.75)', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s' }}
                onMouseEnter={e=>{e.currentTarget.style.background='rgba(239,68,68,0.12)';}}
                onMouseLeave={e=>{e.currentTarget.style.background='rgba(239,68,68,0.06)';}}>
                <Trash2 size={13}/> Remove
              </button>
            )}
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={onClose} style={{ flex: 1, padding: '11px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', background: 'transparent', color: 'rgba(255,255,255,0.45)', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
              Cancel
            </button>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={() => { if (!preview) { toast.error('Please select an image first'); return; } onSave(preview); onClose(); toast.success('Profile photo updated!'); }}
              style={{ flex: 2, padding: '11px', borderRadius: 10, border: 'none', background: preview ? 'linear-gradient(135deg,#f59e0b,#d97706)' : 'rgba(255,255,255,0.08)', color: preview ? '#1a0f00' : 'rgba(255,255,255,0.3)', fontSize: 13, fontWeight: 700, cursor: preview ? 'pointer' : 'default', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, transition: 'all 0.2s' }}>
              <Save size={13}/> Save Photo
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function ProfilePage() {
  const { user } = useAuth();

  const [editing,    setEditing]    = useState(false);
  const [tab,        setTab]        = useState('info');
  const [showPass,   setShowPass]   = useState(false);
  const [photoModal, setPhotoModal] = useState(false);
  const [avatar,     setAvatar]     = useState(null); // null = use initials

  const [formData, setFormData] = useState({
    name:     user?.name     || 'Admin User',
    email:    user?.email    || 'admin@dashboard.com',
    phone:    user?.phone    || '+91 98765 43210',
    location: user?.location || 'Mumbai, India',
    company:  user?.company  || 'Jai Satya Lighting',
  });

  const [notifs, setNotifs] = useState({ orders: true, revenue: true, marketing: false, security: true });

  const handleChange  = (e) => setFormData(p => ({ ...p, [e.target.name]: e.target.value }));
  const handleSave    = () => { setEditing(false); toast.success('Profile updated successfully!'); };
  const handleCancel  = () => { setEditing(false); toast('Changes discarded', { icon: '↩️' }); };

  const TABS  = [{ id:'info', label:'Profile Info' }, { id:'security', label:'Security' }, { id:'notifications', label:'Notifications' }];
  const STATS = [
    { icon: ShoppingCart, label: 'Total Orders',    value: '1,284',  color: '#f59e0b' },
    { icon: TrendingUp,   label: 'Revenue Managed', value: '$48.2K', color: '#22c55e' },
    { icon: Star,         label: 'Avg. Rating',     value: '4.9',    color: '#a78bfa' },
    { icon: Award,        label: 'Member Since',    value: '2023',   color: '#38bdf8' },
  ];

  return (
    <>
      {/* ── Photo Modal ──────────────────────────────────────────────────── */}
      <AnimatePresence>
        {photoModal && (
          <PhotoModal
            current={avatar}
            onClose={() => setPhotoModal(false)}
            onSave={(src) => setAvatar(src)}
          />
        )}
      </AnimatePresence>

      <motion.div variants={container} initial="hidden" animate="show" style={{ maxWidth: 860, margin: '0 auto' }}>

        {/* ── Hero banner ────────────────────────────────────────────────── */}
        <motion.div variants={fadeUp} custom={0} style={{ borderRadius: 20, overflow: 'hidden', marginBottom: 24, border: '1px solid rgba(255,255,255,0.07)', position: 'relative' }}>
          {/* Banner */}
          <div style={{ height: 120, background: 'linear-gradient(120deg,rgba(245,158,11,0.25) 0%,rgba(234,88,12,0.18) 50%,rgba(168,85,247,0.12) 100%)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position:'absolute',top:-40,right:-40,width:180,height:180,borderRadius:'50%',background:'rgba(245,158,11,0.15)',filter:'blur(50px)' }} />
            <div style={{ position:'absolute',bottom:-30,left:'30%',width:120,height:120,borderRadius:'50%',background:'rgba(234,88,12,0.12)',filter:'blur(40px)' }} />
            <div style={{ position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)',backgroundSize:'28px 28px' }} />
          </div>

          {/* Avatar row */}
          <div style={{ background:'rgba(255,255,255,0.025)', padding:'0 28px 24px', display:'flex', alignItems:'flex-end', justifyContent:'space-between', flexWrap:'wrap', gap:16 }}>
            <div style={{ display:'flex', alignItems:'flex-end', gap:18, marginTop:-44 }}>
              {/* Avatar + camera button */}
              <div style={{ position:'relative' }}>
                <div style={{ padding:4, borderRadius:'50%', background:'rgba(18,18,26,1)', border:'2px solid rgba(245,158,11,0.3)' }}>
                  <AvatarDisplay name={formData.name} size={88} src={avatar} />
                </div>

                {/* Camera button — opens modal */}
                <motion.div
                  whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
                  onClick={() => setPhotoModal(true)}
                  title="Change profile photo"
                  style={{ position:'absolute', bottom:4, right:4, width:26, height:26, borderRadius:'50%', background:'linear-gradient(135deg,#f59e0b,#d97706)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', border:'2px solid rgba(18,18,26,1)', boxShadow:'0 2px 8px rgba(245,158,11,0.4)' }}
                >
                  <Camera size={11} style={{ color:'#1a0f00' }} />
                </motion.div>
              </div>

              <div style={{ paddingBottom:4 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                  <h2 style={{ fontSize:20, fontWeight:700, color:'rgba(255,255,255,0.95)', margin:0 }}>{formData.name}</h2>
                  <div style={{ display:'flex', alignItems:'center', gap:4, padding:'2px 8px', borderRadius:20, background:'rgba(34,197,94,0.1)', border:'1px solid rgba(34,197,94,0.25)' }}>
                    <div style={{ width:5, height:5, borderRadius:'50%', background:'#22c55e' }} />
                    <span style={{ fontSize:10, fontWeight:600, color:'#22c55e', letterSpacing:'0.06em' }}>ACTIVE</span>
                  </div>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:6, marginTop:4 }}>
                  <span style={{ fontSize:11, fontWeight:600, letterSpacing:'0.08em', padding:'2px 8px', borderRadius:20, background:'rgba(245,158,11,0.12)', border:'1px solid rgba(245,158,11,0.25)', color:'#f59e0b', textTransform:'uppercase' }}>
                    {user?.role || 'Admin'}
                  </span>
                  <span style={{ fontSize:12, color:'rgba(255,255,255,0.3)' }}>{formData.company}</span>
                </div>
                {/* Small hint under avatar */}
                <p style={{ fontSize:10, color:'rgba(255,255,255,0.2)', margin:'6px 0 0', display:'flex', alignItems:'center', gap:4 }}>
                  <Camera size={9}/> Click the camera icon to change photo
                </p>
              </div>
            </div>

            {/* Edit / Save buttons */}
            {!editing ? (
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} onClick={() => setEditing(true)}
                style={{ display:'flex', alignItems:'center', gap:7, padding:'9px 18px', borderRadius:10, cursor:'pointer', background:'rgba(245,158,11,0.1)', border:'1px solid rgba(245,158,11,0.25)', color:'#f59e0b', fontSize:13, fontWeight:600, fontFamily:'inherit', marginBottom:4 }}>
                <Edit3 size={13} /> Edit Profile
              </motion.button>
            ) : (
              <div style={{ display:'flex', gap:8, marginBottom:4 }}>
                <motion.button whileTap={{ scale:0.97 }} onClick={handleCancel} style={{ display:'flex', alignItems:'center', gap:6, padding:'9px 16px', borderRadius:10, cursor:'pointer', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.1)', color:'rgba(255,255,255,0.55)', fontSize:13, fontWeight:600, fontFamily:'inherit' }}>
                  <X size={13}/> Cancel
                </motion.button>
                <motion.button whileTap={{ scale:0.97 }} onClick={handleSave} style={{ display:'flex', alignItems:'center', gap:6, padding:'9px 16px', borderRadius:10, cursor:'pointer', background:'linear-gradient(135deg,#f59e0b,#d97706)', border:'none', color:'#1a0f00', fontSize:13, fontWeight:700, fontFamily:'inherit' }}>
                  <Save size={13}/> Save Changes
                </motion.button>
              </div>
            )}
          </div>
        </motion.div>

        {/* ── Stats ──────────────────────────────────────────────────────── */}
        <motion.div variants={fadeUp} custom={1} style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:12, marginBottom:24 }}>
          {STATS.map((s,i) => <StatCard key={s.label} {...s} index={i} />)}
        </motion.div>

        {/* ── Tab bar ────────────────────────────────────────────────────── */}
        <motion.div variants={fadeUp} custom={2} style={{ display:'flex', gap:4, marginBottom:16, background:'rgba(255,255,255,0.025)', border:'1px solid rgba(255,255,255,0.07)', borderRadius:12, padding:4 }}>
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ flex:1, padding:'9px 14px', borderRadius:9, border:'none', cursor:'pointer', fontSize:13, fontWeight:600, fontFamily:'inherit', transition:'all 0.2s', background:tab===t.id?'rgba(245,158,11,0.15)':'transparent', color:tab===t.id?'#f59e0b':'rgba(255,255,255,0.4)' }}>
              {t.label}
            </button>
          ))}
        </motion.div>

        {/* ── Tab content ────────────────────────────────────────────────── */}
        <AnimatePresence mode="wait">

          {/* PROFILE INFO */}
          {tab === 'info' && (
            <motion.div key="info" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:0.25}}
              style={{ borderRadius:18, overflow:'hidden', background:'rgba(255,255,255,0.025)', border:'1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ height:3, background:'linear-gradient(90deg,transparent,rgba(245,158,11,0.85) 40%,rgba(251,191,36,0.6) 70%,transparent)' }} />
              <div style={{ padding:'20px 24px' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
                  <User size={14} style={{ color:'#f59e0b' }} />
                  <span style={{ fontSize:13, fontWeight:700, color:'rgba(255,255,255,0.7)', letterSpacing:'0.06em', textTransform:'uppercase' }}>Personal Information</span>
                </div>
                <p style={{ fontSize:12, color:'rgba(255,255,255,0.25)', margin:'0 0 16px' }}>Your account details and contact info</p>
                <InfoRow icon={User}      label="Full Name" value={formData.name}     editing={editing} name="name"     onChange={handleChange} />
                <InfoRow icon={Mail}      label="Email"     value={formData.email}    editing={editing} name="email"    onChange={handleChange} />
                <InfoRow icon={Phone}     label="Phone"     value={formData.phone}    editing={editing} name="phone"    onChange={handleChange} />
                <InfoRow icon={MapPin}    label="Location"  value={formData.location} editing={editing} name="location" onChange={handleChange} />
                <InfoRow icon={Building2} label="Company"   value={formData.company}  editing={editing} name="company"  onChange={handleChange} />
                <div style={{ marginTop:20, padding:'12px 14px', borderRadius:10, background:'rgba(245,158,11,0.05)', border:'1px solid rgba(245,158,11,0.12)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                    <Shield size={13} style={{ color:'rgba(245,158,11,0.6)' }} />
                    <span style={{ fontSize:11, color:'rgba(255,255,255,0.35)' }}>User ID</span>
                    <span style={{ fontSize:11, fontFamily:'monospace', color:'rgba(255,255,255,0.55)', background:'rgba(255,255,255,0.06)', padding:'2px 8px', borderRadius:5 }}>{user?.id || 'usr_a8f3k2x9'}</span>
                  </div>
                  <CopyBadge text={user?.id || 'usr_a8f3k2x9'} />
                </div>
              </div>
            </motion.div>
          )}

          {/* SECURITY */}
          {tab === 'security' && (
            <motion.div key="security" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:0.25}}
              style={{ borderRadius:18, overflow:'hidden', background:'rgba(255,255,255,0.025)', border:'1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ height:3, background:'linear-gradient(90deg,transparent,rgba(245,158,11,0.85) 40%,rgba(251,191,36,0.6) 70%,transparent)' }} />
              <div style={{ padding:'20px 24px' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
                  <Lock size={14} style={{ color:'#f59e0b' }} />
                  <span style={{ fontSize:13, fontWeight:700, color:'rgba(255,255,255,0.7)', letterSpacing:'0.06em', textTransform:'uppercase' }}>Security Settings</span>
                </div>
                <p style={{ fontSize:12, color:'rgba(255,255,255,0.25)', margin:'0 0 20px' }}>Manage your password and account security</p>
                {['Current Password','New Password','Confirm New Password'].map((label,i) => (
                  <div key={label} style={{ marginBottom:14 }}>
                    <label style={{ display:'block', fontSize:12, color:'rgba(255,255,255,0.4)', marginBottom:6 }}>{label}</label>
                    <div style={{ position:'relative' }}>
                      <Lock size={13} style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'rgba(255,255,255,0.2)', pointerEvents:'none' }} />
                      <input type={showPass?'text':'password'} placeholder="••••••••" style={{ width:'100%', boxSizing:'border-box', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.09)', borderRadius:10, padding:'10px 38px 10px 34px', fontSize:13, color:'rgba(255,255,255,0.8)', outline:'none', fontFamily:'inherit' }}
                        onFocus={e=>e.target.style.borderColor='rgba(245,158,11,0.45)'}
                        onBlur={e=>e.target.style.borderColor='rgba(255,255,255,0.09)'} />
                      {i===1 && <button type="button" onClick={()=>setShowPass(v=>!v)} style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', padding:0, display:'flex' }}>
                        {showPass ? <EyeOff size={14} style={{ color:'rgba(255,255,255,0.3)' }} /> : <Eye size={14} style={{ color:'rgba(255,255,255,0.3)' }} />}
                      </button>}
                    </div>
                  </div>
                ))}
                <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.97}} onClick={()=>toast.success('Password updated!')}
                  style={{ marginTop:6, padding:'11px 22px', borderRadius:10, border:'none', background:'linear-gradient(135deg,#f59e0b,#d97706)', color:'#1a0f00', fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:'inherit', display:'flex', alignItems:'center', gap:7, boxShadow:'0 4px 16px rgba(245,158,11,0.2)' }}>
                  <CheckCircle2 size={14}/> Update Password
                </motion.button>
                <div style={{ marginTop:24, padding:'14px 16px', borderRadius:12, background:'rgba(34,197,94,0.05)', border:'1px solid rgba(34,197,94,0.15)' }}>
                  <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                    <div>
                      <p style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.8)', margin:0 }}>Active Sessions</p>
                      <p style={{ fontSize:11, color:'rgba(255,255,255,0.3)', margin:'3px 0 0' }}>1 device currently logged in</p>
                    </div>
                    <div style={{ display:'flex', alignItems:'center', gap:5, padding:'4px 10px', borderRadius:20, background:'rgba(34,197,94,0.1)', border:'1px solid rgba(34,197,94,0.2)' }}>
                      <div style={{ width:5, height:5, borderRadius:'50%', background:'#22c55e' }} />
                      <span style={{ fontSize:10, fontWeight:600, color:'#22c55e' }}>SECURE</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* NOTIFICATIONS */}
          {tab === 'notifications' && (
            <motion.div key="notifications" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}} transition={{duration:0.25}}
              style={{ borderRadius:18, overflow:'hidden', background:'rgba(255,255,255,0.025)', border:'1px solid rgba(255,255,255,0.07)' }}>
              <div style={{ height:3, background:'linear-gradient(90deg,transparent,rgba(245,158,11,0.85) 40%,rgba(251,191,36,0.6) 70%,transparent)' }} />
              <div style={{ padding:'20px 24px' }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:4 }}>
                  <Bell size={14} style={{ color:'#f59e0b' }} />
                  <span style={{ fontSize:13, fontWeight:700, color:'rgba(255,255,255,0.7)', letterSpacing:'0.06em', textTransform:'uppercase' }}>Notification Preferences</span>
                </div>
                <p style={{ fontSize:12, color:'rgba(255,255,255,0.25)', margin:'0 0 20px' }}>Choose what alerts you receive</p>
                {[
                  { key:'orders',    title:'Order Alerts',      desc:'New orders and status updates',     color:'#f59e0b' },
                  { key:'revenue',   title:'Revenue Reports',   desc:'Daily and weekly revenue summaries', color:'#22c55e' },
                  { key:'marketing', title:'Marketing Updates', desc:'Campaign performance and tips',      color:'#a78bfa' },
                  { key:'security',  title:'Security Alerts',   desc:'Login attempts and account changes', color:'#f87171' },
                ].map(({ key, title, desc }) => (
                  <div key={key} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 0', borderBottom:'1px solid rgba(255,255,255,0.05)' }}>
                    <div>
                      <p style={{ fontSize:13, fontWeight:600, color:'rgba(255,255,255,0.8)', margin:0 }}>{title}</p>
                      <p style={{ fontSize:11, color:'rgba(255,255,255,0.3)', margin:'3px 0 0' }}>{desc}</p>
                    </div>
                    <Toggle on={notifs[key]} onChange={v => { setNotifs(p=>({...p,[key]:v})); toast(v?`${title} enabled`:`${title} disabled`,{icon:v?'🔔':'🔕'}); }} />
                  </div>
                ))}
                <motion.button whileHover={{scale:1.02}} whileTap={{scale:0.97}} onClick={()=>toast.success('Preferences saved!')}
                  style={{ marginTop:20, padding:'11px 22px', borderRadius:10, border:'none', background:'linear-gradient(135deg,#f59e0b,#d97706)', color:'#1a0f00', fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:'inherit', display:'flex', alignItems:'center', gap:7, boxShadow:'0 4px 16px rgba(245,158,11,0.2)' }}>
                  <Save size={14}/> Save Preferences
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}