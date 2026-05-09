import { useState, useEffect, useCallback } from "react";
import {
  BookOpen, Users, ShoppingCart, Package, BarChart3, LogOut, Menu,
  Search, Plus, Edit2, Trash2, Eye, User, Home, Layers, TrendingUp,
  Archive, Bell, Check, X, Hash, Calendar, Filter, ChevronRight,
  AlertCircle, RefreshCw, Shield, BookMarked
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

/* ─── GLOBAL STYLES ─── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%;font-family:'DM Sans',sans-serif;background:#F4EFE6}
::-webkit-scrollbar{width:5px;height:5px}
::-webkit-scrollbar-track{background:#F4EFE6}
::-webkit-scrollbar-thumb{background:#C4860A;border-radius:4px}
.serif{font-family:'Playfair Display',serif}
.overlay{position:fixed;inset:0;background:rgba(27,42,65,0.65);backdrop-filter:blur(4px);z-index:900;display:flex;align-items:center;justify-content:center;padding:20px}
.modal{background:#fff;border-radius:20px;padding:32px;width:100%;max-width:520px;max-height:90vh;overflow-y:auto;box-shadow:0 24px 80px rgba(27,42,65,0.25)}
.modal-wide{max-width:720px}
.nav-link{display:flex;align-items:center;gap:10px;padding:9px 14px;border-radius:10px;cursor:pointer;color:#8BA7C0;font-size:13.5px;font-weight:400;transition:all .18s;margin:1px 10px;white-space:nowrap;border:none;background:none;width:calc(100% - 20px);text-align:left}
.nav-link:hover{background:rgba(196,134,10,.12);color:#E8C060}
.nav-link.active{background:rgba(196,134,10,.18);color:#F0C060;font-weight:500}
.btn{display:inline-flex;align-items:center;gap:6px;padding:8px 16px;border-radius:9px;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-size:13.5px;font-weight:500;transition:all .18s;white-space:nowrap}
.btn:disabled{opacity:.6;cursor:not-allowed}
.btn-gold{background:#C4860A;color:#fff}
.btn-gold:hover:not(:disabled){background:#A8720A;box-shadow:0 4px 14px rgba(196,134,10,.3);transform:translateY(-1px)}
.btn-ghost{background:#F4EFE6;color:#1B2A41;border:1px solid #E0D8C8}
.btn-ghost:hover{background:#EBE5D8}
.btn-danger{background:#DC3545;color:#fff}
.btn-danger:hover{background:#B52C3A}
.btn-sm{padding:5px 11px;font-size:12px;border-radius:7px}
.field{display:flex;flex-direction:column;gap:5px}
.label{font-size:12.5px;font-weight:500;color:#5A4E40}
.input{padding:9px 13px;border:1.5px solid #DDD6C5;border-radius:9px;font-family:'DM Sans',sans-serif;font-size:13.5px;color:#1B2A41;background:#FAFAF8;outline:none;transition:border-color .18s,box-shadow .18s;width:100%}
.input:focus{border-color:#C4860A;background:#fff;box-shadow:0 0 0 3px rgba(196,134,10,.1)}
.input.err{border-color:#DC3545}
.err-msg{font-size:11.5px;color:#DC3545}
.badge{display:inline-flex;align-items:center;padding:3px 10px;border-radius:20px;font-size:11.5px;font-weight:500}
.bg-success{background:#D4EDDA;color:#1A6B30}
.bg-danger{background:#F8D7DA;color:#8C1E2A}
.bg-warn{background:#FFF3CD;color:#6E4E03}
.bg-info{background:#CCE5FF;color:#1A4A80}
.bg-purple{background:#E8E0FF;color:#4A2DAA}
.chip{display:inline-flex;align-items:center;padding:2px 9px;border-radius:20px;font-size:11.5px;font-weight:500;background:#ECE8DE;color:#4A3C28}
.tbl-wrap{overflow-x:auto;border-radius:13px;border:1px solid #E8E0CE}
table{width:100%;border-collapse:collapse}
thead{background:#F5F0E4}
th{padding:11px 15px;text-align:left;font-size:11px;font-weight:600;color:#7A6546;text-transform:uppercase;letter-spacing:.6px;white-space:nowrap}
td{padding:11px 15px;border-top:1px solid #F0EBE0;font-size:13.5px;color:#2D3748}
tr:hover td{background:#FDFBF7}
.card{background:#fff;border-radius:16px;padding:22px;border:1px solid #EEE8DC;box-shadow:0 1px 4px rgba(27,42,65,.05)}
.stat-card{background:#fff;border-radius:16px;padding:18px 20px;display:flex;align-items:center;gap:14px;border:1px solid #EEE8DC;box-shadow:0 1px 4px rgba(27,42,65,.05);transition:transform .2s,box-shadow .2s;cursor:default}
.stat-card:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(27,42,65,.09)}
.search-wrap{display:flex;align-items:center;gap:8px;background:#fff;border:1.5px solid #E0D8C8;border-radius:10px;padding:7px 13px;transition:border-color .18s}
.search-wrap:focus-within{border-color:#C4860A}
.search-wrap input{border:none;outline:none;font-family:'DM Sans',sans-serif;font-size:13.5px;background:transparent;color:#2D3748;width:220px}
.toast{position:fixed;bottom:22px;right:22px;background:#1B2A41;color:#fff;padding:11px 18px;border-radius:11px;display:flex;align-items:center;gap:9px;font-size:13.5px;z-index:9999;box-shadow:0 4px 24px rgba(0,0,0,.25);animation:slideUp .28s ease}
@keyframes slideUp{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}
.inv-card{background:#fff;border-radius:16px;padding:18px;border:1px solid #EEE8DC;position:relative;transition:transform .2s,box-shadow .2s}
.inv-card:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(27,42,65,.09)}
.lot-card{background:#fff;border-radius:16px;padding:20px;text-align:center;border:1px solid #EEE8DC;cursor:default;transition:transform .2s}
.lot-card:hover{transform:translateY(-2px)}
.divider{border:none;border-top:1px solid #F0EBE0;margin:12px 0}
`;

/* ─── CONSTANTS ─── */
const ROLES = { ADMIN: 1, OPERADOR: 2, INVITADO: 3 };
const ROLE_LBL = { 1: "Administrador", 2: "Bibliotecario", 3: "Invitado" };
const TIPO_LBL = { 1: "General", 2: "Especializado", 3: "Técnico" };
const PIE_COLORS = ["#C4860A", "#1B2A41", "#4A7AB5", "#8BA0B4", "#6A9B5A"];

/* ─── SEED DATA ─── */
const SEED_USERS = [
  { id: 1, identificacion: "EMP-001", nombres: "Carlos Andrés López", correo: "admin@cecar.edu.co", contrasena: "123456", rol: 1, estado: true },
  { id: 2, identificacion: "EMP-002", nombres: "María Fernanda García", correo: "operador@cecar.edu.co", contrasena: "123456", rol: 2, estado: true },
  { id: 3, identificacion: "EMP-003", nombres: "Juan Pablo Martínez", correo: "invitado@cecar.edu.co", contrasena: "123456", rol: 3, estado: true },
];
const SEED_LIBROS = [
  { id: 1, nombre: "Cálculo Diferencial e Integral", nivel: "Universitario", tipo: 1, edicion: "3ra", unidades: 45, lote: "LOT-001", valorCompra: 35000, valorVentaPublico: 55000 },
  { id: 2, nombre: "Álgebra Lineal Aplicada", nivel: "Universitario", tipo: 1, edicion: "2da", unidades: 30, lote: "LOT-002", valorCompra: 28000, valorVentaPublico: 45000 },
  { id: 3, nombre: "Física Moderna", nivel: "Postgrado", tipo: 2, edicion: "1ra", unidades: 12, lote: "LOT-001", valorCompra: 60000, valorVentaPublico: 90000 },
  { id: 4, nombre: "Python para Ciencia de Datos", nivel: "Técnico", tipo: 3, edicion: "4ta", unidades: 60, lote: "LOT-003", valorCompra: 25000, valorVentaPublico: 40000 },
  { id: 5, nombre: "Administración Empresarial", nivel: "Universitario", tipo: 1, edicion: "5ta", unidades: 18, lote: "LOT-002", valorCompra: 32000, valorVentaPublico: 50000 },
];
const SEED_CLIENTES = [
  { id: 1, identificacion: "CC-123456", nombres: "Sofía Ramírez Torres", correo: "sofia@gmail.com", celular: "3001234567", fechaNacimiento: "1998-05-15" },
  { id: 2, identificacion: "CC-789012", nombres: "Andrés Felipe Suárez", correo: "andres@gmail.com", celular: "3107654321", fechaNacimiento: "2000-03-22" },
  { id: 3, identificacion: "CC-345678", nombres: "Valentina Castro Ruiz", correo: "vale@gmail.com", celular: "3209876543", fechaNacimiento: "1995-11-08" },
];
const SEED_LOTES = [
  { id: 1, lote: "LOT-001" },
  { id: 2, lote: "LOT-002" },
  { id: 3, lote: "LOT-003" },
];
const SEED_INGRESOS = [
  { id: 1, libro: 1, libroNombre: "Cálculo Diferencial e Integral", unidades: 20, lote: "LOT-001", valorCompra: 35000, valorVentaPublico: 55000, fecha: "2026-04-15" },
  { id: 2, libro: 3, libroNombre: "Física Moderna", unidades: 10, lote: "LOT-001", valorCompra: 60000, valorVentaPublico: 90000, fecha: "2026-04-20" },
  { id: 3, libro: 4, libroNombre: "Python para Ciencia de Datos", unidades: 30, lote: "LOT-003", valorCompra: 25000, valorVentaPublico: 40000, fecha: "2026-05-01" },
];
const SEED_VENTAS = [
  { id: 1, cliente: "CC-123456", clienteNombre: "Sofía Ramírez Torres", comprobante: "VTA-2026-001", fecha: "2026-05-01", observaciones: "Compra semestre A", items: [{ libro: 1, libroNombre: "Cálculo Diferencial e Integral", lote: "LOT-001", cantidad: 2, valorUnitario: 55000 }], total: 110000 },
  { id: 2, cliente: "CC-789012", clienteNombre: "Andrés Felipe Suárez", comprobante: "VTA-2026-002", fecha: "2026-05-03", observaciones: "", items: [{ libro: 2, libroNombre: "Álgebra Lineal Aplicada", lote: "LOT-002", cantidad: 1, valorUnitario: 45000 }, { libro: 4, libroNombre: "Python para Ciencia de Datos", lote: "LOT-003", cantidad: 3, valorUnitario: 40000 }], total: 165000 },
];

let _id = 200;
const uid = () => ++_id;

/* ─── HOOKS ─── */
function useToast() {
  const [toast, setToast] = useState(null);
  const show = useCallback((msg, type = "ok") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  }, []);
  return { toast, show };
}

/* ─── MODAL ─── */
function Modal({ title, onClose, wide, children }) {
  useEffect(() => {
    const esc = e => e.key === "Escape" && onClose();
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [onClose]);
  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={`modal${wide ? " modal-wide" : ""}`}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 className="serif" style={{ fontSize: 21, color: "#1B2A41" }}>{title}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#9AA8B8", padding: 4, borderRadius: 6 }}><X size={19} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ─── TOAST ─── */
function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className="toast">
      {toast.type === "ok" ? <Check size={15} color="#4CAF50" /> : <AlertCircle size={15} color="#F44336" />}
      {toast.msg}
    </div>
  );
}

/* ─── LOGIN ─── */
function LoginPage({ onLogin }) {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!correo.trim()) e.correo = "Campo requerido";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) e.correo = "Formato de correo inválido";
    if (!contrasena) e.contrasena = "Campo requerido";
    else if (contrasena.length < 6) e.contrasena = "Mínimo 6 caracteres";
    return e;
  };

  const handleLogin = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setLoading(true);
    setTimeout(() => {
      const user = SEED_USERS.find(u => u.correo === correo && u.contrasena === contrasena && u.estado);
      if (user) { onLogin(user); }
      else { setErrors({ general: "Credenciales incorrectas o usuario inactivo." }); setLoading(false); }
    }, 700);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", fontFamily: "'DM Sans',sans-serif" }}>
      {/* ── LEFT PANEL ── */}
      <div style={{ flex: 1, background: "#1B2A41", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 60, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", border: "1px solid rgba(196,134,10,.15)", top: -150, left: -150, pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 350, height: 350, borderRadius: "50%", border: "1px solid rgba(196,134,10,.1)", bottom: -100, right: -100, pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 120, height: 120, borderRadius: "50%", background: "rgba(196,134,10,.06)", top: "40%", right: "12%", pointerEvents: "none" }} />
        <div style={{ position: "relative", textAlign: "center", maxWidth: 380 }}>
          <div style={{ width: 78, height: 78, background: "rgba(196,134,10,.18)", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 28px" }}>
            <BookOpen size={38} color="#C4860A" />
          </div>
          <h1 className="serif" style={{ fontSize: 46, fontWeight: 700, color: "#fff", marginBottom: 14, lineHeight: 1.15 }}>
            Biblio<span style={{ color: "#C4860A" }}>CECAR</span>
          </h1>
          <p style={{ color: "#7A9BB8", fontSize: 15.5, lineHeight: 1.65 }}>
            Sistema integral de gestión bibliotecaria para la Corporación Universitaria del Caribe.
          </p>
          <div style={{ marginTop: 48, display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { Icon: BookMarked, text: "Catálogo y gestión de libros" },
              { Icon: Users, text: "Administración de clientes y usuarios" },
              { Icon: TrendingUp, text: "Control de ventas e inventario" },
              { Icon: Shield, text: "Acceso por roles y permisos" },
            ].map(({ Icon, text }) => (
              <div key={text} style={{ display: "flex", alignItems: "center", gap: 12, color: "#8BA7C0" }}>
                <div style={{ width: 34, height: 34, background: "rgba(196,134,10,.1)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={16} color="#C4860A" />
                </div>
                <span style={{ fontSize: 13.5 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div style={{ width: 500, display: "flex", alignItems: "center", justifyContent: "center", padding: 52, background: "#F4EFE6" }}>
        <div style={{ width: "100%" }}>
          <h2 className="serif" style={{ fontSize: 32, color: "#1B2A41", marginBottom: 6 }}>Iniciar sesión</h2>
          <p style={{ color: "#7A6546", marginBottom: 32, fontSize: 14.5 }}>Accede al sistema de gestión bibliotecaria</p>

          <div style={{ background: "#FFF8E6", border: "1px solid #F0C870", borderRadius: 11, padding: "12px 16px", marginBottom: 26, fontSize: 12.5 }}>
            <div style={{ fontWeight: 600, color: "#8B6914", marginBottom: 5 }}>Cuentas de demostración</div>
            <div style={{ color: "#6B5034", lineHeight: 1.8 }}>
              admin@cecar.edu.co / 123456 <span style={{ color: "#C4860A", fontWeight: 500 }}>→ Administrador</span><br />
              operador@cecar.edu.co / 123456 <span style={{ color: "#C4860A", fontWeight: 500 }}>→ Bibliotecario</span><br />
              invitado@cecar.edu.co / 123456 <span style={{ color: "#C4860A", fontWeight: 500 }}>→ Invitado</span>
            </div>
          </div>

          {errors.general && (
            <div style={{ background: "#F8D7DA", border: "1px solid #F5C2C7", borderRadius: 10, padding: "11px 14px", marginBottom: 20, color: "#842029", fontSize: 13.5, display: "flex", gap: 8, alignItems: "center" }}>
              <AlertCircle size={15} /> {errors.general}
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div className="field">
              <label className="label">Correo electrónico</label>
              <input className={`input${errors.correo ? " err" : ""}`} type="email" value={correo} placeholder="usuario@cecar.edu.co"
                onChange={e => { setCorreo(e.target.value); setErrors(p => ({ ...p, correo: "" })); }}
                onKeyDown={e => e.key === "Enter" && handleLogin()} />
              {errors.correo && <span className="err-msg">{errors.correo}</span>}
            </div>
            <div className="field">
              <label className="label">Contraseña</label>
              <input className={`input${errors.contrasena ? " err" : ""}`} type="password" value={contrasena} placeholder="••••••••"
                onChange={e => { setContrasena(e.target.value); setErrors(p => ({ ...p, contrasena: "" })); }}
                onKeyDown={e => e.key === "Enter" && handleLogin()} />
              {errors.contrasena && <span className="err-msg">{errors.contrasena}</span>}
            </div>
            <button className="btn btn-gold" onClick={handleLogin} disabled={loading}
              style={{ justifyContent: "center", padding: "13px 24px", fontSize: 15, marginTop: 4 }}>
              {loading ? <><RefreshCw size={16} className="spin" /> Verificando...</> : "Ingresar al sistema"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── SIDEBAR ─── */
const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", Icon: Home, roles: [1, 2] },
  { key: "usuarios", label: "Usuarios", Icon: Users, roles: [1] },
  { key: "libros", label: "Libros", Icon: BookOpen, roles: [1, 2, 3] },
  { key: "clientes", label: "Clientes", Icon: User, roles: [1, 2] },
  { key: "ingresos", label: "Ingresos", Icon: Archive, roles: [1, 2] },
  { key: "inventario", label: "Inventario", Icon: Layers, roles: [1, 2, 3] },
  { key: "ventas", label: "Ventas", Icon: ShoppingCart, roles: [1, 2] },
  { key: "lotes", label: "Lotes", Icon: Hash, roles: [1, 2] },
  { key: "perfil", label: "Mi Perfil", Icon: User, roles: [1, 2, 3] },
];

function Sidebar({ auth, view, setView, onLogout, open }) {
  const visible = NAV_ITEMS.filter(n => n.roles.includes(auth.rol));
  return (
    <div style={{ position: "fixed", left: 0, top: 0, bottom: 0, width: open ? 252 : 68, background: "#1B2A41", display: "flex", flexDirection: "column", overflow: "hidden", transition: "width .28s ease", zIndex: 200 }}>
      {/* Logo */}
      <div style={{ padding: "18px 14px", borderBottom: "1px solid rgba(255,255,255,.08)", display: "flex", alignItems: "center", gap: 11, minHeight: 66 }}>
        <div style={{ width: 38, height: 38, background: "rgba(196,134,10,.2)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
          <BookOpen size={20} color="#C4860A" />
        </div>
        {open && <span className="serif" style={{ fontSize: 20, fontWeight: 700, color: "#fff", whiteSpace: "nowrap" }}>Biblio<span style={{ color: "#C4860A" }}>CECAR</span></span>}
      </div>
      {/* User info */}
      {open && (
        <div style={{ padding: "14px 18px", borderBottom: "1px solid rgba(255,255,255,.08)" }}>
          <div style={{ width: 34, height: 34, background: "#C4860A", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 7 }}>
            <span style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>{auth.nombres[0]}</span>
          </div>
          <div style={{ color: "#E8DCC8", fontSize: 13, fontWeight: 500, lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{auth.nombres}</div>
          <div style={{ color: "#C4860A", fontSize: 11, marginTop: 3 }}>{ROLE_LBL[auth.rol]}</div>
        </div>
      )}
      {/* Nav */}
      <nav style={{ flex: 1, paddingTop: 10, overflowY: "auto" }}>
        {visible.map(({ key, label, Icon }) => (
          <button key={key} className={`nav-link${view === key ? " active" : ""}`} onClick={() => setView(key)} title={!open ? label : ""}>
            <Icon size={17} style={{ flexShrink: 0 }} />
            {open && <span>{label}</span>}
            {open && view === key && <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#C4860A", marginLeft: "auto" }} />}
          </button>
        ))}
      </nav>
      {/* Logout */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", padding: "10px 0 14px" }}>
        <button className="nav-link" onClick={onLogout} title={!open ? "Cerrar sesión" : ""} style={{ color: "#F87171" }}>
          <LogOut size={17} style={{ flexShrink: 0 }} />
          {open && <span>Cerrar sesión</span>}
        </button>
      </div>
    </div>
  );
}

/* ─── TOPBAR ─── */
const VIEW_TITLES = { dashboard: "Dashboard", usuarios: "Gestión de Usuarios", libros: "Gestión de Libros", clientes: "Gestión de Clientes", ingresos: "Ingresos de Inventario", inventario: "Inventario", ventas: "Gestión de Ventas", lotes: "Gestión de Lotes", perfil: "Mi Perfil" };
function TopBar({ auth, open, setOpen, view }) {
  const today = new Date().toLocaleDateString("es-CO", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  return (
    <div style={{ height: 64, background: "#fff", borderBottom: "1px solid #EEE8DC", display: "flex", alignItems: "center", paddingRight: 24, position: "sticky", top: 0, zIndex: 100, boxShadow: "0 1px 3px rgba(27,42,65,.05)" }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: 64, height: 64, background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#7A6546", flexShrink: 0 }}>
        <Menu size={19} />
      </button>
      <div style={{ flex: 1 }}>
        <span className="serif" style={{ fontSize: 20, fontWeight: 600, color: "#1B2A41" }}>{VIEW_TITLES[view]}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ background: "#F4EFE6", borderRadius: 8, padding: "5px 12px", fontSize: 12.5, color: "#7A6546" }}>{today}</div>
        <div style={{ width: 34, height: 34, background: "#C4860A", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 13.5, fontWeight: 600 }}>{auth.nombres[0]}</div>
      </div>
    </div>
  );
}

/* ─── DASHBOARD ─── */
function Dashboard() {
  const [libros] = useState(SEED_LIBROS);
  const stats = [
    { label: "Total libros", value: libros.length, Icon: BookOpen, color: "#C4860A", bg: "#FFF8E6" },
    { label: "Clientes", value: SEED_CLIENTES.length, Icon: Users, color: "#1B5E8A", bg: "#E3F0FA" },
    { label: "Ventas realizadas", value: SEED_VENTAS.length, Icon: ShoppingCart, color: "#2E7D32", bg: "#E8F5E9" },
    { label: "Unidades en stock", value: libros.reduce((a, b) => a + b.unidades, 0), Icon: Archive, color: "#6A1B9A", bg: "#F3E5F5" },
  ];
  const salesData = [
    { mes: "Ene", ventas: 8 }, { mes: "Feb", ventas: 14 }, { mes: "Mar", ventas: 9 },
    { mes: "Abr", ventas: 17 }, { mes: "May", ventas: 11 },
  ];
  const stockData = libros.map(b => ({ nombre: b.nombre.split(" ").slice(0, 2).join(" "), stock: b.unidades }));
  const tipoData = [
    { name: "Universitario", value: 3 }, { name: "Especializado", value: 1 }, { name: "Técnico", value: 1 },
  ];
  const lowStock = libros.filter(b => b.unidades < 20);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
        {stats.map(s => (
          <div key={s.label} className="stat-card">
            <div style={{ width: 46, height: 46, background: s.bg, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <s.Icon size={22} color={s.color} />
            </div>
            <div>
              <div style={{ fontSize: 27, fontWeight: 700, color: "#1B2A41", lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 12.5, color: "#9AA8B8", marginTop: 3 }}>{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
        <div className="card">
          <h3 className="serif" style={{ fontSize: 17, color: "#1B2A41", marginBottom: 18 }}>Ventas por mes</h3>
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="gv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C4860A" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#C4860A" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F0EBE0" />
              <XAxis dataKey="mes" tick={{ fontSize: 12, fill: "#9AA8B8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#9AA8B8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #EEE8DC", fontFamily: "'DM Sans'" }} />
              <Area type="monotone" dataKey="ventas" stroke="#C4860A" strokeWidth={2.5} fill="url(#gv)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="serif" style={{ fontSize: 17, color: "#1B2A41", marginBottom: 18 }}>Libros por tipo</h3>
          <ResponsiveContainer width="100%" height={210}>
            <PieChart>
              <Pie data={tipoData} cx="50%" cy="50%" innerRadius={52} outerRadius={78} paddingAngle={4} dataKey="value">
                {tipoData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #EEE8DC", fontFamily: "'DM Sans'" }} />
              <Legend iconType="circle" iconSize={9} wrapperStyle={{ fontSize: 12, fontFamily: "'DM Sans'" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Stock chart */}
      <div className="card">
        <h3 className="serif" style={{ fontSize: 17, color: "#1B2A41", marginBottom: 18 }}>Stock por libro</h3>
        <ResponsiveContainer width="100%" height={190}>
          <BarChart data={stockData} barSize={34}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F0EBE0" />
            <XAxis dataKey="nombre" tick={{ fontSize: 11.5, fill: "#9AA8B8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11.5, fill: "#9AA8B8" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #EEE8DC", fontFamily: "'DM Sans'" }} />
            <Bar dataKey="stock" fill="#1B2A41" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Bottom row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div className="card">
          <h3 className="serif" style={{ fontSize: 17, color: "#1B2A41", marginBottom: 14 }}>Últimas ventas</h3>
          {SEED_VENTAS.map(v => (
            <div key={v.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid #F5F0E4" }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 500, color: "#1B2A41" }}>{v.comprobante}</div>
                <div style={{ fontSize: 12, color: "#9AA8B8" }}>{v.clienteNombre}</div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#C4860A" }}>${v.total.toLocaleString()}</div>
            </div>
          ))}
        </div>
        <div className="card">
          <h3 className="serif" style={{ fontSize: 17, color: "#1B2A41", marginBottom: 14 }}>⚠ Libros con bajo stock</h3>
          {lowStock.length === 0 && <div style={{ color: "#9AA8B8", fontSize: 13.5 }}>Todos los libros tienen stock suficiente.</div>}
          {lowStock.map(b => (
            <div key={b.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid #F5F0E4" }}>
              <div style={{ fontSize: 13.5, color: "#1B2A41", maxWidth: 220, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{b.nombre}</div>
              <span className="badge bg-danger">{b.unidades} uds</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── USERS VIEW ─── */
function UsersView() {
  const [users, setUsers] = useState(SEED_USERS);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const { toast, show } = useToast();

  const filtered = users.filter(u =>
    u.nombres.toLowerCase().includes(search.toLowerCase()) ||
    ROLE_LBL[u.rol].toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => { setForm({ identificacion: "", nombres: "", correo: "", contrasena: "", rol: 1, estado: true }); setErrors({}); setModal("create"); };
  const openEdit = u => { setForm({ ...u }); setErrors({}); setModal(u); };

  const validate = () => {
    const e = {};
    if (!form.nombres.trim()) e.nombres = "Requerido";
    if (!form.correo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo)) e.correo = "Correo inválido";
    if (modal === "create" && (!form.contrasena || form.contrasena.length < 6)) e.contrasena = "Mínimo 6 caracteres";
    return e;
  };

  const save = () => {
    const e = validate(); if (Object.keys(e).length) { setErrors(e); return; }
    if (modal === "create") { setUsers(p => [...p, { ...form, id: uid() }]); show("Usuario creado exitosamente"); }
    else { setUsers(p => p.map(u => u.id === form.id ? form : u)); show("Usuario actualizado"); }
    setModal(null);
  };

  const toggleStatus = id => {
    setUsers(p => p.map(u => u.id === id ? { ...u, estado: !u.estado } : u));
    show("Estado del usuario actualizado");
  };

  return (
    <div>
      <Toast toast={toast} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div className="search-wrap"><Search size={15} color="#9AA8B8" /><input placeholder="Buscar por nombre o rol..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <button className="btn btn-gold" onClick={openCreate}><Plus size={15} /> Nuevo usuario</button>
      </div>
      <div className="tbl-wrap">
        <table>
          <thead>
            <tr><th>Identificación</th><th>Nombre completo</th><th>Correo</th><th>Rol</th><th>Estado</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            {filtered.map(u => (
              <tr key={u.id}>
                <td><span className="chip">{u.identificacion}</span></td>
                <td style={{ fontWeight: 500 }}>{u.nombres}</td>
                <td style={{ color: "#7A6546" }}>{u.correo}</td>
                <td><span className={`badge ${u.rol === 1 ? "bg-warn" : u.rol === 2 ? "bg-info" : "bg-purple"}`}>{ROLE_LBL[u.rol]}</span></td>
                <td><span className={`badge ${u.estado ? "bg-success" : "bg-danger"}`}>{u.estado ? "Activo" : "Inactivo"}</span></td>
                <td>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="btn btn-ghost btn-sm" onClick={() => openEdit(u)}><Edit2 size={13} /></button>
                    <button className="btn btn-sm" onClick={() => toggleStatus(u.id)}
                      style={{ background: u.estado ? "#FFF3CD" : "#D4EDDA", color: u.estado ? "#6E4E03" : "#1A6B30" }}>
                      {u.estado ? "Desactivar" : "Activar"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={6} style={{ textAlign: "center", color: "#9AA8B8", padding: 32 }}>Sin resultados</td></tr>}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal title={modal === "create" ? "Nuevo usuario" : "Editar usuario"} onClose={() => setModal(null)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
            <div className="field">
              <label className="label">Identificación</label>
              <input className="input" value={form.identificacion || ""} onChange={e => setForm(p => ({ ...p, identificacion: e.target.value }))} placeholder="EMP-001" />
            </div>
            <div className="field">
              <label className="label">Nombre completo *</label>
              <input className={`input${errors.nombres ? " err" : ""}`} value={form.nombres || ""} onChange={e => { setForm(p => ({ ...p, nombres: e.target.value })); setErrors(p => ({ ...p, nombres: "" })); }} />
              {errors.nombres && <span className="err-msg">{errors.nombres}</span>}
            </div>
            <div className="field">
              <label className="label">Correo electrónico *</label>
              <input className={`input${errors.correo ? " err" : ""}`} type="email" value={form.correo || ""} onChange={e => { setForm(p => ({ ...p, correo: e.target.value })); setErrors(p => ({ ...p, correo: "" })); }} />
              {errors.correo && <span className="err-msg">{errors.correo}</span>}
            </div>
            {modal === "create" && (
              <div className="field">
                <label className="label">Contraseña *</label>
                <input className={`input${errors.contrasena ? " err" : ""}`} type="password" value={form.contrasena || ""} onChange={e => { setForm(p => ({ ...p, contrasena: e.target.value })); setErrors(p => ({ ...p, contrasena: "" })); }} />
                {errors.contrasena && <span className="err-msg">{errors.contrasena}</span>}
              </div>
            )}
            <div className="field">
              <label className="label">Rol</label>
              <select className="input" value={form.rol || 1} onChange={e => setForm(p => ({ ...p, rol: Number(e.target.value) }))}>
                <option value={1}>Administrador</option>
                <option value={2}>Bibliotecario</option>
                <option value={3}>Invitado</option>
              </select>
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 6 }}>
              <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancelar</button>
              <button className="btn btn-gold" onClick={save}>Guardar</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ─── BOOKS VIEW ─── */
function BooksView({ auth }) {
  const [books, setBooks] = useState(SEED_LIBROS);
  const [lotes] = useState(SEED_LOTES);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [detail, setDetail] = useState(null);
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const { toast, show } = useToast();
  const canEdit = auth.rol !== ROLES.INVITADO;

  const filtered = books.filter(b =>
    b.nombre.toLowerCase().includes(search.toLowerCase()) ||
    b.nivel.toLowerCase().includes(search.toLowerCase()) ||
    b.edicion.toLowerCase().includes(search.toLowerCase())
  );

  const blank = { nombre: "", nivel: "", tipo: 1, edicion: "", unidades: 0, lote: "", valorCompra: 0, valorVentaPublico: 0 };
  const openCreate = () => { setForm(blank); setErrors({}); setModal("create"); };
  const openEdit = b => { setForm({ ...b }); setErrors({}); setModal(b); };

  const validate = () => {
    const e = {};
    if (!form.nombre.trim()) e.nombre = "Requerido";
    if (!form.nivel.trim()) e.nivel = "Requerido";
    if (!form.edicion.trim()) e.edicion = "Requerido";
    if (Number(form.unidades) < 0) e.unidades = "Valor inválido";
    if (Number(form.valorCompra) < 0) e.valorCompra = "Valor inválido";
    if (Number(form.valorVentaPublico) < 0) e.valorVentaPublico = "Valor inválido";
    return e;
  };

  const save = () => {
    const e = validate(); if (Object.keys(e).length) { setErrors(e); return; }
    const data = { ...form, unidades: Number(form.unidades), tipo: Number(form.tipo), valorCompra: Number(form.valorCompra), valorVentaPublico: Number(form.valorVentaPublico) };
    if (modal === "create") { setBooks(p => [...p, { ...data, id: uid() }]); show("Libro registrado exitosamente"); }
    else { setBooks(p => p.map(b => b.id === data.id ? data : b)); show("Libro actualizado"); }
    setModal(null);
  };

  const F = (key, label, opts = {}) => (
    <div className="field">
      <label className="label">{label}</label>
      {opts.type === "select" ? (
        <select className="input" value={form[key] ?? ""} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}>
          {opts.options.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
        </select>
      ) : (
        <input className={`input${errors[key] ? " err" : ""}`} type={opts.type || "text"} value={form[key] ?? ""} placeholder={opts.ph}
          onChange={e => { setForm(p => ({ ...p, [key]: e.target.value })); setErrors(p => ({ ...p, [key]: "" })); }} />
      )}
      {errors[key] && <span className="err-msg">{errors[key]}</span>}
    </div>
  );

  return (
    <div>
      <Toast toast={toast} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div className="search-wrap"><Search size={15} color="#9AA8B8" /><input placeholder="Buscar por nombre, nivel o edición..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        {canEdit && <button className="btn btn-gold" onClick={openCreate}><Plus size={15} /> Nuevo libro</button>}
      </div>
      <div className="tbl-wrap">
        <table>
          <thead><tr><th>Nombre</th><th>Nivel</th><th>Tipo</th><th>Edición</th><th>Lote</th><th>Stock</th><th>Precio venta</th><th>Acciones</th></tr></thead>
          <tbody>
            {filtered.map(b => (
              <tr key={b.id}>
                <td style={{ fontWeight: 500, maxWidth: 200 }}>{b.nombre}</td>
                <td><span className="chip">{b.nivel}</span></td>
                <td style={{ color: "#7A6546" }}>{TIPO_LBL[b.tipo]}</td>
                <td>{b.edicion}</td>
                <td><span className="chip">{b.lote}</span></td>
                <td><span className={`badge ${b.unidades < 20 ? "bg-danger" : b.unidades < 40 ? "bg-warn" : "bg-success"}`}>{b.unidades} uds</span></td>
                <td style={{ fontWeight: 500 }}>${b.valorVentaPublico.toLocaleString()}</td>
                <td>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="btn btn-ghost btn-sm" title="Ver detalle" onClick={() => setDetail(b)}><Eye size={13} /></button>
                    {canEdit && <button className="btn btn-ghost btn-sm" title="Editar" onClick={() => openEdit(b)}><Edit2 size={13} /></button>}
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={8} style={{ textAlign: "center", color: "#9AA8B8", padding: 32 }}>Sin resultados</td></tr>}
          </tbody>
        </table>
      </div>

      {detail && (
        <Modal title="Detalle del libro" onClose={() => setDetail(null)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {[["Nombre", detail.nombre], ["Nivel", detail.nivel], ["Tipo", TIPO_LBL[detail.tipo]], ["Edición", detail.edicion], ["Lote", detail.lote], ["Unidades en stock", detail.unidades], ["Valor de compra", `$${detail.valorCompra.toLocaleString()}`], ["Valor de venta", `$${detail.valorVentaPublico.toLocaleString()}`]].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: "1px solid #F5F0E4" }}>
                <span style={{ color: "#7A6546", fontSize: 13 }}>{k}</span>
                <span style={{ fontWeight: 500, fontSize: 13.5 }}>{v}</span>
              </div>
            ))}
          </div>
        </Modal>
      )}

      {modal && (
        <Modal title={modal === "create" ? "Nuevo libro" : "Editar libro"} onClose={() => setModal(null)} wide>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div style={{ gridColumn: "1/-1" }}>{F("nombre", "Nombre *", { ph: "Ej. Cálculo Diferencial" })}</div>
            {F("nivel", "Nivel *", { ph: "Universitario" })}
            {F("tipo", "Tipo", { type: "select", options: [{ v: 1, l: "General" }, { v: 2, l: "Especializado" }, { v: 3, l: "Técnico" }] })}
            {F("edicion", "Edición *", { ph: "1ra" })}
            {F("lote", "Lote", { type: "select", options: [{ v: "", l: "Seleccionar..." }, ...lotes.map(l => ({ v: l.lote, l: l.lote }))] })}
            {F("unidades", "Unidades", { type: "number" })}
            {F("valorCompra", "Valor de compra ($)", { type: "number" })}
            {F("valorVentaPublico", "Valor venta público ($)", { type: "number" })}
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 20 }}>
            <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancelar</button>
            <button className="btn btn-gold" onClick={save}>Guardar libro</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ─── CLIENTS VIEW ─── */
function ClientsView() {
  const [clients, setClients] = useState(SEED_CLIENTES);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const { toast, show } = useToast();

  const filtered = clients.filter(c =>
    c.nombres.toLowerCase().includes(search.toLowerCase()) ||
    c.identificacion.toLowerCase().includes(search.toLowerCase())
  );

  const blank = { identificacion: "", nombres: "", correo: "", celular: "", fechaNacimiento: "" };
  const openCreate = () => { setForm(blank); setErrors({}); setModal("create"); };
  const openEdit = c => { setForm({ ...c }); setErrors({}); setModal(c); };

  const validate = () => {
    const e = {};
    if (!form.identificacion.trim()) e.identificacion = "Requerido";
    if (!form.nombres.trim()) e.nombres = "Requerido";
    if (!form.correo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo)) e.correo = "Correo inválido";
    if (!form.celular.trim()) e.celular = "Requerido";
    return e;
  };

  const save = () => {
    const e = validate(); if (Object.keys(e).length) { setErrors(e); return; }
    if (modal === "create") { setClients(p => [...p, { ...form, id: uid() }]); show("Cliente registrado"); }
    else { setClients(p => p.map(c => c.id === form.id ? form : c)); show("Cliente actualizado"); }
    setModal(null);
  };

  const fields = [
    { key: "identificacion", label: "Identificación *", ph: "CC-123456" },
    { key: "nombres", label: "Nombre completo *" },
    { key: "correo", label: "Correo electrónico *", type: "email" },
    { key: "celular", label: "Celular *", ph: "300 000 0000" },
    { key: "fechaNacimiento", label: "Fecha de nacimiento", type: "date" },
  ];

  return (
    <div>
      <Toast toast={toast} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div className="search-wrap"><Search size={15} color="#9AA8B8" /><input placeholder="Buscar por nombre o identificación..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <button className="btn btn-gold" onClick={openCreate}><Plus size={15} /> Nuevo cliente</button>
      </div>
      <div className="tbl-wrap">
        <table>
          <thead><tr><th>Identificación</th><th>Nombre</th><th>Correo</th><th>Celular</th><th>F. Nacimiento</th><th>Acciones</th></tr></thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id}>
                <td><span className="chip">{c.identificacion}</span></td>
                <td style={{ fontWeight: 500 }}>{c.nombres}</td>
                <td>{c.correo}</td>
                <td>{c.celular}</td>
                <td>{c.fechaNacimiento}</td>
                <td><button className="btn btn-ghost btn-sm" onClick={() => openEdit(c)}><Edit2 size={13} /></button></td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={6} style={{ textAlign: "center", color: "#9AA8B8", padding: 32 }}>Sin resultados</td></tr>}
          </tbody>
        </table>
      </div>

      {modal && (
        <Modal title={modal === "create" ? "Nuevo cliente" : "Editar cliente"} onClose={() => setModal(null)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {fields.map(f => (
              <div key={f.key} className="field">
                <label className="label">{f.label}</label>
                <input className={`input${errors[f.key] ? " err" : ""}`} type={f.type || "text"} value={form[f.key] || ""} placeholder={f.ph}
                  onChange={e => { setForm(p => ({ ...p, [f.key]: e.target.value })); setErrors(p => ({ ...p, [f.key]: "" })); }} />
                {errors[f.key] && <span className="err-msg">{errors[f.key]}</span>}
              </div>
            ))}
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 6 }}>
              <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancelar</button>
              <button className="btn btn-gold" onClick={save}>Guardar</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ─── INGRESOS VIEW ─── */
function IngresosView() {
  const [ingresos, setIngresos] = useState(SEED_INGRESOS);
  const [books] = useState(SEED_LIBROS);
  const [lotes] = useState(SEED_LOTES);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [detail, setDetail] = useState(null);
  const [form, setForm] = useState({});
  const [errors, setErrors] = useState({});
  const { toast, show } = useToast();

  const filtered = ingresos.filter(i =>
    i.libroNombre.toLowerCase().includes(search.toLowerCase()) ||
    i.lote.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => {
    setForm({ libro: "", unidades: "", lote: "", valorCompra: "", valorVentaPublico: "", fecha: new Date().toISOString().split("T")[0] });
    setErrors({}); setModal(true);
  };

  const validate = () => {
    const e = {};
    if (!form.libro) e.libro = "Requerido";
    if (!form.lote) e.lote = "Requerido";
    if (!form.unidades || Number(form.unidades) <= 0) e.unidades = "Debe ser mayor a 0";
    return e;
  };

  const save = () => {
    const e = validate(); if (Object.keys(e).length) { setErrors(e); return; }
    const libro = books.find(b => b.id === Number(form.libro));
    setIngresos(p => [...p, { ...form, id: uid(), libro: Number(form.libro), unidades: Number(form.unidades), valorCompra: Number(form.valorCompra), valorVentaPublico: Number(form.valorVentaPublico), libroNombre: libro?.nombre || "" }]);
    show("Ingreso registrado correctamente");
    setModal(false);
  };

  return (
    <div>
      <Toast toast={toast} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div className="search-wrap"><Search size={15} color="#9AA8B8" /><input placeholder="Buscar por libro o lote..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <button className="btn btn-gold" onClick={openCreate}><Plus size={15} /> Registrar ingreso</button>
      </div>
      <div className="tbl-wrap">
        <table>
          <thead><tr><th>Fecha</th><th>Libro</th><th>Lote</th><th>Unidades</th><th>Valor compra</th><th>Valor venta</th><th>Detalle</th></tr></thead>
          <tbody>
            {filtered.map(i => (
              <tr key={i.id}>
                <td>{i.fecha}</td>
                <td style={{ fontWeight: 500 }}>{i.libroNombre}</td>
                <td><span className="chip">{i.lote}</span></td>
                <td><span className="badge bg-info">{i.unidades}</span></td>
                <td>${Number(i.valorCompra).toLocaleString()}</td>
                <td>${Number(i.valorVentaPublico).toLocaleString()}</td>
                <td><button className="btn btn-ghost btn-sm" onClick={() => setDetail(i)}><Eye size={13} /></button></td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={7} style={{ textAlign: "center", color: "#9AA8B8", padding: 32 }}>Sin resultados</td></tr>}
          </tbody>
        </table>
      </div>

      {detail && (
        <Modal title="Detalle del ingreso" onClose={() => setDetail(null)}>
          {[["Fecha", detail.fecha], ["Libro", detail.libroNombre], ["Lote", detail.lote], ["Unidades ingresadas", detail.unidades], ["Valor de compra", `$${Number(detail.valorCompra).toLocaleString()}`], ["Valor venta público", `$${Number(detail.valorVentaPublico).toLocaleString()}`]].map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: "1px solid #F5F0E4" }}>
              <span style={{ color: "#7A6546", fontSize: 13 }}>{k}</span>
              <span style={{ fontWeight: 500, fontSize: 13.5 }}>{v}</span>
            </div>
          ))}
        </Modal>
      )}

      {modal && (
        <Modal title="Registrar ingreso de inventario" onClose={() => setModal(false)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="field">
              <label className="label">Libro *</label>
              <select className={`input${errors.libro ? " err" : ""}`} value={form.libro} onChange={e => { setForm(p => ({ ...p, libro: e.target.value })); setErrors(p => ({ ...p, libro: "" })); }}>
                <option value="">Seleccionar libro...</option>
                {books.map(b => <option key={b.id} value={b.id}>{b.nombre}</option>)}
              </select>
              {errors.libro && <span className="err-msg">{errors.libro}</span>}
            </div>
            <div className="field">
              <label className="label">Lote *</label>
              <select className={`input${errors.lote ? " err" : ""}`} value={form.lote} onChange={e => { setForm(p => ({ ...p, lote: e.target.value })); setErrors(p => ({ ...p, lote: "" })); }}>
                <option value="">Seleccionar lote...</option>
                {lotes.map(l => <option key={l.id} value={l.lote}>{l.lote}</option>)}
              </select>
              {errors.lote && <span className="err-msg">{errors.lote}</span>}
            </div>
            <div className="field">
              <label className="label">Unidades *</label>
              <input className={`input${errors.unidades ? " err" : ""}`} type="number" min="1" value={form.unidades} onChange={e => { setForm(p => ({ ...p, unidades: e.target.value })); setErrors(p => ({ ...p, unidades: "" })); }} />
              {errors.unidades && <span className="err-msg">{errors.unidades}</span>}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div className="field">
                <label className="label">Valor compra ($)</label>
                <input className="input" type="number" min="0" value={form.valorCompra} onChange={e => setForm(p => ({ ...p, valorCompra: e.target.value }))} />
              </div>
              <div className="field">
                <label className="label">Valor venta ($)</label>
                <input className="input" type="number" min="0" value={form.valorVentaPublico} onChange={e => setForm(p => ({ ...p, valorVentaPublico: e.target.value }))} />
              </div>
            </div>
            <div className="field">
              <label className="label">Fecha</label>
              <input className="input" type="date" value={form.fecha} onChange={e => setForm(p => ({ ...p, fecha: e.target.value }))} />
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 6 }}>
              <button className="btn btn-ghost" onClick={() => setModal(false)}>Cancelar</button>
              <button className="btn btn-gold" onClick={save}>Registrar ingreso</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ─── INVENTORY VIEW ─── */
function InventarioView() {
  const [books] = useState(SEED_LIBROS);
  const [lotes] = useState(SEED_LOTES);
  const [filterLote, setFilterLote] = useState("");

  const filtered = books.filter(b => !filterLote || b.lote === filterLote);
  const totalStock = filtered.reduce((a, b) => a + b.unidades, 0);

  return (
    <div>
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Filter size={15} color="#9AA8B8" />
          <select className="input" style={{ width: "auto" }} value={filterLote} onChange={e => setFilterLote(e.target.value)}>
            <option value="">Todos los lotes</option>
            {lotes.map(l => <option key={l.id} value={l.lote}>{l.lote}</option>)}
          </select>
        </div>
        <div style={{ background: "#E8F5E9", color: "#1A6B30", padding: "6px 14px", borderRadius: 9, fontSize: 13.5, fontWeight: 500 }}>
          Stock total: <strong>{totalStock}</strong> unidades
        </div>
        <div style={{ background: "#FFF3CD", color: "#6E4E03", padding: "6px 14px", borderRadius: 9, fontSize: 13.5, fontWeight: 500 }}>
          {filtered.filter(b => b.unidades < 20).length} libro(s) con bajo stock
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
        {filtered.map(b => (
          <div key={b.id} className="inv-card">
            <div style={{ position: "absolute", top: 14, right: 14 }}>
              <span className={`badge ${b.unidades < 20 ? "bg-danger" : b.unidades < 40 ? "bg-warn" : "bg-success"}`}>
                {b.unidades < 20 ? "Bajo" : b.unidades < 40 ? "Medio" : "Óptimo"}
              </span>
            </div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: 11.5, color: "#9AA8B8", marginBottom: 3 }}>{b.lote}</div>
              <div style={{ fontWeight: 600, color: "#1B2A41", fontSize: 14.5, lineHeight: 1.35, paddingRight: 70 }}>{b.nombre}</div>
              <div style={{ color: "#7A6546", fontSize: 12.5, marginTop: 4 }}>{b.nivel} · Edición {b.edicion}</div>
            </div>
            <hr className="divider" />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <div>
                <div style={{ fontSize: 30, fontWeight: 700, color: "#1B2A41", lineHeight: 1 }}>{b.unidades}</div>
                <div style={{ fontSize: 11.5, color: "#9AA8B8" }}>unidades disponibles</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: "#C4860A" }}>${b.valorVentaPublico.toLocaleString()}</div>
                <div style={{ fontSize: 11.5, color: "#9AA8B8" }}>precio venta</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", color: "#9AA8B8", padding: "48px 0", fontSize: 14 }}>
          No hay libros para el lote seleccionado.
        </div>
      )}
    </div>
  );
}

/* ─── SALES VIEW ─── */
function VentasView() {
  const [ventas, setVentas] = useState(SEED_VENTAS);
  const [books] = useState(SEED_LIBROS);
  const [clients] = useState(SEED_CLIENTES);
  const [lotes] = useState(SEED_LOTES);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [detail, setDetail] = useState(null);
  const [form, setForm] = useState({ cliente: "", comprobante: "", observaciones: "", items: [{ libro: "", lote: "", cantidad: 1 }] });
  const [errors, setErrors] = useState({});
  const { toast, show } = useToast();

  const filtered = ventas.filter(v =>
    v.clienteNombre.toLowerCase().includes(search.toLowerCase()) ||
    v.comprobante.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => {
    setForm({ cliente: "", comprobante: `VTA-${new Date().getFullYear()}-${String(ventas.length + 1).padStart(3, "0")}`, observaciones: "", items: [{ libro: "", lote: "", cantidad: 1 }] });
    setErrors({}); setModal(true);
  };

  const updateItem = (i, key, val) => setForm(p => ({ ...p, items: p.items.map((it, idx) => idx === i ? { ...it, [key]: val } : it) }));
  const addItem = () => setForm(p => ({ ...p, items: [...p.items, { libro: "", lote: "", cantidad: 1 }] }));
  const removeItem = i => setForm(p => ({ ...p, items: p.items.filter((_, idx) => idx !== i) }));

  const calcTotal = () => form.items.reduce((acc, it) => {
    const b = books.find(b => b.id === Number(it.libro));
    return acc + (b?.valorVentaPublico || 0) * (Number(it.cantidad) || 0);
  }, 0);

  const validate = () => {
    const e = {};
    if (!form.cliente) e.cliente = "Requerido";
    if (!form.comprobante.trim()) e.comprobante = "Requerido";
    if (form.items.some(it => !it.libro || !it.lote || Number(it.cantidad) <= 0)) e.items = "Todos los ítems deben estar completos";
    return e;
  };

  const save = () => {
    const e = validate(); if (Object.keys(e).length) { setErrors(e); return; }
    const cliente = clients.find(c => c.identificacion === form.cliente);
    const items = form.items.map(it => {
      const b = books.find(bk => bk.id === Number(it.libro));
      return { ...it, libro: Number(it.libro), libroNombre: b?.nombre || "", valorUnitario: b?.valorVentaPublico || 0, cantidad: Number(it.cantidad) };
    });
    setVentas(p => [...p, { ...form, id: uid(), clienteNombre: cliente?.nombres || form.cliente, items, total: calcTotal(), fecha: new Date().toISOString().split("T")[0] }]);
    show("Venta registrada exitosamente");
    setModal(false);
  };

  return (
    <div>
      <Toast toast={toast} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div className="search-wrap"><Search size={15} color="#9AA8B8" /><input placeholder="Buscar por comprobante o cliente..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <button className="btn btn-gold" onClick={openCreate}><Plus size={15} /> Nueva venta</button>
      </div>
      <div className="tbl-wrap">
        <table>
          <thead><tr><th>Comprobante</th><th>Fecha</th><th>Cliente</th><th>Ítems</th><th>Total</th><th>Acciones</th></tr></thead>
          <tbody>
            {filtered.map(v => (
              <tr key={v.id}>
                <td><span className="chip">{v.comprobante}</span></td>
                <td>{v.fecha}</td>
                <td style={{ fontWeight: 500 }}>{v.clienteNombre}</td>
                <td><span className="badge bg-info">{v.items.length} libro(s)</span></td>
                <td style={{ fontWeight: 600, color: "#C4860A" }}>${v.total.toLocaleString()}</td>
                <td><button className="btn btn-ghost btn-sm" onClick={() => setDetail(v)}><Eye size={13} /></button></td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={6} style={{ textAlign: "center", color: "#9AA8B8", padding: 32 }}>Sin resultados</td></tr>}
          </tbody>
        </table>
      </div>

      {detail && (
        <Modal title={`Venta · ${detail.comprobante}`} onClose={() => setDetail(null)} wide>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, marginBottom: 20 }}>
            {[["Cliente", detail.clienteNombre], ["Fecha", detail.fecha], ["Comprobante", detail.comprobante], ["Total", `$${detail.total.toLocaleString()}`]].map(([k, v]) => (
              <div key={k} style={{ padding: "8px 0", borderBottom: "1px solid #F5F0E4" }}>
                <div style={{ fontSize: 11.5, color: "#9AA8B8" }}>{k}</div>
                <div style={{ fontWeight: 500, fontSize: 14, color: "#1B2A41" }}>{v}</div>
              </div>
            ))}
          </div>
          {detail.observaciones && <div style={{ background: "#F4EFE6", borderRadius: 9, padding: "10px 14px", marginBottom: 16, fontSize: 13, color: "#7A6546" }}>{detail.observaciones}</div>}
          <div className="tbl-wrap">
            <table>
              <thead><tr><th>Libro</th><th>Lote</th><th>Cantidad</th><th>Valor unit.</th><th>Subtotal</th></tr></thead>
              <tbody>
                {detail.items.map((it, i) => (
                  <tr key={i}>
                    <td>{it.libroNombre}</td>
                    <td><span className="chip">{it.lote}</span></td>
                    <td>{it.cantidad}</td>
                    <td>${it.valorUnitario?.toLocaleString()}</td>
                    <td style={{ fontWeight: 600 }}>${(it.cantidad * it.valorUnitario).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Modal>
      )}

      {modal && (
        <Modal title="Registrar nueva venta" onClose={() => setModal(false)} wide>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
            <div className="field">
              <label className="label">Cliente *</label>
              <select className={`input${errors.cliente ? " err" : ""}`} value={form.cliente} onChange={e => { setForm(p => ({ ...p, cliente: e.target.value })); setErrors(p => ({ ...p, cliente: "" })); }}>
                <option value="">Seleccionar cliente...</option>
                {clients.map(c => <option key={c.id} value={c.identificacion}>{c.nombres}</option>)}
              </select>
              {errors.cliente && <span className="err-msg">{errors.cliente}</span>}
            </div>
            <div className="field">
              <label className="label">N° Comprobante *</label>
              <input className={`input${errors.comprobante ? " err" : ""}`} value={form.comprobante} onChange={e => { setForm(p => ({ ...p, comprobante: e.target.value })); setErrors(p => ({ ...p, comprobante: "" })); }} />
              {errors.comprobante && <span className="err-msg">{errors.comprobante}</span>}
            </div>
            <div className="field" style={{ gridColumn: "1/-1" }}>
              <label className="label">Observaciones</label>
              <input className="input" value={form.observaciones} onChange={e => setForm(p => ({ ...p, observaciones: e.target.value }))} placeholder="Información adicional de la venta..." />
            </div>
          </div>

          <div style={{ marginBottom: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span className="label">Ítems de venta</span>
              <button className="btn btn-ghost btn-sm" onClick={addItem}><Plus size={13} /> Agregar libro</button>
            </div>
            {errors.items && <div className="err-msg" style={{ marginBottom: 8 }}>{errors.items}</div>}
            {form.items.map((item, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 80px auto", gap: 8, marginBottom: 8, alignItems: "center" }}>
                <select className="input" value={item.libro} onChange={e => updateItem(i, "libro", e.target.value)}>
                  <option value="">Libro...</option>
                  {books.map(b => <option key={b.id} value={b.id}>{b.nombre}</option>)}
                </select>
                <select className="input" value={item.lote} onChange={e => updateItem(i, "lote", e.target.value)}>
                  <option value="">Lote...</option>
                  {lotes.map(l => <option key={l.id} value={l.lote}>{l.lote}</option>)}
                </select>
                <input className="input" type="number" min="1" value={item.cantidad} onChange={e => updateItem(i, "cantidad", e.target.value)} />
                {form.items.length > 1 && (
                  <button className="btn btn-danger btn-sm" onClick={() => removeItem(i)} style={{ padding: "6px 10px" }}><X size={13} /></button>
                )}
              </div>
            ))}
            <div style={{ textAlign: "right", marginTop: 12, fontWeight: 700, color: "#C4860A", fontSize: 17 }}>
              Total: ${calcTotal().toLocaleString()}
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 16 }}>
            <button className="btn btn-ghost" onClick={() => setModal(false)}>Cancelar</button>
            <button className="btn btn-gold" onClick={save}>Registrar venta</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ─── LOTES VIEW ─── */
function LotesView() {
  const [lotes, setLotes] = useState(SEED_LOTES);
  const [books] = useState(SEED_LIBROS);
  const [modal, setModal] = useState(false);
  const [loteVal, setLoteVal] = useState("");
  const [error, setError] = useState("");
  const { toast, show } = useToast();

  const save = () => {
    const v = loteVal.trim().toUpperCase();
    if (!v) { setError("Campo requerido"); return; }
    if (lotes.find(l => l.lote === v)) { setError("Este lote ya existe"); return; }
    setLotes(p => [...p, { id: uid(), lote: v }]);
    show("Lote creado correctamente");
    setModal(false); setLoteVal("");
  };

  return (
    <div>
      <Toast toast={toast} />
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 22 }}>
        <button className="btn btn-gold" onClick={() => { setModal(true); setLoteVal(""); setError(""); }}><Plus size={15} /> Nuevo lote</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
        {lotes.map(l => (
          <div key={l.id} className="lot-card">
            <div style={{ width: 46, height: 46, background: "#FFF8E6", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
              <Hash size={22} color="#C4860A" />
            </div>
            <div className="serif" style={{ fontSize: 18, fontWeight: 600, color: "#1B2A41" }}>{l.lote}</div>
            <div style={{ fontSize: 12, color: "#9AA8B8", marginTop: 6 }}>
              {books.filter(b => b.lote === l.lote).length} libro(s) asociado(s)
            </div>
            <div style={{ fontSize: 12, color: "#9AA8B8", marginTop: 2 }}>
              {books.filter(b => b.lote === l.lote).reduce((a, b) => a + b.unidades, 0)} unidades en stock
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <Modal title="Nuevo lote" onClose={() => setModal(false)}>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div className="field">
              <label className="label">Identificador de lote *</label>
              <input className={`input${error ? " err" : ""}`} value={loteVal} placeholder="Ej. LOT-004"
                onChange={e => { setLoteVal(e.target.value); setError(""); }} onKeyDown={e => e.key === "Enter" && save()} />
              {error && <span className="err-msg">{error}</span>}
            </div>
            <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
              <button className="btn btn-ghost" onClick={() => setModal(false)}>Cancelar</button>
              <button className="btn btn-gold" onClick={save}>Crear lote</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ─── PROFILE VIEW ─── */
function PerfilView({ auth }) {
  const [form, setForm] = useState({ nombres: auth.nombres, correo: auth.correo });
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <div style={{ maxWidth: 580, margin: "0 auto" }}>
      <div className="card">
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 28, paddingBottom: 20, borderBottom: "1px solid #F0EBE0" }}>
          <div style={{ width: 70, height: 70, background: "#C4860A", borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ color: "#fff", fontSize: 26, fontWeight: 700 }}>{auth.nombres[0]}</span>
          </div>
          <div>
            <div className="serif" style={{ fontSize: 22, fontWeight: 600, color: "#1B2A41" }}>{auth.nombres}</div>
            <span className={`badge ${auth.rol === 1 ? "bg-warn" : auth.rol === 2 ? "bg-info" : "bg-purple"}`} style={{ marginTop: 5 }}>{ROLE_LBL[auth.rol]}</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div className="field">
            <label className="label">Nombre completo</label>
            <input className="input" value={form.nombres} onChange={e => setForm(p => ({ ...p, nombres: e.target.value }))} />
          </div>
          <div className="field">
            <label className="label">Correo electrónico</label>
            <input className="input" value={form.correo} readOnly style={{ background: "#F4EFE6", cursor: "not-allowed", color: "#9AA8B8" }} />
          </div>
          <div className="field">
            <label className="label">Rol asignado</label>
            <input className="input" value={ROLE_LBL[auth.rol]} readOnly style={{ background: "#F4EFE6", cursor: "not-allowed", color: "#9AA8B8" }} />
          </div>
          <div className="field">
            <label className="label">Identificación</label>
            <input className="input" value={auth.identificacion} readOnly style={{ background: "#F4EFE6", cursor: "not-allowed", color: "#9AA8B8" }} />
          </div>
          <button className="btn btn-gold" onClick={save} style={{ alignSelf: "flex-start" }}>
            {saved ? <><Check size={15} /> Cambios guardados</> : "Actualizar perfil"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── ROOT ─── */
export default function BiblioCECAR() {
  const [auth, setAuth] = useState(null);
  const [view, setView] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const margin = sidebarOpen ? 252 : 68;

  return (
    <>
      <style>{CSS}</style>
      {!auth ? (
        <LoginPage onLogin={u => { setAuth(u); setView("dashboard"); }} />
      ) : (
        <div style={{ display: "flex", minHeight: "100vh" }}>
          <Sidebar auth={auth} view={view} setView={setView} onLogout={() => setAuth(null)} open={sidebarOpen} />
          <div style={{ marginLeft: margin, flex: 1, display: "flex", flexDirection: "column", transition: "margin-left .28s ease", minWidth: 0 }}>
            <TopBar auth={auth} open={sidebarOpen} setOpen={setSidebarOpen} view={view} />
            <div style={{ flex: 1, padding: "24px 28px", overflow: "auto" }}>
              {view === "dashboard" && [ROLES.ADMIN, ROLES.OPERADOR].includes(auth.rol) && <Dashboard />}
              {view === "usuarios" && auth.rol === ROLES.ADMIN && <UsersView />}
              {view === "libros" && <BooksView auth={auth} />}
              {view === "clientes" && auth.rol !== ROLES.INVITADO && <ClientsView />}
              {view === "ingresos" && auth.rol !== ROLES.INVITADO && <IngresosView />}
              {view === "inventario" && <InventarioView />}
              {view === "ventas" && auth.rol !== ROLES.INVITADO && <VentasView />}
              {view === "lotes" && auth.rol !== ROLES.INVITADO && <LotesView />}
              {view === "perfil" && <PerfilView auth={auth} />}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
