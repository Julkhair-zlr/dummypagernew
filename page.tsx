// "use client";

// import React, { useState } from "react";
// import { useAuth } from "@/components/auth-provider";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Zap,
//   Shield,
//   User,
//   LogOut,
//   ArrowRight,
//   Activity,
//   Cpu,
//   Database,
//   Workflow,
//   Layers,
//   CheckCircle2,
//   FileText,
//   UploadCloud,
//   Users,
//   RefreshCw,
//   BarChart3,
//   Settings2,
//   ShieldCheck,
//   FileSearch,
//   Check,
//   AlertTriangle,
//   Sun,
//   Moon
// } from "lucide-react";
// import { useTheme } from "next-themes";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { toast } from "sonner";

// export default function Home() {
//   const { user, loading, loginWithGoogle, logout, refreshUser } = useAuth();
//   const { setTheme } = useTheme();
//   const [switchingRole, setSwitchingRole] = useState<string | null>(null);
//   const [activeTab, setActiveTab] = useState("overview");
//   const [uploading, setUploading] = useState(false);
//   const [myDocs, setMyDocs] = useState([
//     { id: "1", name: "Commercial_Invoice_INV290.pdf", size: "1.4 MB", status: "Reconciled", score: "99.4%" },
//     { id: "2", name: "E_Way_Bill_WB8801.pdf", size: "640 KB", status: "Reconciled", score: "100%" },
//     { id: "3", name: "Packing_List_PL1102.pdf", size: "2.1 MB", status: "Processing", score: "—" },
//   ]);

//   const handleRoleChange = async (targetRole: "ADMIN" | "MANAGER" | "USER") => {
//     if (!user) return;
//     setSwitchingRole(targetRole);
//     try {
//       const res = await fetch("/api/user/role", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ email: user.email, role: targetRole }),
//       });

//       if (!res.ok) {
//         throw new Error("Failed to update role in DB");
//       }

//       await refreshUser();
//       toast.success(`Role updated to ${targetRole}`, {
//         description: "Your database role has been updated. The interface will adapt.",
//       });
//     } catch (err: any) {
//       toast.error("Role update failed", {
//         description: err.message || "Failed to switch role in database.",
//       });
//     } finally {
//       setSwitchingRole(null);
//     }
//   };

//   const simulateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     if (!e.target.files || e.target.files.length === 0) return;
//     const file = e.target.files[0];
//     setUploading(true);
//     toast.info("Uploading shipment document...", {
//       description: `Ingesting ${file.name} to GCP storage`,
//     });

//     setTimeout(() => {
//       setMyDocs(prev => [
//         {
//           id: Date.now().toString(),
//           name: file.name,
//           size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
//           status: "Processing",
//           score: "—"
//         },
//         ...prev
//       ]);
//       setUploading(false);
//       toast.success("Document uploaded successfully", {
//         description: "Classification and split agents initialized.",
//       });
//     }, 2000);
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center text-slate-200">
//         <div className="relative flex items-center justify-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
//           <Zap className="absolute text-blue-500 animate-pulse" size={24} />
//         </div>
//         <p className="mt-4 text-sm font-semibold tracking-widest text-slate-400 uppercase animate-pulse">
//           Loading ReNew Environment
//         </p>
//       </div>
//     );
//   }

//   // 1. LANDING PAGE FOR UNAUTHENTICATED USERS
//   if (!user) {
//     return (
//       <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-blue-500/30 overflow-x-hidden">

//         {/* Glowing Background Orbs */}
//         <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full -z-10" />
//         <div className="absolute bottom-20 right-1/4 w-[600px] h-[600px] bg-indigo-600/10 blur-[180px] rounded-full -z-10" />

//         {/* --- NAVBAR --- */}
//         <nav className="fixed top-0 w-full z-50 border-b border-slate-800/50 bg-[#020617]/80 backdrop-blur-md">
//           <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
//             <div className="flex items-center gap-2">
//               <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
//                 <Zap size={18} className="text-white fill-current" />
//               </div>
//               <span className="text-xl font-bold tracking-tight text-white">
//                 ReNew <span className="text-blue-500 underline decoration-blue-500/30 underline-offset-4">AI Logistics</span>
//               </span>
//             </div>
//             <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
//               <a href="#architecture" className="hover:text-white transition">Architecture</a>
//               <a href="#capabilities" className="hover:text-white transition">Capabilities</a>
//               <a href="#security" className="hover:text-white transition">Security</a>
//             </div>
//             <div>
//               <button
//                 onClick={loginWithGoogle}
//                 className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-sm font-semibold transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2 hover:-translate-y-0.5 active:translate-y-0"
//               >
//                 Sign In
//               </button>
//             </div>
//           </div>
//         </nav>

//         {/* --- HERO SECTION --- */}
//         <section className="relative pt-32 pb-20 px-6 max-w-5xl mx-auto text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6"
//           >
//             <span className="relative flex h-2 w-2">
//               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
//               <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
//             </span>
//             GCP-Native Enterprise AI
//           </motion.div>

//           <motion.h1
//             initial={{ opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.1 }}
//             className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-8"
//           >
//             Intelligent Document <br />
//             <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">Orchestration.</span>
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.2 }}
//             className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed"
//           >
//             Transform complex shipment bundles—PDFs, ZIPs, and BOMs—into
//             structured, SAP-ready data using Gemini 1.5 Pro and LangGraph orchestration.
//           </motion.p>

//           <motion.div
//             initial={{ opacity: 0, y: 15 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.3 }}
//             className="flex flex-col sm:flex-row justify-center gap-4"
//           >
//             <button
//               onClick={loginWithGoogle}
//               className="px-8 py-4 bg-white text-slate-950 hover:bg-slate-200 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg hover:-translate-y-0.5 active:translate-y-0"
//             >
//               Get Started with Google <ArrowRight size={18} />
//             </button>
//             <a
//               href="#architecture"
//               className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 rounded-xl font-bold flex items-center justify-center transition-all"
//             >
//               View Architecture
//             </a>
//           </motion.div>
//         </section>

//         {/* --- ARCHITECTURE --- */}
//         <section id="architecture" className="py-24 px-6 border-t border-slate-900 bg-slate-950/40">
//           <div className="max-w-7xl mx-auto">
//             <div className="text-center mb-16">
//               <h2 className="text-3xl font-bold text-white mb-4">The Three-Layer Architecture</h2>
//               <p className="text-slate-400 max-w-2xl mx-auto">Our modular design splits AI execution stages to give operations managers full oversight.</p>
//             </div>

//             <div className="grid lg:grid-cols-3 gap-8">
//               {/* Layer 1 */}
//               <div className="relative group p-8 rounded-3xl bg-slate-900/30 border border-slate-800/80 hover:border-blue-500/50 transition-all">
//                 <div className="absolute top-4 right-6 text-slate-800 font-mono text-4xl font-black">01</div>
//                 <Cpu className="text-blue-500 mb-6" size={40} />
//                 <h3 className="text-xl font-bold text-white mb-2">Function Layer</h3>
//                 <p className="text-blue-400 text-xs font-mono mb-4 italic">AI Primitives</p>
//                 <ul className="space-y-3 text-slate-400 text-sm">
//                   <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-blue-500 mt-1 shrink-0" /> Gemini 2.5 Pro Extraction</li>
//                   <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-blue-500 mt-1 shrink-0" /> Multi-modal Classify & Split</li>
//                   <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-blue-500 mt-1 shrink-0" /> Vertex AI Vector Search</li>
//                 </ul>
//               </div>

//               {/* Layer 2 */}
//               <div className="relative group p-8 rounded-3xl bg-blue-600/5 border border-blue-500/30 hover:border-blue-500/60 transition-all">
//                 <div className="absolute top-4 right-6 text-blue-500/10 font-mono text-4xl font-black">02</div>
//                 <Layers className="text-blue-400 mb-6" size={40} />
//                 <h3 className="text-xl font-bold text-white mb-2">Module Layer</h3>
//                 <p className="text-blue-400 text-xs font-mono mb-4 italic">Process Stages</p>
//                 <ul className="space-y-3 text-slate-300 text-sm">
//                   <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-blue-400 mt-1 shrink-0" /> Sales Register Linkage</li>
//                   <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-blue-400 mt-1 shrink-0" /> Tri-party Quantity Reconciliation</li>
//                   <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-blue-400 mt-1 shrink-0" /> M4 Gate Validation Logic</li>
//                 </ul>
//               </div>

//               {/* Layer 3 */}
//               <div className="relative group p-8 rounded-3xl bg-slate-900/30 border border-slate-800/80 hover:border-blue-500/50 transition-all">
//                 <div className="absolute top-4 right-6 text-slate-800 font-mono text-4xl font-black">03</div>
//                 <Workflow className="text-blue-500 mb-6" size={40} />
//                 <h3 className="text-xl font-bold text-white mb-2">Workflow Layer</h3>
//                 <p className="text-blue-400 text-xs font-mono mb-4 italic">No-Code Composition</p>
//                 <ul className="space-y-3 text-slate-400 text-sm">
//                   <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-blue-500 mt-1 shrink-0" /> Drag-and-drop Composer</li>
//                   <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-blue-500 mt-1 shrink-0" /> Simulation Sandbox</li>
//                   <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-blue-500 mt-1 shrink-0" /> Version Control & Release Logs</li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* --- CAPABILITIES --- */}
//         <section id="capabilities" className="py-24 px-6 border-t border-slate-900 bg-slate-950">
//           <div className="max-w-7xl mx-auto">
//             <div className="grid lg:grid-cols-2 gap-16 items-center">
//               <div>
//                 <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white leading-tight">Eliminate Shipment Reconciliation Discrepancies</h2>
//                 <p className="text-slate-400 mb-8">
//                   By routing multi-modal files through custom agents, ReNew automates verification between Purchasing Orders, Goods Receipt Notes, and Invoices.
//                 </p>
//                 <div className="space-y-4">
//                   {[
//                     "Cross-reference PO & Invoice automatically",
//                     "Handle split-delivery validation logic",
//                     "Human-in-the-loop audit trigger on low confidence",
//                     "Complete API sync back to SAP/ERP"
//                   ].map((cap, idx) => (
//                     <div key={idx} className="flex gap-3 items-center">
//                       <div className="w-5 h-5 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
//                         <Check size={12} />
//                       </div>
//                       <span className="text-slate-300 font-medium text-sm">{cap}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//               <div className="relative p-6 bg-slate-900/50 border border-slate-800 rounded-3xl backdrop-blur-md">
//                 <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-4">
//                   <span className="text-[10px] tracking-widest text-slate-500 font-bold uppercase">Active Ingestion Flow</span>
//                   <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono">LIVE_AGENT</span>
//                 </div>
//                 <div className="space-y-3">
//                   {[
//                     { name: "Commercial_Invoice_2901.pdf", status: "Ingested", score: "99.4%" },
//                     { name: "GRN_Solar_Array_Final.pdf", status: "Extracted", score: "98.2%" },
//                     { name: "Purchase_Order_PO_881.json", status: "Synced", score: "100%" }
//                   ].map((item, idx) => (
//                     <div key={idx} className="flex items-center justify-between p-3.5 bg-slate-950/60 border border-slate-850 rounded-xl">
//                       <div className="flex items-center gap-3">
//                         <FileText size={18} className="text-slate-500" />
//                         <span className="text-sm font-semibold text-slate-300 truncate max-w-[180px]">{item.name}</span>
//                       </div>
//                       <div className="flex items-center gap-4">
//                         <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded uppercase font-bold tracking-wider">{item.status}</span>
//                         <span className="text-xs font-mono font-bold text-emerald-400">{item.score}</span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* --- SECURITY --- */}
//         <section id="security" className="py-24 px-6 border-t border-slate-900 bg-slate-950/40">
//           <div className="max-w-7xl mx-auto text-center">
//             <ShieldCheck size={48} className="text-blue-500 mx-auto mb-6" />
//             <h2 className="text-3xl font-bold mb-4">Enterprise Grade Security & Controls</h2>
//             <p className="text-slate-400 max-w-2xl mx-auto mb-12">
//               ReNew implements granular security structures through SSO, SAML, Edge token verification, and Role-Based Access Control.
//             </p>
//             <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
//               <div className="p-6 bg-slate-900/30 border border-slate-850 rounded-2xl text-left">
//                 <h4 className="font-bold text-lg text-white mb-2">SSO & Google MFA</h4>
//                 <p className="text-slate-400 text-sm">Protected via Firebase Authentication, supporting multi-factor tokens and secure OAuth popups.</p>
//               </div>
//               <div className="p-6 bg-slate-900/30 border border-slate-850 rounded-2xl text-left">
//                 <h4 className="font-bold text-lg text-white mb-2">Server Session Cookies</h4>
//                 <p className="text-slate-400 text-sm">HTTP-only local session cookies generated via signed jose JWT tokens. Restricts JS hijacking vectors.</p>
//               </div>
//               <div className="p-6 bg-slate-900/30 border border-slate-850 rounded-2xl text-left">
//                 <h4 className="font-bold text-lg text-white mb-2">Fine-Grained RBAC</h4>
//                 <p className="text-slate-400 text-sm">Strict endpoint and database row limits mapping roles: ADMIN, MANAGER, and operational USERs.</p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* --- FOOTER --- */}
//         <footer className="py-12 border-t border-slate-900 text-center text-slate-500 text-sm">
//           <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
//             <span className="font-bold text-slate-400">© 2026 ReNew. All rights reserved.</span>
//             <div className="flex gap-6">
//               <span className="hover:text-slate-300 cursor-pointer">Security SOW</span>
//               <span className="hover:text-slate-300 cursor-pointer">Privacy Guidelines</span>
//               <span className="hover:text-slate-300 cursor-pointer">API Agreement</span>
//             </div>
//           </div>
//         </footer>
//       </div>
//     );
//   }

//   // 2. AUTHENTICATED RBAC DASHBOARD
//   return (
//     // <div className="min-h-screen bg-[#090d1f] text-slate-100 font-sans flex flex-col selection:bg-blue-500/20">
//     <div className="min-h-screen bg-background text-foreground font-sans flex flex-col selection:bg-blue-500/20">

//       {/* Top Testing Header Warning */}
//       <div className="bg-yellow-500/10 border-b border-yellow-500/20 px-6 py-2 flex items-center justify-between text-yellow-400 text-xs">
//         <div className="flex items-center gap-2">
//           <AlertTriangle size={14} className="shrink-0 animate-pulse" />
//           <span><strong>RBAC Testing Console Enabled:</strong> Use the role switcher widget to toggle database permissions and modify views.</span>
//         </div>
//         <div className="hidden sm:flex items-center gap-3">
//           <span className="font-semibold">Current Session ID:</span>
//           <span className="font-mono bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/30 text-[10px]">{user.user_id.slice(0, 8)}...</span>
//         </div>
//       </div>

//       {/* --- DASHBOARD HEADER --- */}
//       <header className="border-b border-slate-800 bg-[#090d1f]/65 backdrop-blur-md sticky top-0 z-40">
//         <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

//           <div className="flex items-center gap-3">
//             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/30">
//               <Zap size={18} className="text-white fill-current" />
//             </div>
//             <div>
//               <span className="text-md font-bold tracking-tight text-white">ReNew Portal</span>
//               <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none">Shipment Analytics</p>
//             </div>
//           </div>

//           {/* User profile actions */}
//           <div className="flex items-center gap-4">

//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <button className="flex items-center gap-3 bg-slate-900/60 border border-slate-850 px-3 py-1.5 rounded-2xl hover:bg-slate-900 transition cursor-pointer">
//                   <div className="w-7 h-7 rounded-full bg-blue-500/10 border border-blue-500/40 flex items-center justify-center text-blue-400">
//                     <User size={14} />
//                   </div>
//                   <div className="text-left hidden md:block">
//                     <p className="text-xs font-bold text-slate-200">{user.name || "Logged In User"}</p>
//                     <p className="text-[10px] text-slate-400 max-w-[120px] truncate leading-none">{user.email}</p>
//                   </div>
//                   <span className={`text-[10px] font-extrabold tracking-wider px-2 py-0.5 rounded-full border ml-2 ${user.role === "ADMIN"
//                     ? "bg-red-500/10 border-red-500/30 text-red-400"
//                     : user.role === "MANAGER"
//                       ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-400"
//                       : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
//                     }`}>
//                     {user.role}
//                   </span>
//                 </button>
//               </DropdownMenuTrigger>

//               <DropdownMenuContent className="w-56" align="end">
//                 <DropdownMenuItem disabled>
//                   {user.name || user.email}
//                 </DropdownMenuItem>
//                 <DropdownMenuSeparator />

//                 <DropdownMenuItem onClick={() => setTheme("light")}>
//                   <Sun className="mr-2 h-4 w-4" />
//                   Light
//                 </DropdownMenuItem>
//                 <DropdownMenuItem onClick={() => setTheme("dark")}>
//                   <Moon className="mr-2 h-4 w-4" />
//                   Dark
//                 </DropdownMenuItem>
//                 <DropdownMenuSeparator />

//                 <DropdownMenuItem
//                   onClick={logout}
//                   className="text-red-500 focus:text-red-500 focus:bg-red-500/10"
//                 >
//                   <LogOut className="mr-2 h-4 w-4" />
//                   Sign Out
//                 </DropdownMenuItem>
//               </DropdownMenuContent>
//             </DropdownMenu>

//           </div>
//         </div>
//       </header>

//       {/* --- DASHBOARD GRID --- */}
//       <main className="max-w-7xl mx-auto px-6 py-8 flex-1 w-full grid grid-cols-1 lg:grid-cols-4 gap-8">

//         {/* --- LEFT SIDEBAR: PROFILE & TESTING CONSOLE --- */}
//         <div className="lg:col-span-1 flex flex-col gap-6">

//           {/* USER CARD */}
//           <div className="p-6 bg-slate-900/40 border border-slate-850 rounded-3xl relative overflow-hidden">
//             <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 blur-2xl rounded-full" />
//             <h3 className="font-bold text-slate-200 text-sm mb-4 tracking-wide uppercase">Active Session</h3>
//             <div className="flex flex-col items-center text-center">
//               <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 text-2xl font-bold mb-3 shadow-inner">
//                 {user.name ? user.name[0].toUpperCase() : user.email[0].toUpperCase()}
//               </div>
//               <h4 className="font-bold text-slate-200 text-base">{user.name || "User Profile"}</h4>
//               <p className="text-xs text-slate-400 mb-4">{user.email}</p>

//               <div className="w-full border-t border-slate-800/80 pt-4 flex flex-col gap-2 text-left text-xs text-slate-400">
//                 <div className="flex justify-between">
//                   <span>Persona:</span>
//                   <span className="font-bold text-slate-200">{user.role}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span>Joined:</span>
//                   <span>{new Date(user.created_at).toLocaleDateString()}</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* TESTING WIDGET: ROLE SWITCHER (RBAC DEMO) */}
//           <div className="p-6 bg-[#0c132b] border border-blue-900/40 rounded-3xl relative">
//             <div className="absolute -top-3 left-4 px-2 py-0.5 bg-blue-600 rounded text-[9px] font-extrabold uppercase tracking-wider text-white flex items-center gap-1 shadow-md">
//               <Settings2 size={10} /> Test console
//             </div>
//             <h3 className="font-bold text-slate-200 text-sm mb-2 mt-1">Instant Role Switcher</h3>
//             <p className="text-xs text-slate-400 mb-4 leading-relaxed">
//               Dynamically switch your role in the Neon database to test layout controls and dashboard access levels.
//             </p>

//             <div className="flex flex-col gap-2.5">
//               {[
//                 { r: "ADMIN", desc: "User list, system monitors & controls", color: "hover:bg-red-500/10 hover:border-red-500/50" },
//                 { r: "MANAGER", desc: "Reconciliation queues & approvals", color: "hover:bg-yellow-500/10 hover:border-yellow-500/50" },
//                 { r: "USER", desc: "Document ingestion & personal lists", color: "hover:bg-emerald-500/10 hover:border-emerald-500/50" }
//               ].map(item => (
//                 <button
//                   key={item.r}
//                   disabled={switchingRole !== null || user.role === item.r}
//                   onClick={() => handleRoleChange(item.r as any)}
//                   className={`w-full p-2.5 rounded-xl border text-left flex items-start justify-between transition-all ${user.role === item.r
//                     ? "bg-blue-600 border-blue-500 text-white font-bold"
//                     : "bg-slate-900/60 border-slate-850 text-slate-300 " + item.color
//                     } disabled:opacity-50 disabled:cursor-not-allowed`}
//                 >
//                   <div className="flex flex-col">
//                     <span className="text-xs tracking-wider">{item.r}</span>
//                     <span className={`text-[10px] mt-0.5 leading-tight font-medium ${user.role === item.r ? "text-blue-100" : "text-slate-500"
//                       }`}>
//                       {item.desc}
//                     </span>
//                   </div>
//                   {switchingRole === item.r ? (
//                     <RefreshCw size={14} className="animate-spin text-slate-400 mt-1 shrink-0" />
//                   ) : user.role === item.r ? (
//                     <Check size={14} className="text-white mt-1 shrink-0" />
//                   ) : null}
//                 </button>
//               ))}
//             </div>
//           </div>

//         </div>

//         {/* --- RIGHT CONTENT AREA --- */}
//         <div className="lg:col-span-3 flex flex-col gap-8">

//           {/* TABS HEADER */}
//           <div className="border-b border-slate-850 pb-px flex items-center justify-between">
//             <div className="flex gap-4">
//               <button
//                 onClick={() => setActiveTab("overview")}
//                 className={`pb-3 text-sm font-semibold transition border-b-2 px-1 relative ${activeTab === "overview" ? "text-blue-400 border-blue-500" : "text-slate-400 border-transparent hover:text-slate-200"
//                   }`}
//               >
//                 Operational Workspace
//               </button>
//             </div>

//             <div className="text-xs text-slate-400 flex items-center gap-2">
//               <Activity size={14} className="text-blue-500 animate-pulse" />
//               <span>GCP Region: asia-south1 (Mumbai)</span>
//             </div>
//           </div>

//           <AnimatePresence mode="wait">
//             <motion.div
//               key={`${user.role}-${activeTab}`}
//               initial={{ opacity: 0, y: 10 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -10 }}
//               transition={{ duration: 0.2 }}
//               className="flex flex-col gap-6"
//             >
//               {/* =================================================== */}
//               {/* 1. ADMIN USER VIEWS */}
//               {/* =================================================== */}
//               {user.role === "ADMIN" && (
//                 <>
//                   {/* ADMIN STATISTICS CARDS */}
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                     <div className="p-6 bg-card border border-border rounded-2xl">
//                       <div className="flex justify-between items-center mb-3">
//                         <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">System Status</span>
//                         <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
//                       </div>
//                       <h4 className="text-2xl font-bold text-slate-100">Operational</h4>
//                       <p className="text-xs text-slate-500 mt-1">All ingestion clusters online</p>
//                     </div>
//                     <div className="p-6 bg-card border border-border rounded-2xl">
//                       <div className="flex justify-between items-center mb-3">
//                         <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Neon DB Connections</span>
//                         <Database size={16} className="text-blue-400" />
//                       </div>
//                       <h4 className="text-2xl font-bold text-slate-100">4 / 20 Pools</h4>
//                       <p className="text-xs text-slate-500 mt-1">Response time: ~45ms latency</p>
//                     </div>
//                     <div className="p-6 bg-card border border-border rounded-2xl">
//                       <div className="flex justify-between items-center mb-3">
//                         <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Token Usage</span>
//                         <Cpu size={16} className="text-purple-400" />
//                       </div>
//                       <h4 className="text-2xl font-bold text-slate-100">41.8k Tokens</h4>
//                       <p className="text-xs text-slate-500 mt-1">78% cached via Vertex Context caching</p>
//                     </div>
//                   </div>

//                   {/* USER ADMINISTRATION DIRECTORY */}
//                   <div className="p-6 bg-slate-900/40 border border-slate-850 rounded-3xl">
//                     <div className="flex items-center justify-between mb-4">
//                       <div>
//                         <h3 className="font-bold text-slate-200 text-base">User Directory & RBAC Audit</h3>
//                         <p className="text-xs text-slate-400">View user registration list and edit DB access rights directly.</p>
//                       </div>
//                       <Users size={20} className="text-blue-500" />
//                     </div>

//                     <div className="overflow-x-auto">
//                       <table className="w-full text-left text-xs border-collapse">
//                         <thead>
//                           <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-widest font-bold text-[9px]">
//                             <th className="py-3 px-4">User</th>
//                             <th className="py-3 px-4">Email</th>
//                             <th className="py-3 px-4">Joined At</th>
//                             <th className="py-3 px-4">Assigned Role</th>
//                             <th className="py-3 px-4 text-right">Actions</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           <tr className="border-b border-slate-800/60 bg-slate-900/20 hover:bg-slate-900/40 transition">
//                             <td className="py-3.5 px-4 font-semibold text-slate-200 flex items-center gap-2">
//                               <span className="w-6 h-6 rounded-full bg-blue-500/10 text-blue-400 flex items-center justify-center text-[10px] font-bold">
//                                 {user.name ? user.name[0].toUpperCase() : "U"}
//                               </span>
//                               {user.name || "Active Session"}
//                             </td>
//                             <td className="py-3.5 px-4 text-slate-400">{user.email}</td>
//                             <td className="py-3.5 px-4 text-slate-400">{new Date(user.created_at).toLocaleDateString()}</td>
//                             <td className="py-3.5 px-4">
//                               <span className="px-2 py-0.5 rounded-full border bg-red-500/10 border-red-500/30 text-red-400 font-bold text-[9px] uppercase tracking-wider">
//                                 {user.role}
//                               </span>
//                             </td>
//                             <td className="py-3.5 px-4 text-right text-slate-400 italic">Self (Switch in sidebar)</td>
//                           </tr>
//                           <tr className="border-b border-slate-800/60 hover:bg-slate-900/40 transition">
//                             <td className="py-3.5 px-4 font-semibold text-slate-200 flex items-center gap-2">
//                               <span className="w-6 h-6 rounded-full bg-yellow-500/10 text-yellow-400 flex items-center justify-center text-[10px] font-bold">A</span>
//                               Aditi Sharma
//                             </td>
//                             <td className="py-3.5 px-4 text-slate-400">aditi@renew.com</td>
//                             <td className="py-3.5 px-4 text-slate-400">06/24/2026</td>
//                             <td className="py-3.5 px-4">
//                               <span className="px-2 py-0.5 rounded-full border bg-yellow-500/10 border-yellow-500/30 text-yellow-400 font-bold text-[9px] uppercase tracking-wider">
//                                 MANAGER
//                               </span>
//                             </td>
//                             <td className="py-3.5 px-4 text-right">
//                               <select
//                                 onChange={(e) => {
//                                   toast.info(`Updated aditi@renew.com role to ${e.target.value}`, { description: "DB simulation complete" });
//                                 }}
//                                 className="bg-slate-850 border border-slate-850 text-slate-300 rounded px-2 py-1 text-[10px]"
//                                 defaultValue="MANAGER"
//                               >
//                                 <option value="ADMIN">ADMIN</option>
//                                 <option value="MANAGER">MANAGER</option>
//                                 <option value="USER">USER</option>
//                               </select>
//                             </td>
//                           </tr>
//                           <tr className="border-b border-slate-800/60 hover:bg-slate-900/40 transition">
//                             <td className="py-3.5 px-4 font-semibold text-slate-200 flex items-center gap-2">
//                               <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-[10px] font-bold">R</span>
//                               Rajesh Kumar
//                             </td>
//                             <td className="py-3.5 px-4 text-slate-400">rajesh@zelarsoft.com</td>
//                             <td className="py-3.5 px-4 text-slate-400">06/28/2026</td>
//                             <td className="py-3.5 px-4">
//                               <span className="px-2 py-0.5 rounded-full border bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-bold text-[9px] uppercase tracking-wider">
//                                 USER
//                               </span>
//                             </td>
//                             <td className="py-3.5 px-4 text-right">
//                               <select
//                                 onChange={(e) => {
//                                   toast.info(`Updated rajesh@zelarsoft.com role to ${e.target.value}`, { description: "DB simulation complete" });
//                                 }}
//                                 className="bg-slate-850 border border-slate-850 text-slate-300 rounded px-2 py-1 text-[10px]"
//                                 defaultValue="USER"
//                               >
//                                 <option value="ADMIN">ADMIN</option>
//                                 <option value="MANAGER">MANAGER</option>
//                                 <option value="USER">USER</option>
//                               </select>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>
//                     </div>
//                   </div>

//                   {/* SYSTEM LOGS */}
//                   <div className="p-6 bg-slate-900/40 border border-slate-850 rounded-3xl">
//                     <h3 className="font-bold text-slate-200 text-sm mb-4">GCP Ingestion Stream Audits</h3>
//                     <div className="font-mono text-[11px] space-y-2 text-slate-400 bg-slate-950 p-4 rounded-xl border border-slate-900 max-h-[160px] overflow-y-auto">
//                       <p className="text-slate-500">[2026-07-02 10:41:02] <span className="text-blue-400">INFO</span> - Firebase auth token verified successfully (Edge Runtime).</p>
//                       <p className="text-slate-500">[2026-07-02 10:41:02] <span className="text-emerald-400">SUCCESS</span> - User {user.email} session established.</p>
//                       <p className="text-slate-500">[2026-07-02 10:41:35] <span className="text-blue-400">INFO</span> - Initializing connection pools for Neon PostgreSQL...</p>
//                       <p className="text-slate-500">[2026-07-02 10:41:36] <span className="text-purple-400">DEBUG</span> - Query completed: SELECT COUNT(*) FROM "users"; (duration: 38ms)</p>
//                       <p className="text-slate-500">[2026-07-02 10:42:01] <span className="text-blue-400">INFO</span> - langgraph: Executing extraction node on document bundle #B892</p>
//                     </div>
//                   </div>
//                 </>
//               )}

//               {/* =================================================== */}
//               {/* 2. MANAGER VIEWS */}
//               {/* =================================================== */}
//               {user.role === "MANAGER" && (
//                 <>
//                   {/* MANAGER STATS CARDS */}
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                     <div className="p-6 bg-card border border-border rounded-2xl">
//                       <div className="flex justify-between items-center mb-3">
//                         <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Audit Queue</span>
//                         <FileSearch size={16} className="text-yellow-400" />
//                       </div>
//                       <h4 className="text-2xl font-bold text-slate-100">5 Documents</h4>
//                       <p className="text-xs text-slate-500 mt-1">Pending Maker-Checker confirmation</p>
//                     </div>
//                     <div className="p-6 bg-card border border-border rounded-2xl">
//                       <div className="flex justify-between items-center mb-3">
//                         <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Avg. Accuracy</span>
//                         <BarChart3 size={16} className="text-blue-400" />
//                       </div>
//                       <h4 className="text-2xl font-bold text-slate-100">99.1% Confidence</h4>
//                       <p className="text-xs text-slate-500 mt-1">Above target threshold (+1.1%)</p>
//                     </div>
//                     <div className="p-6 bg-card border border-border rounded-2xl">
//                       <div className="flex justify-between items-center mb-3">
//                         <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Auto-Reconciled</span>
//                         <CheckCircle2 size={16} className="text-emerald-400" />
//                       </div>
//                       <h4 className="text-2xl font-bold text-slate-100">89.4%</h4>
//                       <p className="text-xs text-slate-500 mt-1">No human intervention required</p>
//                     </div>
//                   </div>

//                   {/* MANAGER WORKFLOW VERIFICATION QUEUE */}
//                   <div className="p-6 bg-slate-900/40 border border-slate-850 rounded-3xl">
//                     <div className="flex items-center justify-between mb-4">
//                       <div>
//                         <h3 className="font-bold text-slate-200 text-base">Shipment Reconciliation Queue</h3>
//                         <p className="text-xs text-slate-400 font-medium">Verify PO quantities matching GRN invoices before SAP submission.</p>
//                       </div>
//                       <span className="px-3 py-1 bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 rounded-full text-[10px] font-bold uppercase tracking-wider">
//                         Verification Required
//                       </span>
//                     </div>

//                     <div className="overflow-x-auto">
//                       <table className="w-full text-left text-xs border-collapse">
//                         <thead>
//                           <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-widest font-bold text-[9px]">
//                             <th className="py-3 px-4">Shipment ID</th>
//                             <th className="py-3 px-4">Documents</th>
//                             <th className="py-3 px-4">Supplier</th>
//                             <th className="py-3 px-4">Conf. Score</th>
//                             <th className="py-3 px-4">Discrepancy</th>
//                             <th className="py-3 px-4 text-right">Actions</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           <tr className="border-b border-slate-800/60 hover:bg-slate-900/20 transition">
//                             <td className="py-3.5 px-4 font-mono font-bold text-slate-200">#SHIP-9908</td>
//                             <td className="py-3.5 px-4 text-slate-400">Invoice, PO, E-Way Bill</td>
//                             <td className="py-3.5 px-4 text-slate-300">Waaree Solar Ltd.</td>
//                             <td className="py-3.5 px-4 text-yellow-400 font-semibold font-mono">92.4%</td>
//                             <td className="py-3.5 px-4">
//                               <span className="text-red-400 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20 font-bold text-[10px]">
//                                 Qty: 2000 vs 1980
//                               </span>
//                             </td>
//                             <td className="py-3.5 px-4 text-right">
//                               <button
//                                 onClick={() => toast.success("Approved Waaree Solar shipment data reconciliation")}
//                                 className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded font-bold text-[10px]"
//                               >
//                                 Approve
//                               </button>
//                             </td>
//                           </tr>
//                           <tr className="border-b border-slate-800/60 hover:bg-slate-900/20 transition">
//                             <td className="py-3.5 px-4 font-mono font-bold text-slate-200">#SHIP-9909</td>
//                             <td className="py-3.5 px-4 text-slate-400">Invoice, E-Way Bill</td>
//                             <td className="py-3.5 px-4 text-slate-300">Goldi Green Energy</td>
//                             <td className="py-3.5 px-4 text-emerald-400 font-semibold font-mono">98.9%</td>
//                             <td className="py-3.5 px-4 text-slate-500 font-medium">None</td>
//                             <td className="py-3.5 px-4 text-right">
//                               <button
//                                 onClick={() => toast.success("Approved Goldi Green shipment data reconciliation")}
//                                 className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded font-bold text-[10px]"
//                               >
//                                 Approve
//                               </button>
//                             </td>
//                           </tr>
//                         </tbody>
//                       </table>
//                     </div>
//                   </div>
//                 </>
//               )}

//               {/* =================================================== */}
//               {/* 3. USER VIEWS */}
//               {/* =================================================== */}
//               {user.role === "USER" && (
//                 <>
//                   {/* USER STATS CARDS */}
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                     <div className="p-6 bg-card border border-border rounded-2xl">
//                       <div className="flex justify-between items-center mb-3">
//                         <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">My Ingested Docs</span>
//                         <FileText size={16} className="text-blue-400" />
//                       </div>
//                       <h4 className="text-2xl font-bold text-slate-100">{myDocs.length} Uploaded</h4>
//                       <p className="text-xs text-slate-500 mt-1">Processed in the last 24h</p>
//                     </div>
//                     <div className="p-6 bg-card border border-border rounded-2xl">
//                       <div className="flex justify-between items-center mb-3">
//                         <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">Reconciled</span>
//                         <CheckCircle2 size={16} className="text-emerald-400" />
//                       </div>
//                       <h4 className="text-2xl font-bold text-slate-100">{myDocs.filter(d => d.status === "Reconciled").length} Successful</h4>
//                       <p className="text-xs text-slate-500 mt-1">Ready for ERP import</p>
//                     </div>
//                     <div className="p-6 bg-card border border-border rounded-2xl">
//                       <div className="flex justify-between items-center mb-3">
//                         <span className="text-xs text-slate-400 uppercase tracking-widest font-bold">GCP Bucket Uploads</span>
//                         <UploadCloud size={16} className="text-purple-400" />
//                       </div>
//                       <h4 className="text-2xl font-bold text-slate-100">4.1 MB</h4>
//                       <p className="text-xs text-slate-500 mt-1">Storage quota: 5.0 GB free</p>
//                     </div>
//                   </div>

//                   {/* FILE UPLOAD ZONE */}
//                   <div className="p-6 bg-slate-900/40 border border-slate-850 rounded-3xl">
//                     <h3 className="font-bold text-slate-200 text-base mb-2">Upload Shipment Bundle</h3>
//                     <p className="text-xs text-slate-400 mb-6">Drop commercial invoices, packing lists, or e-way bills. Extraction agents run automatically.</p>

//                     <label className="border-2 border-dashed border-slate-800 hover:border-blue-500/50 bg-slate-950/40 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition group">
//                       <input
//                         type="file"
//                         className="hidden"
//                         onChange={simulateUpload}
//                         disabled={uploading}
//                         accept=".pdf,.xlsx,.csv,.png"
//                       />

//                       {uploading ? (
//                         <>
//                           <RefreshCw className="h-10 w-10 text-blue-500 animate-spin mb-3" />
//                           <span className="text-sm font-semibold text-slate-200">Executing Classification Agents...</span>
//                           <span className="text-xs text-slate-500 mt-1">Splitting and classifying document chunks.</span>
//                         </>
//                       ) : (
//                         <>
//                           <UploadCloud className="h-10 w-10 text-slate-500 group-hover:text-blue-400 transition mb-3" />
//                           <span className="text-sm font-semibold text-slate-200">Click to Upload Document</span>
//                           <span className="text-xs text-slate-500 mt-1">PDF, XLSX, CSV up to 10MB</span>
//                         </>
//                       )}
//                     </label>
//                   </div>

//                   {/* USER EXTRACTED DOCUMENTS LIST */}
//                   <div className="p-6 bg-slate-900/40 border border-slate-850 rounded-3xl">
//                     <h3 className="font-bold text-slate-200 text-sm mb-4">My Extraction Status</h3>

//                     <div className="flex flex-col gap-3">
//                       {myDocs.map((doc) => (
//                         <div key={doc.id} className="flex items-center justify-between p-4 bg-slate-950/60 border border-slate-850 rounded-2xl">
//                           <div className="flex items-center gap-3">
//                             <FileText size={20} className="text-slate-500" />
//                             <div>
//                               <p className="text-sm font-semibold text-slate-200">{doc.name}</p>
//                               <p className="text-xs text-slate-500">{doc.size}</p>
//                             </div>
//                           </div>
//                           <div className="flex items-center gap-6">
//                             <div className="text-right">
//                               <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${doc.status === "Reconciled"
//                                 ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
//                                 : "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"
//                                 }`}>
//                                 {doc.status}
//                               </span>
//                               <p className="text-xs font-mono font-bold text-slate-300 mt-1">Confidence: {doc.score}</p>
//                             </div>
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </>
//               )}
//             </motion.div>
//           </AnimatePresence>
//         </div>

//       </main>

//       {/* --- DASHBOARD FOOTER --- */}
//       <footer className="py-6 border-t border-slate-800/80 text-center text-slate-500 text-xs mt-auto">
//         <p>© 2026 ReNew. Authenticated under Role-Based Access Control.</p>
//       </footer>
//     </div>
//   );
// }
"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/components/auth-provider";
import { motion, AnimatePresence } from "framer-motion";
import {
  Zap,
  User,
  LogOut,
  ArrowRight,
  Activity,
  Cpu,
  Database,
  Workflow,
  Layers,
  CheckCircle2,
  FileText,
  UploadCloud,
  Users,
  RefreshCw,
  BarChart3,
  Settings2,
  ShieldCheck,
  FileSearch,
  Check,
  AlertTriangle,
  Sun,
  Moon,
} from "lucide-react";
import { useTheme } from "next-themes";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { user, loading, loginWithGoogle, logout, refreshUser } = useAuth();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [switchingRole, setSwitchingRole] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [uploading, setUploading] = useState(false);
  const [myDocs, setMyDocs] = useState([
    { id: "1", name: "Commercial_Invoice_INV290.pdf", size: "1.4 MB", status: "Reconciled", score: "99.4%" },
    { id: "2", name: "E_Way_Bill_WB8801.pdf", size: "640 KB", status: "Reconciled", score: "100%" },
    { id: "3", name: "Packing_List_PL1102.pdf", size: "2.1 MB", status: "Processing", score: "—" },
  ]);

  useEffect(() => setMounted(true), []);

  const handleRoleChange = async (targetRole: "ADMIN" | "MANAGER" | "USER") => {
    if (!user) return;
    setSwitchingRole(targetRole);
    try {
      const res = await fetch("/api/user/role", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email, role: targetRole }),
      });

      if (!res.ok) {
        throw new Error("Failed to update role in DB");
      }

      await refreshUser();
      toast.success(`Role updated to ${targetRole}`, {
        description: "Your database role has been updated. The interface will adapt.",
      });
    } catch (err: any) {
      toast.error("Role update failed", {
        description: err.message || "Failed to switch role in database.",
      });
    } finally {
      setSwitchingRole(null);
    }
  };

  const simulateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];
    setUploading(true);
    toast.info("Uploading shipment document...", {
      description: `Ingesting ${file.name} to GCP storage`,
    });

    setTimeout(() => {
      setMyDocs(prev => [
        {
          id: Date.now().toString(),
          name: file.name,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
          status: "Processing",
          score: "—"
        },
        ...prev
      ]);
      setUploading(false);
      toast.success("Document uploaded successfully", {
        description: "Classification and split agents initialized.",
      });
    }, 2000);
  };

  const roleBadgeClass = (role: string) =>
    role === "ADMIN"
      ? "bg-red-500/10 border-red-500/30 text-red-600 dark:text-red-400"
      : role === "MANAGER"
        ? "bg-yellow-500/10 border-yellow-500/30 text-yellow-700 dark:text-yellow-400"
        : "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-400";

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-foreground">
        <div className="relative flex items-center justify-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-primary"></div>
          <Zap className="absolute text-primary animate-pulse" size={24} />
        </div>
        <p className="mt-4 text-sm font-semibold tracking-widest text-muted-foreground uppercase animate-pulse">
          Loading ReNew Environment
        </p>
      </div>
    );
  }

  // 1. LANDING PAGE FOR UNAUTHENTICATED USERS
  if (!user) {
    return (
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 overflow-x-hidden">

        {/* Glowing Background Orbs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full -z-10" />
        <div className="absolute bottom-20 right-1/4 w-[600px] h-[600px] bg-indigo-500/10 blur-[180px] rounded-full -z-10" />

        {/* --- NAVBAR --- */}
        <nav className="fixed top-0 w-full z-50 border-b border-border bg-background/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
                <Zap size={18} className="text-primary-foreground fill-current" />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">
                ReNew <span className="text-primary underline decoration-primary/30 underline-offset-4">AI Logistics</span>
              </span>
            </div>
            <div className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground">
              <a href="#architecture" className="hover:text-foreground transition">Architecture</a>
              <a href="#capabilities" className="hover:text-foreground transition">Capabilities</a>
              <a href="#security" className="hover:text-foreground transition">Security</a>
            </div>
            <div>
              <button
                onClick={loginWithGoogle}
                className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full text-sm font-semibold transition-all shadow-lg shadow-primary/25 flex items-center gap-2 hover:-translate-y-0.5 active:translate-y-0"
              >
                Sign In
              </button>
            </div>
          </div>
        </nav>

        {/* --- HERO SECTION --- */}
        <section className="relative pt-32 pb-20 px-6 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-bold uppercase tracking-widest mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            GCP-Native Enterprise AI
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold text-foreground tracking-tight leading-[1.1] mb-8"
          >
            Intelligent Document <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-400">Orchestration.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Transform complex shipment bundles—PDFs, ZIPs, and BOMs—into
            structured, SAP-ready data using Gemini 1.5 Pro and LangGraph orchestration.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <button
              onClick={loginWithGoogle}
              className="px-8 py-4 bg-foreground text-background hover:bg-foreground/90 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            >
              Get Started with Google <ArrowRight size={18} />
            </button>
            <a
              href="#architecture"
              className="px-8 py-4 bg-card hover:bg-accent text-foreground border border-border rounded-xl font-bold flex items-center justify-center transition-all"
            >
              View Architecture
            </a>
          </motion.div>
        </section>

        {/* --- ARCHITECTURE --- */}
        <section id="architecture" className="py-24 px-6 border-t border-border bg-muted/40">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-4">The Three-Layer Architecture</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Our modular design splits AI execution stages to give operations managers full oversight.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Layer 1 */}
              <div className="relative group p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all">
                <div className="absolute top-4 right-6 text-border font-mono text-4xl font-black">01</div>
                <Cpu className="text-primary mb-6" size={40} />
                <h3 className="text-xl font-bold text-foreground mb-2">Function Layer</h3>
                <p className="text-primary text-xs font-mono mb-4 italic">AI Primitives</p>
                <ul className="space-y-3 text-muted-foreground text-sm">
                  <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-primary mt-1 shrink-0" /> Gemini 2.5 Pro Extraction</li>
                  <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-primary mt-1 shrink-0" /> Multi-modal Classify & Split</li>
                  <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-primary mt-1 shrink-0" /> Vertex AI Vector Search</li>
                </ul>
              </div>

              {/* Layer 2 */}
              <div className="relative group p-8 rounded-3xl bg-primary/5 border border-primary/30 hover:border-primary/60 transition-all">
                <div className="absolute top-4 right-6 text-primary/10 font-mono text-4xl font-black">02</div>
                <Layers className="text-primary mb-6" size={40} />
                <h3 className="text-xl font-bold text-foreground mb-2">Module Layer</h3>
                <p className="text-primary text-xs font-mono mb-4 italic">Process Stages</p>
                <ul className="space-y-3 text-foreground/80 text-sm">
                  <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-primary mt-1 shrink-0" /> Sales Register Linkage</li>
                  <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-primary mt-1 shrink-0" /> Tri-party Quantity Reconciliation</li>
                  <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-primary mt-1 shrink-0" /> M4 Gate Validation Logic</li>
                </ul>
              </div>

              {/* Layer 3 */}
              <div className="relative group p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all">
                <div className="absolute top-4 right-6 text-border font-mono text-4xl font-black">03</div>
                <Workflow className="text-primary mb-6" size={40} />
                <h3 className="text-xl font-bold text-foreground mb-2">Workflow Layer</h3>
                <p className="text-primary text-xs font-mono mb-4 italic">No-Code Composition</p>
                <ul className="space-y-3 text-muted-foreground text-sm">
                  <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-primary mt-1 shrink-0" /> Drag-and-drop Composer</li>
                  <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-primary mt-1 shrink-0" /> Simulation Sandbox</li>
                  <li className="flex gap-2 items-start"><CheckCircle2 size={16} className="text-primary mt-1 shrink-0" /> Version Control & Release Logs</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* --- CAPABILITIES --- */}
        <section id="capabilities" className="py-24 px-6 border-t border-border bg-background">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground leading-tight">Eliminate Shipment Reconciliation Discrepancies</h2>
                <p className="text-muted-foreground mb-8">
                  By routing multi-modal files through custom agents, ReNew automates verification between Purchasing Orders, Goods Receipt Notes, and Invoices.
                </p>
                <div className="space-y-4">
                  {[
                    "Cross-reference PO & Invoice automatically",
                    "Handle split-delivery validation logic",
                    "Human-in-the-loop audit trigger on low confidence",
                    "Complete API sync back to SAP/ERP"
                  ].map((cap, idx) => (
                    <div key={idx} className="flex gap-3 items-center">
                      <div className="w-5 h-5 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary">
                        <Check size={12} />
                      </div>
                      <span className="text-foreground/80 font-medium text-sm">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative p-6 bg-card border border-border rounded-3xl backdrop-blur-md">
                <div className="flex justify-between items-center border-b border-border pb-4 mb-4">
                  <span className="text-[10px] tracking-widest text-muted-foreground font-bold uppercase">Active Ingestion Flow</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-mono">LIVE_AGENT</span>
                </div>
                <div className="space-y-3">
                  {[
                    { name: "Commercial_Invoice_2901.pdf", status: "Ingested", score: "99.4%" },
                    { name: "GRN_Solar_Array_Final.pdf", status: "Extracted", score: "98.2%" },
                    { name: "Purchase_Order_PO_881.json", status: "Synced", score: "100%" }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3.5 bg-muted/60 border border-border rounded-xl">
                      <div className="flex items-center gap-3">
                        <FileText size={18} className="text-muted-foreground" />
                        <span className="text-sm font-semibold text-foreground/80 truncate max-w-[180px]">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded uppercase font-bold tracking-wider">{item.status}</span>
                        <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">{item.score}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* --- SECURITY --- */}
        <section id="security" className="py-24 px-6 border-t border-border bg-muted/40">
          <div className="max-w-7xl mx-auto text-center">
            <ShieldCheck size={48} className="text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold mb-4 text-foreground">Enterprise Grade Security & Controls</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
              ReNew implements granular security structures through SSO, SAML, Edge token verification, and Role-Based Access Control.
            </p>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="p-6 bg-card border border-border rounded-2xl text-left">
                <h4 className="font-bold text-lg text-foreground mb-2">SSO & Google MFA</h4>
                <p className="text-muted-foreground text-sm">Protected via Firebase Authentication, supporting multi-factor tokens and secure OAuth popups.</p>
              </div>
              <div className="p-6 bg-card border border-border rounded-2xl text-left">
                <h4 className="font-bold text-lg text-foreground mb-2">Server Session Cookies</h4>
                <p className="text-muted-foreground text-sm">HTTP-only local session cookies generated via signed jose JWT tokens. Restricts JS hijacking vectors.</p>
              </div>
              <div className="p-6 bg-card border border-border rounded-2xl text-left">
                <h4 className="font-bold text-lg text-foreground mb-2">Fine-Grained RBAC</h4>
                <p className="text-muted-foreground text-sm">Strict endpoint and database row limits mapping roles: ADMIN, MANAGER, and operational USERs.</p>
              </div>
            </div>
          </div>
        </section>

        {/* --- FOOTER --- */}
        <footer className="py-12 border-t border-border text-center text-muted-foreground text-sm">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <span className="font-bold text-foreground/80">© 2026 ReNew. All rights reserved.</span>
            <div className="flex gap-6">
              <span className="hover:text-foreground cursor-pointer">Security SOW</span>
              <span className="hover:text-foreground cursor-pointer">Privacy Guidelines</span>
              <span className="hover:text-foreground cursor-pointer">API Agreement</span>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  // 2. AUTHENTICATED RBAC DASHBOARD
  return (
    <div className="min-h-screen bg-background text-foreground font-sans flex flex-col selection:bg-primary/20">

      {/* Top Testing Header Warning */}
      <div className="bg-yellow-500/10 border-b border-yellow-500/20 px-6 py-2 flex items-center justify-between text-yellow-700 dark:text-yellow-400 text-xs">
        <div className="flex items-center gap-2">
          <AlertTriangle size={14} className="shrink-0 animate-pulse" />
          <span><strong>RBAC Testing Console Enabled:</strong> Use the role switcher widget to toggle database permissions and modify views.</span>
        </div>
        <div className="hidden sm:flex items-center gap-3">
          <span className="font-semibold">Current Session ID:</span>
          <span className="font-mono bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/30 text-[10px]">{user.user_id.slice(0, 8)}...</span>
        </div>
      </div>

      {/* --- DASHBOARD HEADER --- */}
      <header className="border-b border-border bg-background/65 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/30">
              <Zap size={18} className="text-primary-foreground fill-current" />
            </div>
            <div>
              <span className="text-md font-bold tracking-tight text-foreground">ReNew Portal</span>
              <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest leading-none">Shipment Analytics</p>
            </div>
          </div>

          {/* User profile actions */}
          <div className="flex items-center gap-4">

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  className="w-10 h-10 rounded-full bg-primary/10 border border-primary/40 flex items-center justify-center text-primary hover:bg-primary/20 transition font-bold text-sm"
                  title={user.name || user.email}
                >
                  {user.name ? user.name[0].toUpperCase() : user.email[0].toUpperCase()}
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent className="w-64" align="end">
                {/* PROFILE HEADER */}
                <div className="px-3 py-2.5 flex flex-col gap-1.5">
                  <p className="text-sm font-bold text-foreground truncate">{user.name || "Logged In User"}</p>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                    <span className={`shrink-0 text-[9px] font-extrabold tracking-wider px-2 py-0.5 rounded-full border ${roleBadgeClass(user.role)}`}>
                      {user.role}
                    </span>
                  </div>
                </div>
                <DropdownMenuSeparator />

                {/* THEME TOGGLE */}
                <DropdownMenuItem
                  onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    {mounted && resolvedTheme === "dark" ? (
                      <Moon className="h-4 w-4" />
                    ) : (
                      <Sun className="h-4 w-4" />
                    )}
                    {mounted && resolvedTheme === "dark" ? "Dark Mode" : "Light Mode"}
                  </span>
                  <span
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${mounted && resolvedTheme === "dark" ? "bg-primary" : "bg-muted-foreground/30"
                      }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${mounted && resolvedTheme === "dark" ? "translate-x-4" : "translate-x-1"
                        }`}
                    />
                  </span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />

                {/* SIGN OUT */}
                <DropdownMenuItem
                  onClick={logout}
                  className="text-red-600 dark:text-red-500 focus:text-red-600 dark:focus:text-red-500 focus:bg-red-500/10 cursor-pointer"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                  <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

          </div>
        </div>
      </header>

      {/* --- DASHBOARD GRID --- */}
      <main className="max-w-7xl mx-auto px-6 py-8 flex-1 w-full grid grid-cols-1 lg:grid-cols-4 gap-8">

        {/* --- LEFT SIDEBAR: PROFILE & TESTING CONSOLE --- */}
        <div className="lg:col-span-1 flex flex-col gap-6">

          {/* USER CARD */}
          <div className="p-6 bg-card border border-border rounded-3xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 blur-2xl rounded-full" />
            <h3 className="font-bold text-foreground text-sm mb-4 tracking-wide uppercase">Active Session</h3>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary text-2xl font-bold mb-3 shadow-inner">
                {user.name ? user.name[0].toUpperCase() : user.email[0].toUpperCase()}
              </div>
              <h4 className="font-bold text-foreground text-base">{user.name || "User Profile"}</h4>
              <p className="text-xs text-muted-foreground mb-4">{user.email}</p>

              <div className="w-full border-t border-border pt-4 flex flex-col gap-2 text-left text-xs text-muted-foreground">
                <div className="flex justify-between">
                  <span>Persona:</span>
                  <span className="font-bold text-foreground">{user.role}</span>
                </div>
                <div className="flex justify-between">
                  <span>Joined:</span>
                  <span>{new Date(user.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* TESTING WIDGET: ROLE SWITCHER (RBAC DEMO) */}
          <div className="p-6 bg-primary/5 border border-primary/30 rounded-3xl relative">
            <div className="absolute -top-3 left-4 px-2 py-0.5 bg-primary rounded text-[9px] font-extrabold uppercase tracking-wider text-primary-foreground flex items-center gap-1 shadow-md">
              <Settings2 size={10} /> Test console
            </div>
            <h3 className="font-bold text-foreground text-sm mb-2 mt-1">Instant Role Switcher</h3>
            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
              Dynamically switch your role in the Neon database to test layout controls and dashboard access levels.
            </p>

            <div className="flex flex-col gap-2.5">
              {[
                { r: "ADMIN", desc: "User list, system monitors & controls", color: "hover:bg-red-500/10 hover:border-red-500/50" },
                { r: "MANAGER", desc: "Reconciliation queues & approvals", color: "hover:bg-yellow-500/10 hover:border-yellow-500/50" },
                { r: "USER", desc: "Document ingestion & personal lists", color: "hover:bg-emerald-500/10 hover:border-emerald-500/50" }
              ].map(item => (
                <button
                  key={item.r}
                  disabled={switchingRole !== null || user.role === item.r}
                  onClick={() => handleRoleChange(item.r as any)}
                  className={`w-full p-2.5 rounded-xl border text-left flex items-start justify-between transition-all ${user.role === item.r
                    ? "bg-primary border-primary text-primary-foreground font-bold"
                    : "bg-card border-border text-foreground/80 " + item.color
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <div className="flex flex-col">
                    <span className="text-xs tracking-wider">{item.r}</span>
                    <span className={`text-[10px] mt-0.5 leading-tight font-medium ${user.role === item.r ? "text-primary-foreground/80" : "text-muted-foreground"
                      }`}>
                      {item.desc}
                    </span>
                  </div>
                  {switchingRole === item.r ? (
                    <RefreshCw size={14} className="animate-spin text-muted-foreground mt-1 shrink-0" />
                  ) : user.role === item.r ? (
                    <Check size={14} className="text-primary-foreground mt-1 shrink-0" />
                  ) : null}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* --- RIGHT CONTENT AREA --- */}
        <div className="lg:col-span-3 flex flex-col gap-8">

          {/* TABS HEADER */}
          <div className="border-b border-border pb-px flex items-center justify-between">
            <div className="flex gap-4">
              <button
                onClick={() => setActiveTab("overview")}
                className={`pb-3 text-sm font-semibold transition border-b-2 px-1 relative ${activeTab === "overview" ? "text-primary border-primary" : "text-muted-foreground border-transparent hover:text-foreground"
                  }`}
              >
                Operational Workspace
              </button>
            </div>

            <div className="text-xs text-muted-foreground flex items-center gap-2">
              <Activity size={14} className="text-primary animate-pulse" />
              <span>GCP Region: asia-south1 (Mumbai)</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${user.role}-${activeTab}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-6"
            >
              {/* =================================================== */}
              {/* 1. ADMIN USER VIEWS */}
              {/* =================================================== */}
              {user.role === "ADMIN" && (
                <>
                  {/* ADMIN STATISTICS CARDS */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 bg-card border border-border rounded-2xl">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">System Status</span>
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                      </div>
                      <h4 className="text-2xl font-bold text-foreground">Operational</h4>
                      <p className="text-xs text-muted-foreground mt-1">All ingestion clusters online</p>
                    </div>
                    <div className="p-6 bg-card border border-border rounded-2xl">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Neon DB Connections</span>
                        <Database size={16} className="text-primary" />
                      </div>
                      <h4 className="text-2xl font-bold text-foreground">4 / 20 Pools</h4>
                      <p className="text-xs text-muted-foreground mt-1">Response time: ~45ms latency</p>
                    </div>
                    <div className="p-6 bg-card border border-border rounded-2xl">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Token Usage</span>
                        <Cpu size={16} className="text-purple-600 dark:text-purple-400" />
                      </div>
                      <h4 className="text-2xl font-bold text-foreground">41.8k Tokens</h4>
                      <p className="text-xs text-muted-foreground mt-1">78% cached via Vertex Context caching</p>
                    </div>
                  </div>

                  {/* USER ADMINISTRATION DIRECTORY */}
                  <div className="p-6 bg-card border border-border rounded-3xl">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-foreground text-base">User Directory & RBAC Audit</h3>
                        <p className="text-xs text-muted-foreground">View user registration list and edit DB access rights directly.</p>
                      </div>
                      <Users size={20} className="text-primary" />
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-border text-muted-foreground uppercase tracking-widest font-bold text-[9px]">
                            <th className="py-3 px-4">User</th>
                            <th className="py-3 px-4">Email</th>
                            <th className="py-3 px-4">Joined At</th>
                            <th className="py-3 px-4">Assigned Role</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-border bg-muted/20 hover:bg-muted/40 transition">
                            <td className="py-3.5 px-4 font-semibold text-foreground flex items-center gap-2">
                              <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold">
                                {user.name ? user.name[0].toUpperCase() : "U"}
                              </span>
                              {user.name || "Active Session"}
                            </td>
                            <td className="py-3.5 px-4 text-muted-foreground">{user.email}</td>
                            <td className="py-3.5 px-4 text-muted-foreground">{new Date(user.created_at).toLocaleDateString()}</td>
                            <td className="py-3.5 px-4">
                              <span className={`px-2 py-0.5 rounded-full border font-bold text-[9px] uppercase tracking-wider ${roleBadgeClass(user.role)}`}>
                                {user.role}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-right text-muted-foreground italic">Self (Switch in sidebar)</td>
                          </tr>
                          <tr className="border-b border-border hover:bg-muted/40 transition">
                            <td className="py-3.5 px-4 font-semibold text-foreground flex items-center gap-2">
                              <span className="w-6 h-6 rounded-full bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 flex items-center justify-center text-[10px] font-bold">A</span>
                              Aditi Sharma
                            </td>
                            <td className="py-3.5 px-4 text-muted-foreground">aditi@renew.com</td>
                            <td className="py-3.5 px-4 text-muted-foreground">06/24/2026</td>
                            <td className="py-3.5 px-4">
                              <span className={`px-2 py-0.5 rounded-full border font-bold text-[9px] uppercase tracking-wider ${roleBadgeClass("MANAGER")}`}>
                                MANAGER
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <select
                                onChange={(e) => {
                                  toast.info(`Updated aditi@renew.com role to ${e.target.value}`, { description: "DB simulation complete" });
                                }}
                                className="bg-background border border-border text-foreground rounded px-2 py-1 text-[10px]"
                                defaultValue="MANAGER"
                              >
                                <option value="ADMIN">ADMIN</option>
                                <option value="MANAGER">MANAGER</option>
                                <option value="USER">USER</option>
                              </select>
                            </td>
                          </tr>
                          <tr className="border-b border-border hover:bg-muted/40 transition">
                            <td className="py-3.5 px-4 font-semibold text-foreground flex items-center gap-2">
                              <span className="w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center text-[10px] font-bold">R</span>
                              Rajesh Kumar
                            </td>
                            <td className="py-3.5 px-4 text-muted-foreground">rajesh@zelarsoft.com</td>
                            <td className="py-3.5 px-4 text-muted-foreground">06/28/2026</td>
                            <td className="py-3.5 px-4">
                              <span className={`px-2 py-0.5 rounded-full border font-bold text-[9px] uppercase tracking-wider ${roleBadgeClass("USER")}`}>
                                USER
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <select
                                onChange={(e) => {
                                  toast.info(`Updated rajesh@zelarsoft.com role to ${e.target.value}`, { description: "DB simulation complete" });
                                }}
                                className="bg-background border border-border text-foreground rounded px-2 py-1 text-[10px]"
                                defaultValue="USER"
                              >
                                <option value="ADMIN">ADMIN</option>
                                <option value="MANAGER">MANAGER</option>
                                <option value="USER">USER</option>
                              </select>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* SYSTEM LOGS */}
                  <div className="p-6 bg-card border border-border rounded-3xl">
                    <h3 className="font-bold text-foreground text-sm mb-4">GCP Ingestion Stream Audits</h3>
                    <div className="font-mono text-[11px] space-y-2 text-muted-foreground bg-muted/60 p-4 rounded-xl border border-border max-h-[160px] overflow-y-auto">
                      <p className="text-muted-foreground">[2026-07-02 10:41:02] <span className="text-primary">INFO</span> - Firebase auth token verified successfully (Edge Runtime).</p>
                      <p className="text-muted-foreground">[2026-07-02 10:41:02] <span className="text-emerald-700 dark:text-emerald-400">SUCCESS</span> - User {user.email} session established.</p>
                      <p className="text-muted-foreground">[2026-07-02 10:41:35] <span className="text-primary">INFO</span> - Initializing connection pools for Neon PostgreSQL...</p>
                      <p className="text-muted-foreground">[2026-07-02 10:41:36] <span className="text-purple-600 dark:text-purple-400">DEBUG</span> - Query completed: SELECT COUNT(*) FROM "users"; (duration: 38ms)</p>
                      <p className="text-muted-foreground">[2026-07-02 10:42:01] <span className="text-primary">INFO</span> - langgraph: Executing extraction node on document bundle #B892</p>
                    </div>
                  </div>
                </>
              )}

              {/* =================================================== */}
              {/* 2. MANAGER VIEWS */}
              {/* =================================================== */}
              {user.role === "MANAGER" && (
                <>
                  {/* MANAGER STATS CARDS */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 bg-card border border-border rounded-2xl">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Audit Queue</span>
                        <FileSearch size={16} className="text-yellow-600 dark:text-yellow-400" />
                      </div>
                      <h4 className="text-2xl font-bold text-foreground">5 Documents</h4>
                      <p className="text-xs text-muted-foreground mt-1">Pending Maker-Checker confirmation</p>
                    </div>
                    <div className="p-6 bg-card border border-border rounded-2xl">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Avg. Accuracy</span>
                        <BarChart3 size={16} className="text-primary" />
                      </div>
                      <h4 className="text-2xl font-bold text-foreground">99.1% Confidence</h4>
                      <p className="text-xs text-muted-foreground mt-1">Above target threshold (+1.1%)</p>
                    </div>
                    <div className="p-6 bg-card border border-border rounded-2xl">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Auto-Reconciled</span>
                        <CheckCircle2 size={16} className="text-emerald-700 dark:text-emerald-400" />
                      </div>
                      <h4 className="text-2xl font-bold text-foreground">89.4%</h4>
                      <p className="text-xs text-muted-foreground mt-1">No human intervention required</p>
                    </div>
                  </div>

                  {/* MANAGER WORKFLOW VERIFICATION QUEUE */}
                  <div className="p-6 bg-card border border-border rounded-3xl">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-bold text-foreground text-base">Shipment Reconciliation Queue</h3>
                        <p className="text-xs text-muted-foreground font-medium">Verify PO quantities matching GRN invoices before SAP submission.</p>
                      </div>
                      <span className="px-3 py-1 bg-yellow-500/10 border border-yellow-500/30 text-yellow-700 dark:text-yellow-400 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        Verification Required
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="border-b border-border text-muted-foreground uppercase tracking-widest font-bold text-[9px]">
                            <th className="py-3 px-4">Shipment ID</th>
                            <th className="py-3 px-4">Documents</th>
                            <th className="py-3 px-4">Supplier</th>
                            <th className="py-3 px-4">Conf. Score</th>
                            <th className="py-3 px-4">Discrepancy</th>
                            <th className="py-3 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-border hover:bg-muted/20 transition">
                            <td className="py-3.5 px-4 font-mono font-bold text-foreground">#SHIP-9908</td>
                            <td className="py-3.5 px-4 text-muted-foreground">Invoice, PO, E-Way Bill</td>
                            <td className="py-3.5 px-4 text-foreground/80">Waaree Solar Ltd.</td>
                            <td className="py-3.5 px-4 text-yellow-700 dark:text-yellow-400 font-semibold font-mono">92.4%</td>
                            <td className="py-3.5 px-4">
                              <span className="text-red-600 dark:text-red-400 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20 font-bold text-[10px]">
                                Qty: 2000 vs 1980
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <button
                                onClick={() => toast.success("Approved Waaree Solar shipment data reconciliation")}
                                className="px-3 py-1 bg-primary hover:bg-primary/90 text-primary-foreground rounded font-bold text-[10px]"
                              >
                                Approve
                              </button>
                            </td>
                          </tr>
                          <tr className="border-b border-border hover:bg-muted/20 transition">
                            <td className="py-3.5 px-4 font-mono font-bold text-foreground">#SHIP-9909</td>
                            <td className="py-3.5 px-4 text-muted-foreground">Invoice, E-Way Bill</td>
                            <td className="py-3.5 px-4 text-foreground/80">Goldi Green Energy</td>
                            <td className="py-3.5 px-4 text-emerald-700 dark:text-emerald-400 font-semibold font-mono">98.9%</td>
                            <td className="py-3.5 px-4 text-muted-foreground font-medium">None</td>
                            <td className="py-3.5 px-4 text-right">
                              <button
                                onClick={() => toast.success("Approved Goldi Green shipment data reconciliation")}
                                className="px-3 py-1 bg-primary hover:bg-primary/90 text-primary-foreground rounded font-bold text-[10px]"
                              >
                                Approve
                              </button>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </>
              )}

              {/* =================================================== */}
              {/* 3. USER VIEWS */}
              {/* =================================================== */}
              {user.role === "USER" && (
                <>
                  {/* USER STATS CARDS */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 bg-card border border-border rounded-2xl">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">My Ingested Docs</span>
                        <FileText size={16} className="text-primary" />
                      </div>
                      <h4 className="text-2xl font-bold text-foreground">{myDocs.length} Uploaded</h4>
                      <p className="text-xs text-muted-foreground mt-1">Processed in the last 24h</p>
                    </div>
                    <div className="p-6 bg-card border border-border rounded-2xl">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Reconciled</span>
                        <CheckCircle2 size={16} className="text-emerald-700 dark:text-emerald-400" />
                      </div>
                      <h4 className="text-2xl font-bold text-foreground">{myDocs.filter(d => d.status === "Reconciled").length} Successful</h4>
                      <p className="text-xs text-muted-foreground mt-1">Ready for ERP import</p>
                    </div>
                    <div className="p-6 bg-card border border-border rounded-2xl">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">GCP Bucket Uploads</span>
                        <UploadCloud size={16} className="text-purple-600 dark:text-purple-400" />
                      </div>
                      <h4 className="text-2xl font-bold text-foreground">4.1 MB</h4>
                      <p className="text-xs text-muted-foreground mt-1">Storage quota: 5.0 GB free</p>
                    </div>
                  </div>

                  {/* FILE UPLOAD ZONE */}
                  <div className="p-6 bg-card border border-border rounded-3xl">
                    <h3 className="font-bold text-foreground text-base mb-2">Upload Shipment Bundle</h3>
                    <p className="text-xs text-muted-foreground mb-6">Drop commercial invoices, packing lists, or e-way bills. Extraction agents run automatically.</p>

                    <label className="border-2 border-dashed border-border hover:border-primary/50 bg-muted/40 rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition group">
                      <input
                        type="file"
                        className="hidden"
                        onChange={simulateUpload}
                        disabled={uploading}
                        accept=".pdf,.xlsx,.csv,.png"
                      />

                      {uploading ? (
                        <>
                          <RefreshCw className="h-10 w-10 text-primary animate-spin mb-3" />
                          <span className="text-sm font-semibold text-foreground">Executing Classification Agents...</span>
                          <span className="text-xs text-muted-foreground mt-1">Splitting and classifying document chunks.</span>
                        </>
                      ) : (
                        <>
                          <UploadCloud className="h-10 w-10 text-muted-foreground group-hover:text-primary transition mb-3" />
                          <span className="text-sm font-semibold text-foreground">Click to Upload Document</span>
                          <span className="text-xs text-muted-foreground mt-1">PDF, XLSX, CSV up to 10MB</span>
                        </>
                      )}
                    </label>
                  </div>

                  {/* USER EXTRACTED DOCUMENTS LIST */}
                  <div className="p-6 bg-card border border-border rounded-3xl">
                    <h3 className="font-bold text-foreground text-sm mb-4">My Extraction Status</h3>

                    <div className="flex flex-col gap-3">
                      {myDocs.map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between p-4 bg-muted/60 border border-border rounded-2xl">
                          <div className="flex items-center gap-3">
                            <FileText size={20} className="text-muted-foreground" />
                            <div>
                              <p className="text-sm font-semibold text-foreground">{doc.name}</p>
                              <p className="text-xs text-muted-foreground">{doc.size}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-6">
                            <div className="text-right">
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${doc.status === "Reconciled"
                                ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20"
                                : "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border border-yellow-500/20"
                                }`}>
                                {doc.status}
                              </span>
                              <p className="text-xs font-mono font-bold text-foreground/80 mt-1">Confidence: {doc.score}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </main>

      {/* --- DASHBOARD FOOTER --- */}
      <footer className="py-6 border-t border-border text-center text-muted-foreground text-xs mt-auto">
        <p>© 2026 ReNew. Authenticated under Role-Based Access Control.</p>
      </footer>
    </div>
  );
}