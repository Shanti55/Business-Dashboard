import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Mail, Phone, MessageSquare, Send,
  CheckCircle2, Clock, Headphones, ArrowRight,
  Zap, ChevronDown, Search, X
} from 'lucide-react';
import toast from 'react-hot-toast';
import { contactAPI } from '../services/api';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

// ─── Country list ────────────────────────────────────────────────────────────
const COUNTRIES = [
  { code: 'AF', name: 'Afghanistan',            dial: '+93'  },
  { code: 'AL', name: 'Albania',                dial: '+355' },
  { code: 'DZ', name: 'Algeria',                dial: '+213' },
  { code: 'AD', name: 'Andorra',                dial: '+376' },
  { code: 'AO', name: 'Angola',                 dial: '+244' },
  { code: 'AR', name: 'Argentina',              dial: '+54'  },
  { code: 'AM', name: 'Armenia',                dial: '+374' },
  { code: 'AU', name: 'Australia',              dial: '+61'  },
  { code: 'AT', name: 'Austria',                dial: '+43'  },
  { code: 'AZ', name: 'Azerbaijan',             dial: '+994' },
  { code: 'BH', name: 'Bahrain',                dial: '+973' },
  { code: 'BD', name: 'Bangladesh',             dial: '+880' },
  { code: 'BY', name: 'Belarus',                dial: '+375' },
  { code: 'BE', name: 'Belgium',                dial: '+32'  },
  { code: 'BZ', name: 'Belize',                 dial: '+501' },
  { code: 'BT', name: 'Bhutan',                 dial: '+975' },
  { code: 'BO', name: 'Bolivia',                dial: '+591' },
  { code: 'BA', name: 'Bosnia & Herzegovina',   dial: '+387' },
  { code: 'BW', name: 'Botswana',               dial: '+267' },
  { code: 'BR', name: 'Brazil',                 dial: '+55'  },
  { code: 'BN', name: 'Brunei',                 dial: '+673' },
  { code: 'BG', name: 'Bulgaria',               dial: '+359' },
  { code: 'KH', name: 'Cambodia',               dial: '+855' },
  { code: 'CM', name: 'Cameroon',               dial: '+237' },
  { code: 'CA', name: 'Canada',                 dial: '+1'   },
  { code: 'CL', name: 'Chile',                  dial: '+56'  },
  { code: 'CN', name: 'China',                  dial: '+86'  },
  { code: 'CO', name: 'Colombia',               dial: '+57'  },
  { code: 'CR', name: 'Costa Rica',             dial: '+506' },
  { code: 'HR', name: 'Croatia',                dial: '+385' },
  { code: 'CU', name: 'Cuba',                   dial: '+53'  },
  { code: 'CY', name: 'Cyprus',                 dial: '+357' },
  { code: 'CZ', name: 'Czech Republic',         dial: '+420' },
  { code: 'DK', name: 'Denmark',                dial: '+45'  },
  { code: 'DO', name: 'Dominican Republic',     dial: '+1'   },
  { code: 'EC', name: 'Ecuador',                dial: '+593' },
  { code: 'EG', name: 'Egypt',                  dial: '+20'  },
  { code: 'SV', name: 'El Salvador',            dial: '+503' },
  { code: 'EE', name: 'Estonia',                dial: '+372' },
  { code: 'ET', name: 'Ethiopia',               dial: '+251' },
  { code: 'FJ', name: 'Fiji',                   dial: '+679' },
  { code: 'FI', name: 'Finland',                dial: '+358' },
  { code: 'FR', name: 'France',                 dial: '+33'  },
  { code: 'GE', name: 'Georgia',                dial: '+995' },
  { code: 'DE', name: 'Germany',                dial: '+49'  },
  { code: 'GH', name: 'Ghana',                  dial: '+233' },
  { code: 'GR', name: 'Greece',                 dial: '+30'  },
  { code: 'GT', name: 'Guatemala',              dial: '+502' },
  { code: 'HN', name: 'Honduras',               dial: '+504' },
  { code: 'HU', name: 'Hungary',                dial: '+36'  },
  { code: 'IS', name: 'Iceland',                dial: '+354' },
  { code: 'IN', name: 'India',                  dial: '+91'  },
  { code: 'ID', name: 'Indonesia',              dial: '+62'  },
  { code: 'IR', name: 'Iran',                   dial: '+98'  },
  { code: 'IQ', name: 'Iraq',                   dial: '+964' },
  { code: 'IE', name: 'Ireland',                dial: '+353' },
  { code: 'IL', name: 'Israel',                 dial: '+972' },
  { code: 'IT', name: 'Italy',                  dial: '+39'  },
  { code: 'JP', name: 'Japan',                  dial: '+81'  },
  { code: 'JO', name: 'Jordan',                 dial: '+962' },
  { code: 'KZ', name: 'Kazakhstan',             dial: '+7'   },
  { code: 'KE', name: 'Kenya',                  dial: '+254' },
  { code: 'KW', name: 'Kuwait',                 dial: '+965' },
  { code: 'KG', name: 'Kyrgyzstan',             dial: '+996' },
  { code: 'LV', name: 'Latvia',                 dial: '+371' },
  { code: 'LB', name: 'Lebanon',                dial: '+961' },
  { code: 'LY', name: 'Libya',                  dial: '+218' },
  { code: 'LT', name: 'Lithuania',              dial: '+370' },
  { code: 'LU', name: 'Luxembourg',             dial: '+352' },
  { code: 'MY', name: 'Malaysia',               dial: '+60'  },
  { code: 'MV', name: 'Maldives',               dial: '+960' },
  { code: 'MT', name: 'Malta',                  dial: '+356' },
  { code: 'MX', name: 'Mexico',                 dial: '+52'  },
  { code: 'MD', name: 'Moldova',                dial: '+373' },
  { code: 'MC', name: 'Monaco',                 dial: '+377' },
  { code: 'MN', name: 'Mongolia',               dial: '+976' },
  { code: 'ME', name: 'Montenegro',             dial: '+382' },
  { code: 'MA', name: 'Morocco',                dial: '+212' },
  { code: 'MZ', name: 'Mozambique',             dial: '+258' },
  { code: 'MM', name: 'Myanmar',                dial: '+95'  },
  { code: 'NA', name: 'Namibia',                dial: '+264' },
  { code: 'NP', name: 'Nepal',                  dial: '+977' },
  { code: 'NL', name: 'Netherlands',            dial: '+31'  },
  { code: 'NZ', name: 'New Zealand',            dial: '+64'  },
  { code: 'NI', name: 'Nicaragua',              dial: '+505' },
  { code: 'NG', name: 'Nigeria',                dial: '+234' },
  { code: 'NO', name: 'Norway',                 dial: '+47'  },
  { code: 'OM', name: 'Oman',                   dial: '+968' },
  { code: 'PK', name: 'Pakistan',               dial: '+92'  },
  { code: 'PA', name: 'Panama',                 dial: '+507' },
  { code: 'PY', name: 'Paraguay',               dial: '+595' },
  { code: 'PE', name: 'Peru',                   dial: '+51'  },
  { code: 'PH', name: 'Philippines',            dial: '+63'  },
  { code: 'PL', name: 'Poland',                 dial: '+48'  },
  { code: 'PT', name: 'Portugal',               dial: '+351' },
  { code: 'QA', name: 'Qatar',                  dial: '+974' },
  { code: 'RO', name: 'Romania',                dial: '+40'  },
  { code: 'RU', name: 'Russia',                 dial: '+7'   },
  { code: 'RW', name: 'Rwanda',                 dial: '+250' },
  { code: 'SA', name: 'Saudi Arabia',           dial: '+966' },
  { code: 'SN', name: 'Senegal',                dial: '+221' },
  { code: 'RS', name: 'Serbia',                 dial: '+381' },
  { code: 'SG', name: 'Singapore',              dial: '+65'  },
  { code: 'SK', name: 'Slovakia',               dial: '+421' },
  { code: 'SI', name: 'Slovenia',               dial: '+386' },
  { code: 'SO', name: 'Somalia',                dial: '+252' },
  { code: 'ZA', name: 'South Africa',           dial: '+27'  },
  { code: 'ES', name: 'Spain',                  dial: '+34'  },
  { code: 'LK', name: 'Sri Lanka',              dial: '+94'  },
  { code: 'SD', name: 'Sudan',                  dial: '+249' },
  { code: 'SE', name: 'Sweden',                 dial: '+46'  },
  { code: 'CH', name: 'Switzerland',            dial: '+41'  },
  { code: 'SY', name: 'Syria',                  dial: '+963' },
  { code: 'TW', name: 'Taiwan',                 dial: '+886' },
  { code: 'TJ', name: 'Tajikistan',             dial: '+992' },
  { code: 'TZ', name: 'Tanzania',               dial: '+255' },
  { code: 'TH', name: 'Thailand',               dial: '+66'  },
  { code: 'TN', name: 'Tunisia',                dial: '+216' },
  { code: 'TR', name: 'Turkey',                 dial: '+90'  },
  { code: 'TM', name: 'Turkmenistan',           dial: '+993' },
  { code: 'UG', name: 'Uganda',                 dial: '+256' },
  { code: 'UA', name: 'Ukraine',                dial: '+380' },
  { code: 'AE', name: 'United Arab Emirates',   dial: '+971' },
  { code: 'GB', name: 'United Kingdom',         dial: '+44'  },
  { code: 'US', name: 'United States',          dial: '+1'   },
  { code: 'UY', name: 'Uruguay',                dial: '+598' },
  { code: 'UZ', name: 'Uzbekistan',             dial: '+998' },
  { code: 'VE', name: 'Venezuela',              dial: '+58'  },
  { code: 'VN', name: 'Vietnam',                dial: '+84'  },
  { code: 'YE', name: 'Yemen',                  dial: '+967' },
  { code: 'ZM', name: 'Zambia',                 dial: '+260' },
  { code: 'ZW', name: 'Zimbabwe',               dial: '+263' },
];

const getFlag = (code) =>
  code.toUpperCase().replace(/./g, (c) =>
    String.fromCodePoint(0x1f1e6 - 65 + c.charCodeAt(0))
  );

// ─── Zod schema ──────────────────────────────────────────────────────────────
const contactSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email:    z.string().email('Please enter a valid email'),
  phone:    z.string()
              .min(4,  'Phone number is required')
              .max(15, 'Phone number is too long')
              .regex(/^\d+$/, 'Only digits allowed'),
  message:  z.string().min(10, 'Message must be at least 10 characters'),
});

// ─── Animations ───────────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.4, delay: i * 0.07, ease: [0.4, 0, 0.2, 1] },
  }),
};

const STATS = [
  { icon: Clock,      label: 'Response time', value: '24 hours'        },
  { icon: Headphones, label: 'Support',        value: 'Mon – Sat'       },
  { icon: Zap,        label: 'Resolution',     value: '95% first reply' },
];

// ─── Country Dropdown ─────────────────────────────────────────────────────────
function CountryDropdown({ selected, onSelect }) {
  const [open,  setOpen]  = useState(false);
  const [query, setQuery] = useState('');
  const ref      = useRef(null);
  const inputRef = useRef(null);

  const filtered = COUNTRIES.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.dial.includes(query)
  );

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (open && inputRef.current) setTimeout(() => inputRef.current?.focus(), 50);
    else setQuery('');
  }, [open]);

  return (
    <div ref={ref} style={{ position: 'relative', flexShrink: 0 }}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '0 12px', height: '100%', minWidth: 94,
          background: 'rgba(245,158,11,0.06)',
          border: 'none', borderRight: '1px solid rgba(255,255,255,0.08)',
          borderRadius: '12px 0 0 12px',
          cursor: 'pointer', color: 'rgba(255,255,255,0.85)',
          fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap',
          transition: 'background 0.2s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(245,158,11,0.12)')}
        onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(245,158,11,0.06)')}
      >
        <span style={{ fontSize: 18, lineHeight: 1 }}>{getFlag(selected.code)}</span>
        <span>{selected.dial}</span>
        <ChevronDown
          size={12}
          style={{
            color: 'rgba(255,255,255,0.35)',
            transition: 'transform 0.2s',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        />
      </button>

      {/* Dropdown panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0,  scale: 1      }}
            exit={{    opacity: 0, y: -8, scale: 0.97   }}
            transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
            style={{
              position: 'absolute', top: 'calc(100% + 6px)', left: 0,
              width: 260, zIndex: 100,
              background: 'rgba(18,18,26,0.98)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: 14,
              boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
              overflow: 'hidden',
              backdropFilter: 'blur(20px)',
            }}
          >
            {/* Search */}
            <div style={{
              padding: '10px 10px 6px',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              display: 'flex', alignItems: 'center', gap: 8,
              background: 'rgba(255,255,255,0.02)',
            }}>
              <Search size={13} style={{ color: 'rgba(255,255,255,0.3)', flexShrink: 0 }} />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search country or code…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{
                  flex: 1, background: 'none', border: 'none', outline: 'none',
                  fontSize: 12, color: 'rgba(255,255,255,0.8)',
                }}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}
                >
                  <X size={12} style={{ color: 'rgba(255,255,255,0.3)' }} />
                </button>
              )}
            </div>

            {/* List */}
            <div style={{ maxHeight: 240, overflowY: 'auto' }}>
              {filtered.length === 0 ? (
                <p style={{
                  padding: 16, textAlign: 'center',
                  fontSize: 12, color: 'rgba(255,255,255,0.25)', margin: 0,
                }}>
                  No countries found
                </p>
              ) : (
                filtered.map((country) => (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => { onSelect(country); setOpen(false); }}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', gap: 10,
                      padding: '9px 14px', border: 'none', cursor: 'pointer', textAlign: 'left',
                      background: selected.code === country.code
                        ? 'rgba(245,158,11,0.1)' : 'transparent',
                      transition: 'background 0.15s',
                    }}
                    onMouseEnter={(e) => {
                      if (selected.code !== country.code)
                        e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        selected.code === country.code ? 'rgba(245,158,11,0.1)' : 'transparent';
                    }}
                  >
                    <span style={{ fontSize: 18, lineHeight: 1, flexShrink: 0 }}>{getFlag(country.code)}</span>
                    <span style={{
                      fontSize: 12, color: 'rgba(255,255,255,0.75)',
                      flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>
                      {country.name}
                    </span>
                    <span style={{
                      fontSize: 11, flexShrink: 0,
                      color: selected.code === country.code ? '#f59e0b' : 'rgba(255,255,255,0.3)',
                    }}>
                      {country.dial}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ContactPage() {
  const [loading,    setLoading]    = useState(false);
  const [success,    setSuccess]    = useState(false);
  const [charCount,  setCharCount]  = useState(0);
  const [country,    setCountry]    = useState(
    COUNTRIES.find((c) => c.code === 'IN') ?? COUNTRIES[0]
  );
  const [phoneFocus, setPhoneFocus] = useState(false);

  const {
    register, handleSubmit, reset, watch,
    formState: { errors },
  } = useForm({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await contactAPI.submit({ ...data, phone: `${country.dial}${data.phone}` });
      toast.success('Inquiry submitted successfully!');
      setSuccess(true);
      reset();
      setCharCount(0);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit inquiry');
    } finally {
      setLoading(false);
    }
  };

  // ── Success screen ────────────────────────────────────────────────────────
  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto max-w-2xl"
      >
        <div style={{
          borderRadius: 20, background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.07)',
          padding: '4rem 2rem',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', textAlign: 'center', gap: '1.25rem',
        }}>
          <motion.div
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'rgba(245,158,11,0.12)',
              border: '1.5px solid rgba(245,158,11,0.4)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <CheckCircle2 size={32} style={{ color: '#f59e0b' }} />
          </motion.div>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, color: 'rgba(255,255,255,0.92)', marginBottom: 8 }}>
              Message received!
            </h2>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.38)', lineHeight: 1.6 }}>
              Our team will get back to you within 24 hours.
            </p>
          </div>
          <button
            onClick={() => setSuccess(false)}
            style={{
              marginTop: 8, padding: '10px 26px', borderRadius: 10,
              background: 'rgba(245,158,11,0.1)',
              border: '1px solid rgba(245,158,11,0.25)',
              color: '#f59e0b', fontSize: 13, fontWeight: 500,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
            }}
          >
            Send another <ArrowRight size={14} />
          </button>
        </div>
      </motion.div>
    );
  }

  // ── Main form ─────────────────────────────────────────────────────────────
  return (
    <motion.div initial="hidden" animate="show" className="mx-auto max-w-2xl space-y-6">

      {/* Page header */}
      <motion.div variants={fadeUp} custom={0}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <div style={{
            padding: '4px 12px', borderRadius: 100,
            background: 'rgba(245,158,11,0.1)',
            border: '1px solid rgba(245,158,11,0.2)',
            fontSize: 11, fontWeight: 600, letterSpacing: '0.08em',
            color: '#f59e0b', textTransform: 'uppercase',
          }}>Support</div>
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: 'rgba(255,255,255,0.95)', marginBottom: 4 }}>
          Contact Us
        </h1>
        <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.35)', lineHeight: 1.6 }}>
          Send us an inquiry and we'll get back to you shortly.
        </p>
      </motion.div>

      {/* Stat strip */}
      <motion.div variants={fadeUp} custom={1}
        style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
        {STATS.map(({ icon: Icon, label, value }) => (
          <div key={label} style={{
            borderRadius: 14, padding: '14px 16px',
            background: 'rgba(255,255,255,0.025)',
            border: '1px solid rgba(255,255,255,0.07)',
            display: 'flex', flexDirection: 'column', gap: 6,
          }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8,
              background: 'rgba(245,158,11,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon size={14} style={{ color: '#f59e0b' }} />
            </div>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', margin: 0, letterSpacing: '0.04em' }}>{label}</p>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.8)', margin: 0 }}>{value}</p>
          </div>
        ))}
      </motion.div>

      {/* Form card */}
      <motion.div variants={fadeUp} custom={2} style={{
        borderRadius: 20,
        background: 'rgba(255,255,255,0.025)',
        border: '1px solid rgba(255,255,255,0.07)',
        overflow: 'hidden',
      }}>
        <div style={{
          height: 3,
          background: 'linear-gradient(90deg,transparent,rgba(245,158,11,0.85) 40%,rgba(251,191,36,0.6) 70%,transparent)',
        }} />

        <div style={{ padding: '1.75rem 1.75rem 2rem' }}>
          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>

            {/* Name + Email */}
            <motion.div variants={fadeUp} custom={3}
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <Input
                label="Full Name"
                placeholder="Enter your full name"
                icon={User}
                error={errors.fullName?.message}
                {...register('fullName')}
              />
              <Input
                label="Email"
                type="email"
                placeholder="Enter your email"
                icon={Mail}
                error={errors.email?.message}
                {...register('email')}
              />
            </motion.div>

            {/* Phone with country code */}
            <motion.div variants={fadeUp} custom={4}>
              <label style={{
                display: 'block', fontSize: 13, fontWeight: 500,
                color: 'rgba(255,255,255,0.45)', marginBottom: 6,
              }}>
                Phone Number
              </label>

              <div style={{
                display: 'flex', alignItems: 'stretch',
                borderRadius: 12, overflow: 'visible',
                border: `1px solid ${
                  errors.phone ? 'rgba(239,68,68,0.5)'
                  : phoneFocus  ? 'rgba(245,158,11,0.5)'
                  : 'rgba(255,255,255,0.09)'
                }`,
                background: 'rgba(255,255,255,0.03)',
                transition: 'border-color 0.2s',
                position: 'relative',
              }}>
                <CountryDropdown selected={country} onSelect={setCountry} />

                <div style={{ flex: 1, display: 'flex', alignItems: 'center', position: 'relative' }}>
                  <Phone size={14} style={{
                    position: 'absolute', left: 12,
                    color: 'rgba(255,255,255,0.25)', pointerEvents: 'none',
                  }} />
                  <input
                    type="tel"
                    inputMode="numeric"
                    placeholder="9876543210"
                    onFocus={() => setPhoneFocus(true)}
                    onBlur={() => setPhoneFocus(false)}
                    style={{
                      flex: 1, background: 'none', border: 'none', outline: 'none',
                      padding: '11px 14px 11px 34px',
                      fontSize: 14, color: 'rgba(255,255,255,0.88)',
                      fontFamily: 'inherit',
                    }}
                    {...register('phone')}
                  />
                  {watch('phone') && (
                    <span style={{
                      position: 'absolute', right: 12,
                      fontSize: 11, color: 'rgba(245,158,11,0.6)',
                      pointerEvents: 'none', whiteSpace: 'nowrap',
                    }}>
                      {country.dial} {watch('phone')}
                    </span>
                  )}
                </div>
              </div>

              {/* Country label + error */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 5 }}>
                <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.25)', margin: 0 }}>
                  {getFlag(country.code)} {country.name} · {country.dial}
                </p>
                {errors.phone && (
                  <p style={{ fontSize: 12, color: 'rgba(239,68,68,0.85)', margin: 0 }}>
                    {errors.phone.message}
                  </p>
                )}
              </div>
            </motion.div>

            {/* Message */}
            <motion.div variants={fadeUp} custom={5} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.45)' }}>Message</label>
              <div style={{ position: 'relative' }}>
                <MessageSquare size={15} style={{
                  position: 'absolute', left: 14, top: 14,
                  color: 'rgba(255,255,255,0.25)', pointerEvents: 'none',
                }} />
                <textarea
                  rows={5}
                  placeholder="Tell us how we can help..."
                  style={{
                    width: '100%', boxSizing: 'border-box', resize: 'none',
                    borderRadius: 12, padding: '12px 14px 12px 42px',
                    background: 'rgba(255,255,255,0.03)',
                    border: `1px solid ${errors.message ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.09)'}`,
                    color: 'rgba(255,255,255,0.88)', fontSize: 14,
                    lineHeight: 1.6, outline: 'none', fontFamily: 'inherit',
                  }}
                  onFocus={(e)  => (e.target.style.border = '1px solid rgba(245,158,11,0.5)')}
                  onBlur={(e)   => (e.target.style.border = `1px solid ${errors.message ? 'rgba(239,68,68,0.5)' : 'rgba(255,255,255,0.09)'}`)}
                  {...register('message', {
                    onChange: (e) => setCharCount(e.target.value.length),
                  })}
                />
                <span style={{
                  position: 'absolute', bottom: 10, right: 14, fontSize: 11,
                  color: charCount >= 10 ? 'rgba(245,158,11,0.6)' : 'rgba(255,255,255,0.2)',
                }}>
                  {charCount} chars
                </span>
              </div>
              {errors.message && (
                <p style={{ fontSize: 12, color: 'rgba(239,68,68,0.85)', margin: 0 }}>
                  {errors.message.message}
                </p>
              )}
            </motion.div>

            {/* Submit */}
            <motion.div variants={fadeUp} custom={6}
              style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '1.25rem' }}>
              <Button
                type="submit"
                loading={loading}
                style={{
                  width: '100%', padding: '13px 20px', borderRadius: 12, border: 'none',
                  background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                  color: '#1a0f00', fontSize: 14, fontWeight: 700,
                  cursor: loading ? 'default' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  boxShadow: '0 4px 20px rgba(245,158,11,0.25)',
                  transition: 'all 0.2s ease', fontFamily: 'inherit', letterSpacing: '0.02em',
                }}
              >
                <Send size={15} />
                Submit Inquiry
              </Button>
              <p style={{
                textAlign: 'center', marginTop: 12,
                fontSize: 12, color: 'rgba(255,255,255,0.2)',
              }}>
                We typically respond within one business day.
              </p>
            </motion.div>

          </form>
        </div>
      </motion.div>
    </motion.div>
  );
}