import type React from 'react';
import type { Member } from './membersData';
import type { Article, ArticleBlock, ArticleBlockType, CoverFormat } from './App';
import {
  Calendar,
  Award,
  BookOpen,
  Users,
  Mail,
  Phone,
  ExternalLink,
  X,
  ShieldCheck,
  ArrowRight,
  Trash2,
  Save,
  Camera,
  Link as LinkIcon,
  Edit2,
  Eye,
  EyeOff,
  LogOut,
  LayoutDashboard,
  TrendingUp,
  FileText,
  HelpCircle,
  Building2,
  Globe,
  PenTool,
  Lock as LockIcon,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  Briefcase,
  ArrowUp,
  ArrowDown,
  Plus,
  List,
  Heading2,
  Columns2,
  Quote,
  Type,
  Inbox,
  Clock,
  RefreshCw
} from 'lucide-react';
import {
  getSocias,
  saveSocia,
  deleteSocia,
  getArticulos,
  saveArticulo,
  deleteArticulo,
  updateSolicitudEstado,
  deleteSolicitud,
  optimizeImageForWeb,
  uploadImageToServer,
  type SolicitudItem,
  type SolicitudEstado
} from './services/api';

type _KeepTypes = [ArticleBlockType];
void (null as unknown as _KeepTypes);

export interface AdminPortalProps {
  membersList: Member[];
  setMembersList: React.Dispatch<React.SetStateAction<Member[]>>;
  articlesList: Article[];
  setArticlesList: React.Dispatch<React.SetStateAction<Article[]>>;
  solicitudesList: SolicitudItem[];
  setSolicitudesList: React.Dispatch<React.SetStateAction<SolicitudItem[]>>;
  editorBlocks: ArticleBlock[];
  setEditorBlocks: React.Dispatch<React.SetStateAction<ArticleBlock[]>>;
  memberTags: string[];
  setMemberTags: React.Dispatch<React.SetStateAction<string[]>>;
  editingMember: Member | null;
  setEditingMember: React.Dispatch<React.SetStateAction<Member | null>>;
  editingArticle: Article | null;
  setEditingArticle: React.Dispatch<React.SetStateAction<Article | null>>;
  coverFormat: CoverFormat;
  setCoverFormat: React.Dispatch<React.SetStateAction<CoverFormat>>;
  coverPos: { x: number; y: number };
  setCoverPos: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
  memberPhotoPos: { x: number; y: number };
  setMemberPhotoPos: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>;
  solicitudesFilter: 'todas' | 'pendientes' | 'afiliacion' | 'opentowork' | 'articulo';
  setSolicitudesFilter: React.Dispatch<React.SetStateAction<'todas' | 'pendientes' | 'afiliacion' | 'opentowork' | 'articulo'>>;
  setIsStatusDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsCategoryDropdownOpen: React.Dispatch<React.SetStateAction<boolean>>;
  [key: string]: any;
}

export default function AdminPortal(props: AdminPortalProps) {
  const {
    adminSubTab,
    articleCover,
    articlesList,
    confirmDeleteArticleId,
    confirmDeleteInEditor,
    confirmDeleteMemberId,
    confirmDeleteSolicitudId,
    coverDragOrigin,
    coverFormat,
    coverPos,
    currentAdminUser,
    deletingItemId,
    editingArticle,
    editingMember,
    editorBlocks,
    editorCategory,
    editorStatus,
    handleLogin,
    handleLogout,
    isAddingTag,
    isCategoryDropdownOpen,
    isDraggingCover,
    isDraggingMemberPhoto,
    isLoadingSolicitudes,
    isLoggedIn,
    isLoggingIn,
    isPreviewUnsavedNew,
    isSavingMember,
    isStatusDropdownOpen,
    isUploadingMemberPhoto,
    loginEmail,
    loginError,
    loginPassword,
    memberDragOrigin,
    memberIsFounder,
    memberPhoto,
    memberPhotoPos,
    memberTags,
    membersList,
    newTagInput,
    refreshSolicitudes,
    rememberMe,
    setActiveTab,
    setAdminPreviewOrigin,
    setAdminSubTab,
    setArticleCover,
    setArticlesList,
    setConfirmDeleteArticleId,
    setConfirmDeleteInEditor,
    setConfirmDeleteMemberId,
    setConfirmDeleteSolicitudId,
    setCoverDragOrigin,
    setCoverFormat,
    setCoverPos,
    setDeletingItemId,
    setEditingArticle,
    setEditingMember,
    setEditorBlocks,
    setEditorCategory,
    setEditorStatus,
    setIsAddingTag,
    setIsCategoryDropdownOpen,
    setIsDraggingCover,
    setIsDraggingMemberPhoto,
    setIsPreviewUnsavedNew,
    setIsSavingMember,
    setIsStatusDropdownOpen,
    setIsUploadingMemberPhoto,
    setLoginEmail,
    setLoginError,
    setLoginPassword,
    setMemberDragOrigin,
    setMemberIsFounder,
    setMemberPhoto,
    setMemberPhotoPos,
    setMemberTags,
    setMembersList,
    setNewTagInput,
    setRememberMe,
    setSelectedArticle,
    setSelectedMember,
    setShowPassword,
    setSolicitudesFilter,
    setSolicitudesList,
    setUpdatingSolicitudId,
    showAdminToast,
    showPassword,
    solicitudesBackendPending,
    solicitudesFilter,
    solicitudesList,
    updatingSolicitudId,
    formatShortDateEs,
    formatLongDateEs,
    getArticleBlocks,
    WhatsappIcon,
    buildImageUrlWithMeta,
    formatLastEditedEs
  } = props;

  return (
    <>
      {
          isLoggedIn ? (
            <div style={{ backgroundColor: '#FAF8FC', minHeight: '100vh', display: 'flex' }}>
              {/* SIDEBAR LATERAL (ALINEADO CON PALETA Y ESTÉTICA WIC) */}
              <aside style={{ 
                width: '270px', 
                backgroundColor: '#FFFFFF', 
                borderRight: '1px solid rgba(175, 29, 170, 0.12)', 
                padding: '1.75rem 1.25rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                flexShrink: 0,
                boxShadow: '4px 0 24px rgba(10, 17, 40, 0.03)'
              }}>
                <div>
                  {/* LOGO E INDICADOR BIENVENIDO A TU ADMIN PORTAL */}
                  <div style={{ marginBottom: '2.5rem', padding: '0.25rem 0.5rem' }}>
                    <span style={{ color: '#af1daa', fontSize: '0.68rem', fontWeight: '800', letterSpacing: '1.5px', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>
                      WIC COLOMBIA
                    </span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <div style={{ backgroundColor: '#af1daa', color: '#FFF', padding: '0.45rem', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 12px rgba(175, 29, 170, 0.3)' }}>
                        <Building2 size={18} />
                      </div>
                      <div>
                        <span style={{ color: '#1E1B4B', fontSize: '1.25rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '800', display: 'block', lineHeight: '1.1' }}>
                          Admin Portal
                        </span>
                      </div>
                    </div>
                  </div>

                  <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {/* BOTÓN DASHBOARD */}
                    <button 
                      onClick={() => setAdminSubTab('dashboard')}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.75rem', 
                        width: '100%', 
                        padding: '0.75rem 1rem', 
                        backgroundColor: adminSubTab === 'dashboard' ? '#af1daa' : 'transparent', 
                        color: adminSubTab === 'dashboard' ? '#FFFFFF' : '#475569', 
                        border: 'none', 
                        borderRadius: '8px', 
                        fontWeight: '700',
                        fontSize: '0.85rem',
                        textAlign: 'left',
                        cursor: 'pointer',
                        boxShadow: adminSubTab === 'dashboard' ? '0 4px 14px rgba(175, 29, 170, 0.3)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => { if (adminSubTab !== 'dashboard') { e.currentTarget.style.backgroundColor = 'rgba(175, 29, 170, 0.08)'; e.currentTarget.style.color = '#af1daa'; } }}
                      onMouseLeave={(e) => { if (adminSubTab !== 'dashboard') { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#475569'; } }}
                    >
                      <LayoutDashboard size={18} /> Dashboard
                    </button>

                    {/* BOTÓN MIEMBROS */}
                    <button 
                      onClick={() => setAdminSubTab('members-list')}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.75rem', 
                        width: '100%', 
                        padding: '0.75rem 1rem', 
                        backgroundColor: adminSubTab === 'members-list' || adminSubTab === 'member-editor' ? '#af1daa' : 'transparent', 
                        color: adminSubTab === 'members-list' || adminSubTab === 'member-editor' ? '#FFFFFF' : '#475569', 
                        border: 'none', 
                        borderRadius: '8px', 
                        fontWeight: '700',
                        fontSize: '0.85rem',
                        textAlign: 'left',
                        cursor: 'pointer',
                        boxShadow: adminSubTab === 'members-list' || adminSubTab === 'member-editor' ? '0 4px 14px rgba(175, 29, 170, 0.3)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => { if (adminSubTab !== 'members-list' && adminSubTab !== 'member-editor') { e.currentTarget.style.backgroundColor = 'rgba(175, 29, 170, 0.08)'; e.currentTarget.style.color = '#af1daa'; } }}
                      onMouseLeave={(e) => { if (adminSubTab !== 'members-list' && adminSubTab !== 'member-editor') { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#475569'; } }}
                    >
                      <Users size={18} /> Miembros
                    </button>

                    {/* BOTÓN BLOG */}
                    <button 
                      onClick={() => setAdminSubTab('blog-list')}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.75rem', 
                        width: '100%', 
                        padding: '0.75rem 1rem', 
                        backgroundColor: adminSubTab === 'blog-list' || adminSubTab === 'blog-editor' ? '#af1daa' : 'transparent', 
                        color: adminSubTab === 'blog-list' || adminSubTab === 'blog-editor' ? '#FFFFFF' : '#475569', 
                        border: 'none', 
                        borderRadius: '8px', 
                        fontWeight: '700',
                        fontSize: '0.85rem',
                        textAlign: 'left',
                        cursor: 'pointer',
                        boxShadow: adminSubTab === 'blog-list' || adminSubTab === 'blog-editor' ? '0 4px 14px rgba(175, 29, 170, 0.3)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => { if (adminSubTab !== 'blog-list' && adminSubTab !== 'blog-editor') { e.currentTarget.style.backgroundColor = 'rgba(175, 29, 170, 0.08)'; e.currentTarget.style.color = '#af1daa'; } }}
                      onMouseLeave={(e) => { if (adminSubTab !== 'blog-list' && adminSubTab !== 'blog-editor') { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#475569'; } }}
                    >
                      <BookOpen size={18} /> Blog
                    </button>

                    {/* BOTÓN SOLICITUDES */}
                    <button 
                      onClick={() => {
                        setAdminSubTab('solicitudes');
                        refreshSolicitudes();
                      }}
                      style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'space-between',
                        gap: '0.75rem', 
                        width: '100%', 
                        padding: '0.75rem 1rem', 
                        backgroundColor: adminSubTab === 'solicitudes' ? '#af1daa' : 'transparent', 
                        color: adminSubTab === 'solicitudes' ? '#FFFFFF' : '#475569', 
                        border: 'none', 
                        borderRadius: '8px', 
                        fontWeight: '700',
                        fontSize: '0.85rem',
                        textAlign: 'left',
                        cursor: 'pointer',
                        boxShadow: adminSubTab === 'solicitudes' ? '0 4px 14px rgba(175, 29, 170, 0.3)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => { if (adminSubTab !== 'solicitudes') { e.currentTarget.style.backgroundColor = 'rgba(175, 29, 170, 0.08)'; e.currentTarget.style.color = '#af1daa'; } }}
                      onMouseLeave={(e) => { if (adminSubTab !== 'solicitudes') { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#475569'; } }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
                        <Inbox size={18} /> Solicitudes
                      </span>
                      {solicitudesList.filter(s => s.estado === 'pendiente').length > 0 && (
                        <span style={{
                          backgroundColor: adminSubTab === 'solicitudes' ? '#FFFFFF' : '#af1daa',
                          color: adminSubTab === 'solicitudes' ? '#af1daa' : '#FFFFFF',
                          fontSize: '0.7rem',
                          fontWeight: '800',
                          padding: '0.12rem 0.5rem',
                          borderRadius: '9999px',
                          minWidth: '20px',
                          textAlign: 'center'
                        }}>
                          {solicitudesList.filter(s => s.estado === 'pendiente').length}
                        </span>
                      )}
                    </button>
                  </nav>
                </div>

                <div style={{ borderTop: '1px solid rgba(175, 29, 170, 0.12)', paddingTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  <button 
                    onClick={() => {
                      setActiveTab('inicio');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.75rem', 
                      width: '100%', 
                      padding: '0.65rem 0.85rem', 
                      backgroundColor: 'rgba(175, 29, 170, 0.06)', 
                      color: '#af1daa', 
                      border: '1px solid rgba(175, 29, 170, 0.2)', 
                      borderRadius: '8px',
                      fontWeight: '700',
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(175, 29, 170, 0.12)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(175, 29, 170, 0.06)'}
                  >
                    <Globe size={16} /> Ver Web Pública
                  </button>

                  <a 
                    href="https://wa.me/51913330912?text=Hola%2C%20necesito%20soporte%20t%C3%A9cnico%20en%20la%20Intranet%20de%20WIC%20Colombia"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.75rem', 
                      width: '100%', 
                      padding: '0.55rem 0.85rem', 
                      backgroundColor: 'transparent', 
                      color: '#64748B', 
                      border: 'none', 
                      borderRadius: '8px',
                      fontWeight: '600',
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      textDecoration: 'none',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#af1daa'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}
                  >
                    <HelpCircle size={16} /> Soporte Técnico
                  </a>

                  <button 
                    onClick={handleLogout}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.75rem', 
                      width: '100%', 
                      padding: '0.55rem 0.85rem', 
                      backgroundColor: 'transparent', 
                      color: '#EF4444', 
                      border: 'none', 
                      borderRadius: '8px',
                      fontWeight: '700',
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FEE2E2'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <LogOut size={16} /> Cerrar Sesión
                  </button>
                </div>
              </aside>

              {/* CONTENIDO PRINCIPAL SEGÚN SUBTAB */}
              <main style={{ flex: 1, padding: '2.5rem 3rem', overflowY: 'auto' }}>
                
                {/* VISTA 4: LISTADO DE MIEMBROS (ADMIN PORTAL WIC) */}
                {adminSubTab === 'members-list' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                      <div>
                        <h1 style={{ color: '#1E1B4B', fontSize: '2.5rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '800', marginBottom: '0.25rem' }}>
                          Miembros
                        </h1>
                        <p style={{ color: '#64748B', fontSize: '0.95rem' }}>
                          Directorio de abogadas y líderes de cumplimiento en WIC Colombia.
                        </p>
                      </div>
                      <button 
                        className="btn btn-fuchsia"
                        onClick={() => {
                          setEditingMember(null);
                          setMemberPhoto(null);
                          setMemberTags(['Compliance Bancario', 'Ley de Protección de Datos', 'Fintech']);
                          setMemberIsFounder(false);
                          setNewTagInput('');
                          setIsAddingTag(false);
                          setAdminSubTab('member-editor');
                        }}
                        style={{ fontSize: '0.85rem', padding: '0.75rem 1.5rem', backgroundColor: '#af1daa', fontWeight: '700', letterSpacing: '0.5px', borderRadius: '8px' }}
                      >
                        + NUEVO MIEMBRO
                      </button>
                    </div>

                    {/* TARJETAS DE MÉTRICAS COMPONENTES MIEMBROS (100% REALES) */}
                    {(() => {
                      const completeCount = membersList.filter(m => Boolean(m.name && m.role && m.photo && m.complianceExperience && m.linkedin)).length;
                      const completePct = membersList.length > 0 ? Math.round((completeCount / membersList.length) * 100) : 0;
                      const activeAreasCount = new Set(membersList.flatMap(m => m.tags || []).filter(Boolean)).size;
                      return (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem', backgroundColor: '#FFFFFF', padding: '1.5rem 1.75rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)' }}>
                          <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0' }}>
                            <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>TOTAL MIEMBROS</span>
                            <h2 style={{ fontSize: '2.2rem', color: '#af1daa', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{membersList.length}</h2>
                          </div>
                          <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0', paddingLeft: '0.5rem' }}>
                            <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>FUNDADORAS ACTIVAS</span>
                            <h2 style={{ fontSize: '2.2rem', color: '#1E1B4B', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{membersList.filter(m => m.isFoundingMember).length}</h2>
                          </div>
                          <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0', paddingLeft: '0.5rem' }}>
                            <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>PERFILES COMPLETOS</span>
                            <h2 style={{ fontSize: '2.2rem', color: '#15803D', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{completePct}%</h2>
                          </div>
                          <div style={{ paddingLeft: '0.5rem' }}>
                            <span style={{ color: '#af1daa', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>ESPECIALIDADES ACTIVAS</span>
                            <h2 style={{ fontSize: '2.2rem', color: '#af1daa', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{activeAreasCount}</h2>
                          </div>
                        </div>
                      );
                    })()}

                    {/* TABLA DE MIEMBROS */}
                    <div style={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', overflow: 'hidden', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                        <thead>
                          <tr style={{ backgroundColor: '#FAF5FF', borderBottom: '1px solid rgba(175, 29, 170, 0.12)', color: '#64748B', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            <th style={{ padding: '1rem 1.25rem' }}>MIEMBRO</th>
                            <th style={{ padding: '1rem 0.85rem' }}>ESTADO</th>
                            <th style={{ padding: '1rem 0.85rem' }}>FECHA</th>
                            <th style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>ACCIONES</th>
                          </tr>
                        </thead>
                        <tbody>
                          {membersList.map((member, index) => {
                            const isConfirmingDelete = confirmDeleteMemberId === member.id;
                            const isDeletingThis = deletingItemId === member.id;
                            return (
                            <tr
                              key={member.id || index}
                              style={{
                                backgroundColor: isConfirmingDelete ? '#FEF2F2' : 'transparent',
                                borderBottom: isConfirmingDelete ? '1px solid #FECACA' : '1px solid #F1F5F9',
                                transition: 'all 0.2s ease'
                              }}
                              onMouseEnter={(e) => { if (!isConfirmingDelete) e.currentTarget.style.backgroundColor = 'rgba(175, 29, 170, 0.02)'; }}
                              onMouseLeave={(e) => { if (!isConfirmingDelete) e.currentTarget.style.backgroundColor = 'transparent'; }}
                            >
                              <td style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <img src={member.photo} alt={member.name} style={{ width: '46px', height: '46px', borderRadius: '8px', objectFit: 'cover', border: isConfirmingDelete ? '2px solid #EF4444' : '1px solid #E2E8F0' }} />
                                <div>
                                  <div style={{ fontWeight: '700', color: isConfirmingDelete ? '#991B1B' : '#1E1B4B', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    {member.name}
                                    {member.isFoundingMember && (
                                      <span style={{ 
                                        background: 'linear-gradient(135deg, #1E293B 0%, #475569 100%)', 
                                        color: '#F8FAFC', 
                                        padding: '0.15rem 0.55rem', 
                                        borderRadius: '9999px', 
                                        fontSize: '0.65rem', 
                                        fontWeight: '800', 
                                        letterSpacing: '0.5px',
                                        border: '1px solid #94A3B8'
                                      }}>
                                        ★ FUNDADORA VIP
                                      </span>
                                    )}
                                  </div>
                                  <div style={{ color: isConfirmingDelete ? '#DC2626' : '#af1daa', fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase' }}>{member.role}</div>
                                </div>
                              </td>
                              {isConfirmingDelete ? (
                                <td colSpan={3} style={{ padding: '0.85rem 1.25rem', textAlign: 'right' }}>
                                  <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.75rem', flexWrap: 'wrap' }}>
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#B91C1C', fontWeight: '700', fontSize: '0.82rem' }}>
                                      <AlertTriangle size={16} style={{ color: '#DC2626', flexShrink: 0 }} />
                                      ¿Seguro que quieres eliminar este miembro?
                                    </span>
                                    <button
                                      type="button"
                                      disabled={isDeletingThis}
                                      onClick={() => setConfirmDeleteMemberId(null)}
                                      style={{
                                        padding: '0.42rem 0.9rem',
                                        backgroundColor: '#FFFFFF',
                                        color: '#475569',
                                        border: '1px solid #CBD5E1',
                                        borderRadius: '6px',
                                        fontSize: '0.76rem',
                                        fontWeight: '700',
                                        cursor: 'pointer'
                                      }}
                                    >
                                      Cancelar
                                    </button>
                                    <button
                                      type="button"
                                      disabled={isDeletingThis}
                                      onClick={async () => {
                                        setDeletingItemId(member.id);
                                        try {
                                          await deleteSocia(member.db_id || member.slug || member.id);
                                          const fresh = await getSocias();
                                          setMembersList(fresh);
                                          setConfirmDeleteMemberId(null);
                                          showAdminToast('Miembro eliminado', `El perfil de ${member.name} fue retirado del directorio.`, 'success');
                                        } catch (err) {
                                          console.error("Error al eliminar socia en servidor:", err);
                                          showAdminToast('No se pudo eliminar el perfil', err instanceof Error ? err.message : 'Error de conexión con el servidor.', 'error');
                                        } finally {
                                          setDeletingItemId(null);
                                        }
                                      }}
                                      style={{
                                        padding: '0.42rem 0.95rem',
                                        backgroundColor: '#DC2626',
                                        color: '#FFFFFF',
                                        border: 'none',
                                        borderRadius: '6px',
                                        fontSize: '0.76rem',
                                        fontWeight: '700',
                                        cursor: isDeletingThis ? 'wait' : 'pointer',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.35rem',
                                        boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)'
                                      }}
                                    >
                                      <Trash2 size={14} /> {isDeletingThis ? 'Eliminando...' : 'Sí, eliminar'}
                                    </button>
                                  </div>
                                </td>
                              ) : (
                                <>
                                  <td style={{ padding: '1rem 0.85rem' }}>
                                    <span style={{ color: '#166534', backgroundColor: 'rgba(34, 197, 94, 0.1)', padding: '0.25rem 0.65rem', borderRadius: '9999px', fontSize: '0.72rem', fontWeight: '700', letterSpacing: '0.5px', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                      <span style={{ width: '6px', height: '6px', backgroundColor: '#22C55E', borderRadius: '50%' }} />
                                      PUBLICADO
                                    </span>
                                  </td>
                                  <td style={{ padding: '1rem 0.85rem', color: '#64748B', fontSize: '0.82rem', fontWeight: '600' }}>
                                    {formatShortDateEs(member.createdAt)}
                                  </td>
                                  <td style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>
                                    <div style={{ display: 'inline-flex', gap: '0.85rem', color: '#64748B' }}>
                                      <span onClick={() => {
                                        setEditingMember(member);
                                        setMemberPhoto(member.photo);
                                        setMemberTags(member.tags && member.tags.length > 0 ? [...member.tags] : ['Compliance']);
                                        setMemberIsFounder(!!member.isFoundingMember);
                                        setNewTagInput('');
                                        setIsAddingTag(false);
                                        setAdminSubTab('member-editor');
                                      }} title="Editar" style={{ cursor: 'pointer', transition: 'color 0.15s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#af1daa'} onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}><Edit2 size={16} /></span>
                                      <span onClick={() => setSelectedMember(member)} title="Ver Perfil" style={{ cursor: 'pointer', transition: 'color 0.15s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#af1daa'} onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}><Eye size={16} /></span>
                                      <span onClick={() => setConfirmDeleteMemberId(member.id)} title="Eliminar" style={{ cursor: 'pointer', transition: 'color 0.15s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#EF4444'} onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}><Trash2 size={16} /></span>
                                    </div>
                                  </td>
                                </>
                              )}
                            </tr>
                            );
                          })}
                        </tbody>
                      </table>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.25rem', borderTop: '1px solid #F1F5F9', color: '#94A3B8', fontSize: '0.75rem' }}>
                        <span>MOSTRANDO {membersList.length} DE {membersList.length} MIEMBROS</span>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: '#af1daa', fontWeight: '700' }}>
                          <span style={{ color: '#af1daa', textDecoration: 'underline' }}>01</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* VISTA 5: EDITAR / PERFIL DEL MIEMBRO (SEGÚN MAQUETA IMAGEN USUARIO: PERFIL DEL MIEMBRO) */}
                {adminSubTab === 'member-editor' && (
                  <div>
                    {/* BREADCRUMB, BOTÓN VOLVER & ACCIONES SUPERIORES */}
                    <button 
                      onClick={() => setAdminSubTab('members-list')} 
                      style={{ 
                        background: 'none', 
                        border: 'none', 
                        color: '#af1daa', 
                        fontSize: '0.9rem', 
                        fontWeight: '700', 
                        cursor: 'pointer', 
                        marginBottom: '0.75rem', 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '0.4rem' 
                      }}
                    >
                      ← Volver al Listado de Miembros
                    </button>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                      <div>
                        <span style={{ color: '#64748B', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                          DIRECTORIO &gt; <span style={{ color: '#af1daa' }}>EDITAR PERFIL</span>
                        </span>
                        <h1 style={{ color: '#af1daa', fontSize: '2.8rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '700', marginTop: '0.2rem' }}>
                          Perfil del Miembro
                        </h1>
                      </div>
                      <div style={{ display: 'flex', gap: '1rem' }}>
                        <button 
                          onClick={() => {
                            if (editingMember && editingMember.id) {
                              setConfirmDeleteInEditor(true);
                            } else {
                              setAdminSubTab('members-list');
                            }
                          }}
                          style={{ 
                            padding: '0.75rem 1.25rem', 
                            backgroundColor: confirmDeleteInEditor ? '#FEF2F2' : '#FFFFFF', 
                            color: confirmDeleteInEditor ? '#DC2626' : '#af1daa', 
                            border: confirmDeleteInEditor ? '1px solid #DC2626' : '1px solid #af1daa', 
                            borderRadius: '4px', 
                            fontWeight: '700', 
                            fontSize: '0.8rem',
                            letterSpacing: '0.5px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                          }}
                        >
                          <Trash2 size={16} /> ELIMINAR MIEMBRO
                        </button>
                        <button 
                          disabled={isSavingMember || isUploadingMemberPhoto}
                          onClick={async () => {
                            if (isSavingMember) return;
                            const nameInput = (document.getElementById('input-member-name') as HTMLInputElement)?.value;
                            const roleInput = (document.getElementById('input-member-role') as HTMLInputElement)?.value;
                            const bioInput = (document.getElementById('input-member-bio') as HTMLTextAreaElement)?.value;
                            const linkedinInput = (document.getElementById('input-member-linkedin') as HTMLInputElement)?.value;

                            const newName = (nameInput || (editingMember ? editingMember.name : '')).trim();
                            if (!newName) {
                              showAdminToast('Falta el nombre completo', 'Por favor ingresa el nombre de la socia antes de guardar.', 'error');
                              return;
                            }

                            const newRole = (roleInput || (editingMember ? editingMember.role : 'SOCIA AFILIADA')).trim();
                            const newBio = (bioInput || (editingMember ? (editingMember.complianceExperience || '') : 'Perfil en actualización...')).trim();
                            const newLinkedin = (linkedinInput || (editingMember ? editingMember.linkedin : 'https://linkedin.com')).trim();
                            let finalPhoto = memberPhoto || (editingMember ? editingMember.photo : '/Fotos/Miembros/ADRIANA PATRICIA GOMEZ BARAJAS.webp');
                            const finalTags = memberTags.length > 0 ? [...memberTags] : ['Compliance'];

                            setIsSavingMember(true);
                            try {
                              // Si la foto aún está en base64, subirla primero al servidor para obtener su URL pública permanente
                              if (finalPhoto.startsWith('data:image/')) {
                                finalPhoto = await uploadImageToServer(finalPhoto, 'socias');
                                setMemberPhoto(finalPhoto);
                              }
                              finalPhoto = buildImageUrlWithMeta(finalPhoto, memberPhotoPos.x, memberPhotoPos.y);

                              const isNewMember = !editingMember;
                              const nowIso = new Date().toISOString();
                              const targetId = editingMember?.id || `new-${Date.now()}`;
                              const memberPayload: Member = {
                                id: targetId,
                                db_id: editingMember?.db_id,
                                slug: editingMember?.slug,
                                name: newName.toUpperCase(),
                                role: newRole.toUpperCase(),
                                sector: editingMember?.sector || 'COMPLIANCE & GOBIERNO CORPORATIVO',
                                currentCargo: newRole,
                                complianceExperience: newBio,
                                profession: editingMember?.profession || 'ABOGADA',
                                academicBg: editingMember?.academicBg || ['Especialista en Compliance'],
                                workBg: editingMember?.workBg || [newRole],
                                linkedin: newLinkedin,
                                photo: finalPhoto,
                                tags: finalTags,
                                isFoundingMember: memberIsFounder,
                                createdAt: editingMember?.createdAt || nowIso,
                                updatedAt: nowIso,
                              };

                              await saveSocia(memberPayload, { isNew: isNewMember });
                              const freshSocias = await getSocias();
                              setMembersList(freshSocias);

                              showAdminToast(
                                isNewMember ? '¡Se subió el perfil exitosamente!' : '¡Perfil actualizado exitosamente!',
                                `${newName.toUpperCase()} ya está guardada de forma permanente en la base de datos de WIC.`,
                                'success'
                              );
                              setAdminSubTab('members-list');
                            } catch (err) {
                              console.error("Error al persistir socia en MySQL:", err);
                              showAdminToast(
                                'Error al guardar en la base de datos',
                                err instanceof Error ? err.message : 'No se pudo conectar con el servidor. Intenta nuevamente.',
                                'error'
                              );
                            } finally {
                              setIsSavingMember(false);
                            }
                          }}
                          style={{ 
                            padding: '0.75rem 1.5rem', 
                            backgroundColor: (isSavingMember || isUploadingMemberPhoto) ? '#94A3B8' : '#af1daa', 
                            color: '#FFFFFF', 
                            border: 'none', 
                            borderRadius: '4px', 
                            fontWeight: '700', 
                            fontSize: '0.8rem',
                            letterSpacing: '0.5px',
                            cursor: (isSavingMember || isUploadingMemberPhoto) ? 'wait' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                          }}
                        >
                          <Save size={16} /> {isUploadingMemberPhoto ? 'SUBIENDO FOTO...' : isSavingMember ? 'GUARDANDO...' : 'GUARDAR CAMBIOS'}
                        </button>
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem', alignItems: 'start' }}>
                      
                      {/* COLUMNA IZQUIERDA: FORMULARIO PERFIL DE MIEMBRO */}
                      <div style={{
                        backgroundColor: confirmDeleteInEditor ? '#FEF2F2' : '#FFFFFF',
                        borderRadius: '8px',
                        padding: '2rem',
                        border: confirmDeleteInEditor ? '1.5px solid #EF4444' : '1px solid #E2E8F0',
                        boxShadow: confirmDeleteInEditor ? '0 8px 25px rgba(220, 38, 38, 0.12)' : 'none',
                        transition: 'all 0.25s ease'
                      }}>
                        {confirmDeleteInEditor && editingMember && (
                          <div style={{
                            backgroundColor: '#FEE2E2',
                            border: '1px solid #FCA5A5',
                            borderRadius: '8px',
                            padding: '1rem 1.25rem',
                            marginBottom: '1.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '1rem',
                            flexWrap: 'wrap'
                          }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', color: '#991B1B', fontWeight: '700', fontSize: '0.88rem' }}>
                              <AlertTriangle size={20} style={{ color: '#DC2626', flexShrink: 0 }} />
                              <span>¿Seguro que quieres eliminar a <strong>{editingMember.name}</strong>? Esta acción es permanente.</span>
                            </div>
                            <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                              <button
                                type="button"
                                disabled={deletingItemId === editingMember.id}
                                onClick={() => setConfirmDeleteInEditor(false)}
                                style={{
                                  padding: '0.45rem 1rem',
                                  backgroundColor: '#FFFFFF',
                                  color: '#475569',
                                  border: '1px solid #CBD5E1',
                                  borderRadius: '6px',
                                  fontSize: '0.78rem',
                                  fontWeight: '700',
                                  cursor: 'pointer'
                                }}
                              >
                                Cancelar
                              </button>
                              <button
                                type="button"
                                disabled={deletingItemId === editingMember.id}
                                onClick={async () => {
                                  setDeletingItemId(editingMember.id);
                                  try {
                                    await deleteSocia(editingMember.db_id || editingMember.slug || editingMember.id);
                                    const fresh = await getSocias();
                                    setMembersList(fresh);
                                    setConfirmDeleteInEditor(false);
                                    showAdminToast('Miembro eliminado exitosamente', `El perfil de ${editingMember.name} fue eliminado de la base de datos.`, 'success');
                                    setAdminSubTab('members-list');
                                  } catch (err) {
                                    console.error("Error al eliminar socia en servidor:", err);
                                    showAdminToast('No se pudo eliminar el miembro', err instanceof Error ? err.message : 'Error de conexión con la base de datos.', 'error');
                                  } finally {
                                    setDeletingItemId(null);
                                  }
                                }}
                                style={{
                                  padding: '0.45rem 1.05rem',
                                  backgroundColor: '#DC2626',
                                  color: '#FFFFFF',
                                  border: 'none',
                                  borderRadius: '6px',
                                  fontSize: '0.78rem',
                                  fontWeight: '700',
                                  cursor: deletingItemId === editingMember.id ? 'wait' : 'pointer',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.35rem',
                                  boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)'
                                }}
                              >
                                <Trash2 size={14} /> {deletingItemId === editingMember.id ? 'Eliminando...' : 'Sí, eliminar'}
                              </button>
                            </div>
                          </div>
                        )}
                        
                        <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                          {/* FOTO CON ARRASTRE INTERACTIVO PARA ENCUADRE Y BOTONES FLOTANTES */}
                          <div
                            onPointerDown={(e) => {
                              if (!memberPhoto) return;
                              if ((e.target as HTMLElement).closest('label, button, input')) return;
                              e.currentTarget.setPointerCapture(e.pointerId);
                              setIsDraggingMemberPhoto(true);
                              setMemberDragOrigin({
                                clientX: e.clientX,
                                clientY: e.clientY,
                                startX: memberPhotoPos.x,
                                startY: memberPhotoPos.y,
                              });
                            }}
                            onPointerMove={(e) => {
                              if (!isDraggingMemberPhoto || !memberDragOrigin) return;
                              const rect = e.currentTarget.getBoundingClientRect();
                              const dx = ((e.clientX - memberDragOrigin.clientX) / Math.max(rect.width, 1)) * 100;
                              const dy = ((e.clientY - memberDragOrigin.clientY) / Math.max(rect.height, 1)) * 100;
                              setMemberPhotoPos({
                                x: Math.max(0, Math.min(100, Math.round(memberDragOrigin.startX - dx))),
                                y: Math.max(0, Math.min(100, Math.round(memberDragOrigin.startY - dy))),
                              });
                            }}
                            onPointerUp={() => {
                              setIsDraggingMemberPhoto(false);
                              setMemberDragOrigin(null);
                            }}
                            onPointerCancel={() => {
                              setIsDraggingMemberPhoto(false);
                              setMemberDragOrigin(null);
                            }}
                            style={{ 
                              width: '140px', 
                              height: '160px', 
                              backgroundColor: '#F1F5F9', 
                              borderRadius: '8px', 
                              overflow: 'hidden',
                              border: isDraggingMemberPhoto ? '2px solid #af1daa' : '1px solid #E2E8F0',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              position: 'relative',
                              boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                              cursor: memberPhoto ? (isDraggingMemberPhoto ? 'grabbing' : 'grab') : 'default',
                              userSelect: 'none',
                              touchAction: 'none'
                            }}
                          >
                            {memberPhoto ? (
                              <>
                                <img
                                  src={memberPhoto}
                                  alt="Foto Miembro"
                                  draggable={false}
                                  style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    objectPosition: `${memberPhotoPos.x}% ${memberPhotoPos.y}%`,
                                    pointerEvents: 'none'
                                  }}
                                />
                                <div style={{
                                  position: 'absolute',
                                  bottom: '6px',
                                  left: '6px',
                                  right: '6px',
                                  backgroundColor: 'rgba(10, 17, 40, 0.68)',
                                  color: '#FFFFFF',
                                  fontSize: '0.62rem',
                                  fontWeight: '700',
                                  padding: '3px 6px',
                                  borderRadius: '6px',
                                  textAlign: 'center',
                                  pointerEvents: 'none'
                                }}>
                                  ✥ Arrastra para mover
                                </div>
                              </>
                            ) : (
                              <div style={{ textAlign: 'center', color: '#94A3B8', padding: '0.5rem' }}>
                                <Users size={36} style={{ margin: '0 auto 0.25rem' }} />
                                <span style={{ fontSize: '0.75rem', fontWeight: '600' }}>Sin Foto</span>
                              </div>
                            )}

                            {/* BOTONES FLOTANTES SOBRE LA FOTO */}
                            <div style={{ 
                              position: 'absolute', 
                              top: '8px', 
                              right: '8px', 
                              display: 'flex', 
                              gap: '4px', 
                              backgroundColor: 'rgba(0, 0, 0, 0.45)', 
                              backdropFilter: 'blur(4px)',
                              padding: '4px 6px', 
                              borderRadius: '20px' 
                            }}>
                              <label title="Cambiar Foto" style={{ color: '#FFFFFF', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: '2px' }}>
                                <Camera size={15} />
                                <input 
                                  type="file" 
                                  accept="image/*" 
                                  style={{ display: 'none' }} 
                                  onChange={async (e) => {
                                    if (e.target.files && e.target.files[0]) {
                                      setIsUploadingMemberPhoto(true);
                                      try {
                                        const file = e.target.files[0];
                                        const opt = await optimizeImageForWeb(file, { maxWidth: 800, maxHeight: 800, quality: 0.82 });
                                        setMemberPhoto(opt.base64);
                                        const serverUrl = await uploadImageToServer(opt.base64, 'socias');
                                        setMemberPhoto(serverUrl);
                                      } catch (err) {
                                        console.error('Error al optimizar/subir foto de socia:', err);
                                        showAdminToast('Error al subir la fotografía', 'Verifica tu conexión e intenta cargar la imagen nuevamente.', 'error');
                                      } finally {
                                        setIsUploadingMemberPhoto(false);
                                      }
                                    }
                                  }}
                                />
                              </label>

                              {memberPhoto && (
                                <button 
                                  type="button"
                                  title="Quitar Foto"
                                  onClick={() => setMemberPhoto(null)}
                                  style={{ 
                                    background: 'none', 
                                    border: 'none', 
                                    color: '#FF6B6B', 
                                    cursor: 'pointer', 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    padding: '2px' 
                                  }}
                                >
                                  <Trash2 size={15} />
                                </button>
                              )}
                            </div>
                          </div>

                          <div>
                            {/* NOMBRE COMPLETO */}
                            <div style={{ marginBottom: '1.25rem' }}>
                              <label style={{ display: 'block', color: '#64748B', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '0.3rem' }}>
                                NOMBRE COMPLETO
                              </label>
                              <input 
                                id="input-member-name"
                                key={editingMember ? editingMember.name : 'new-member-name'}
                                type="text" 
                                placeholder="Ej. Dra. Elena Valenzuela"
                                defaultValue={editingMember ? editingMember.name : ''}
                                style={{ width: '100%', padding: '0.75rem', border: '1px solid #E2E8F0', borderRadius: '4px', fontSize: '1.3rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '700', color: '#1E1B4B', outline: 'none' }}
                              />
                            </div>

                            {/* CARGO / TÍTULO */}
                            <div>
                              <label style={{ display: 'block', color: '#64748B', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '0.3rem' }}>
                                CARGO / TÍTULO
                              </label>
                              <input 
                                id="input-member-role"
                                key={editingMember ? editingMember.role : 'new-member-role'}
                                type="text" 
                                placeholder="Ej. Directora de Cumplimiento Normativo"
                                defaultValue={editingMember ? editingMember.role : ''}
                                style={{ width: '100%', padding: '0.75rem', border: '1px solid #E2E8F0', borderRadius: '4px', fontSize: '1rem', color: '#af1daa', outline: 'none' }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* DESCRIPCIÓN */}
                        <div style={{ marginBottom: '2rem' }}>
                          <label style={{ display: 'block', color: '#64748B', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '0.4rem' }}>
                            DESCRIPCIÓN
                          </label>
                          <textarea 
                            id="input-member-bio"
                            key={editingMember ? (editingMember.id || editingMember.name) : 'new-member-bio'}
                            rows={5}
                            placeholder="Escribe aquí la trayectoria y perfil profesional..."
                            defaultValue={editingMember ? (editingMember.complianceExperience || '') : ''}
                            style={{ 
                              width: '100%', 
                              padding: '1rem', 
                              border: '1px solid #E2E8F0', 
                              borderRadius: '4px', 
                              fontSize: '0.95rem', 
                              color: '#334155', 
                              backgroundColor: '#f4f4f4',
                              lineHeight: '1.6',
                              fontFamily: 'inherit'
                            }}
                          />
                        </div>

                        {/* ÁREAS DE ESPECIALIDAD */}
                        <div>
                          <label style={{ display: 'block', color: '#64748B', fontSize: '0.7rem', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '0.6rem' }}>
                            ÁREAS DE ESPECIALIDAD
                          </label>

                          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                            {memberTags.map((tag, idx) => (
                              <div 
                                key={idx} 
                                style={{ 
                                  backgroundColor: '#f4f4f4', 
                                  color: '#af1daa', 
                                  padding: '0.4rem 0.85rem', 
                                  borderRadius: '4px', 
                                  fontSize: '0.8rem', 
                                  fontWeight: '700', 
                                  display: 'flex', 
                                  alignItems: 'center', 
                                  gap: '0.5rem', 
                                  border: '1px solid #e6affc' 
                                }}
                              >
                                <span>{tag}</span>
                                <span 
                                  onClick={() => setMemberTags(prev => prev.filter((_, i) => i !== idx))}
                                  title="Eliminar etiqueta" 
                                  style={{ cursor: 'pointer', opacity: 0.7, fontSize: '0.85rem', paddingLeft: '2px' }}
                                  onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                                  onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.7')}
                                >
                                  ✕
                                </span>
                              </div>
                            ))}
                            {memberTags.length === 0 && (
                              <span style={{ color: '#94A3B8', fontSize: '0.8rem', fontStyle: 'italic' }}>
                                Sin etiquetas. Añade etiquetas para habilitar el filtrado en la web pública.
                              </span>
                            )}
                          </div>

                          {isAddingTag ? (
                            <div style={{ display: 'inline-flex', gap: '0.5rem', alignItems: 'center', backgroundColor: '#FAF5FF', padding: '0.4rem 0.6rem', borderRadius: '6px', border: '1px solid #e6affc' }}>
                              <input 
                                type="text"
                                placeholder="Nueva etiqueta (ej. Derecho Penal)..."
                                value={newTagInput}
                                onChange={(e) => setNewTagInput(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') {
                                    e.preventDefault();
                                    const trimmed = newTagInput.trim();
                                    if (trimmed && !memberTags.includes(trimmed)) {
                                      setMemberTags(prev => [...prev, trimmed]);
                                      setNewTagInput('');
                                      setIsAddingTag(false);
                                    }
                                  } else if (e.key === 'Escape') {
                                    setIsAddingTag(false);
                                    setNewTagInput('');
                                  }
                                }}
                                style={{
                                  padding: '0.35rem 0.6rem',
                                  fontSize: '0.8rem',
                                  border: '1px solid #af1daa',
                                  borderRadius: '4px',
                                  outline: 'none',
                                  color: '#1E1B4B'
                                }}
                                autoFocus
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const trimmed = newTagInput.trim();
                                  if (trimmed && !memberTags.includes(trimmed)) {
                                    setMemberTags(prev => [...prev, trimmed]);
                                  }
                                  setNewTagInput('');
                                  setIsAddingTag(false);
                                }}
                                style={{
                                  backgroundColor: '#af1daa',
                                  color: '#FFFFFF',
                                  border: 'none',
                                  padding: '0.35rem 0.75rem',
                                  borderRadius: '4px',
                                  fontSize: '0.75rem',
                                  fontWeight: '700',
                                  cursor: 'pointer'
                                }}
                              >
                                Añadir
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setIsAddingTag(false);
                                  setNewTagInput('');
                                }}
                                style={{
                                  background: 'none',
                                  border: 'none',
                                  color: '#64748B',
                                  fontSize: '0.75rem',
                                  cursor: 'pointer',
                                  padding: '0.35rem'
                                }}
                              >
                                Cancelar
                              </button>
                            </div>
                          ) : (
                            <button 
                              type="button"
                              onClick={() => setIsAddingTag(true)}
                              style={{ 
                                background: 'none', 
                                border: '1px dashed #CBD5E1', 
                                padding: '0.4rem 0.85rem', 
                                borderRadius: '4px', 
                                fontSize: '0.8rem', 
                                color: '#64748B', 
                                fontWeight: '600', 
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = '#af1daa';
                                e.currentTarget.style.color = '#af1daa';
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = '#CBD5E1';
                                e.currentTarget.style.color = '#64748B';
                              }}
                            >
                              + Añadir Etiqueta
                            </button>
                          )}
                        </div>

                      </div>

                      {/* COLUMNA DERECHA: ESTADO DE CUENTA Y LINKEDIN */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        
                        {/* TARJETA ESTADO DE LA CUENTA */}
                        <div style={{ backgroundColor: '#FAF5FF', borderRadius: '8px', padding: '1.5rem', border: '1px solid #E2E8F0' }}>
                          <h3 style={{ color: '#1E1B4B', fontSize: '1.3rem', fontFamily: "'Montserrat', sans-serif", marginBottom: '1.25rem' }}>
                            Estado de la Cuenta
                          </h3>

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                            <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '700' }}>ESTADO ACTUAL</span>
                            <span style={{ backgroundColor: '#DCFCE7', color: '#166534', padding: '0.2rem 0.65rem', borderRadius: '4px', fontSize: '0.75rem', fontWeight: '700' }}>
                              ACTIVO
                            </span>
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                            <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '700' }}>FECHA DE ALTA</span>
                            <span style={{ color: '#1E1B4B', fontSize: '0.85rem', fontWeight: '700' }}>{formatShortDateEs(editingMember?.createdAt)}</span>
                          </div>

                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '700' }}>ÚLTIMA EDICIÓN</span>
                            <span style={{ color: '#1E1B4B', fontSize: '0.85rem', fontWeight: '700' }}>{formatLastEditedEs(editingMember?.updatedAt)}</span>
                          </div>

                          <div style={{ borderTop: '1px solid #E2E8F0', paddingTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <input type="checkbox" defaultChecked id="vis" style={{ accentColor: '#af1daa', cursor: 'pointer', width: '18px', height: '18px' }} />
                            <label htmlFor="vis" style={{ color: '#1E1B4B', fontSize: '0.9rem', fontWeight: '600', cursor: 'pointer' }}>
                              Visibilidad Pública
                            </label>
                          </div>
                        </div>

                        {/* TARJETA DISTINCIÓN SOCIA FUNDADORA VIP (PLATINADA) */}
                        <div style={{ 
                          background: memberIsFounder 
                            ? 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #334155 100%)' 
                            : '#FFFFFF', 
                          borderRadius: '8px', 
                          padding: '1.5rem', 
                          border: memberIsFounder ? '1px solid #94A3B8' : '1px solid #E2E8F0',
                          boxShadow: memberIsFounder ? '0 10px 25px -5px rgba(15, 23, 42, 0.35)' : 'none',
                          transition: 'all 0.3s ease'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <Award size={20} style={{ color: memberIsFounder ? '#E2E8F0' : '#af1daa' }} />
                              <h3 style={{ 
                                color: memberIsFounder ? '#FFFFFF' : '#1E1B4B', 
                                fontSize: '1.15rem', 
                                fontFamily: "'Montserrat', sans-serif", 
                                margin: 0, 
                                fontWeight: '700' 
                              }}>
                                Miembro Fundadora
                              </h3>
                            </div>
                            {memberIsFounder && (
                              <span style={{ 
                                background: 'linear-gradient(135deg, #E2E8F0 0%, #94A3B8 100%)', 
                                color: '#0F172A', 
                                fontSize: '0.65rem', 
                                fontWeight: '800', 
                                letterSpacing: '0.5px', 
                                padding: '0.2rem 0.5rem', 
                                borderRadius: '4px' 
                              }}>
                                VIP
                              </span>
                            )}
                          </div>
                          
                          <p style={{ 
                            color: memberIsFounder ? '#CBD5E1' : '#64748B', 
                            fontSize: '0.8rem', 
                            lineHeight: '1.45', 
                            marginBottom: '1rem' 
                          }}>
                            Al activar esta opción, la socia tendrá el diseño platinado de alta distinción y se fijará automáticamente en la parte superior del directorio público.
                          </p>

                          <label style={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: '0.75rem', 
                            cursor: 'pointer',
                            backgroundColor: memberIsFounder ? 'rgba(255,255,255,0.08)' : '#FAF5FF',
                            padding: '0.75rem 1rem',
                            borderRadius: '6px',
                            border: memberIsFounder ? '1px solid rgba(255,255,255,0.2)' : '1px solid #e6affc'
                          }}>
                            <input 
                              type="checkbox" 
                              checked={memberIsFounder} 
                              onChange={(e) => setMemberIsFounder(e.target.checked)}
                              style={{ 
                                accentColor: '#af1daa', 
                                width: '20px', 
                                height: '20px', 
                                cursor: 'pointer' 
                              }} 
                            />
                            <span style={{ 
                              color: memberIsFounder ? '#F8FAFC' : '#1E1B4B', 
                              fontWeight: '700', 
                              fontSize: '0.85rem' 
                            }}>
                              {memberIsFounder ? '✓ Es Socia Fundadora VIP (Fijada Arriba)' : 'Marcar como Socia Fundadora'}
                            </span>
                          </label>
                        </div>

                        {/* TARJETA LINKEDIN */}
                        <div style={{ backgroundColor: '#FFFFFF', borderRadius: '8px', padding: '1.5rem', border: '1px solid #E2E8F0' }}>
                          <h3 style={{ color: '#1E1B4B', fontSize: '1.3rem', fontFamily: "'Montserrat', sans-serif", marginBottom: '1rem' }}>
                            Linkedin
                          </h3>
                          <div style={{ position: 'relative' }}>
                            <input 
                              id="input-member-linkedin"
                              key={editingMember ? editingMember.linkedin : 'new-member-linkedin'}
                              type="text" 
                              placeholder="ingresa tu enlace"
                              defaultValue={editingMember ? editingMember.linkedin : ''}
                              style={{ width: '100%', padding: '0.75rem 0.75rem 0.75rem 2.25rem', border: '1px solid #FAF5FF', backgroundColor: '#FAF5FF', borderRadius: '4px', fontSize: '0.85rem', color: '#1E1B4B', outline: 'none' }}
                            />
                            <span style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#af1daa', display: 'flex', alignItems: 'center' }}>
                              <LinkIcon size={16} />
                            </span>
                          </div>
                        </div>

                      </div>

                    </div>
                  </div>
                )}

                {/* VISTA SOLICITUDES: BANDEJA DE ADMISIÓN, OPEN TO WORK Y PROPUESTAS EDITORIALES */}
                {adminSubTab === 'solicitudes' && (() => {
                  const pendingCount = solicitudesList.filter(s => s.estado === 'pendiente').length;
                  const afiliacionCount = solicitudesList.filter(s => s.tipo_solicitud === 'afiliacion').length;
                  const otwAndArtCount = solicitudesList.filter(s => s.tipo_solicitud === 'opentowork' || s.tipo_solicitud === 'articulo').length;

                  const filteredSolicitudes = solicitudesList.filter((item) => {
                    if (solicitudesFilter === 'pendientes') return item.estado === 'pendiente';
                    if (solicitudesFilter === 'afiliacion') return item.tipo_solicitud === 'afiliacion';
                    if (solicitudesFilter === 'opentowork') return item.tipo_solicitud === 'opentowork';
                    if (solicitudesFilter === 'articulo') return item.tipo_solicitud === 'articulo';
                    return true;
                  });

                  const tipoBadgeMap: Record<SolicitudItem['tipo_solicitud'], { label: string; bg: string; color: string }> = {
                    afiliacion: { label: 'AFILIACIÓN WIC', bg: 'rgba(175, 29, 170, 0.1)', color: '#af1daa' },
                    opentowork: { label: 'OPEN TO WORK', bg: 'rgba(15, 23, 42, 0.08)', color: '#0F172A' },
                    articulo: { label: 'PROPUESTA BLOG', bg: 'rgba(37, 99, 235, 0.1)', color: '#1D4ED8' },
                  };

                  const estadoBadgeMap: Record<SolicitudEstado, { label: string; bg: string; color: string; dot: string }> = {
                    pendiente: { label: 'PENDIENTE', bg: '#FEF3C7', color: '#92400E', dot: '#F59E0B' },
                    en_revision: { label: 'EN REVISIÓN', bg: '#DBEAFE', color: '#1E40AF', dot: '#3B82F6' },
                    aprobada: { label: 'ATENDIDA / APROBADA', bg: 'rgba(34, 197, 94, 0.12)', color: '#166534', dot: '#22C55E' },
                    rechazada: { label: 'DESCARTADA', bg: '#FEE2E2', color: '#991B1B', dot: '#EF4444' },
                  };

                  return (
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                        <div>
                          <h1 style={{ color: '#1E1B4B', fontSize: '2.5rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '800', marginBottom: '0.25rem' }}>
                            Solicitudes & Postulaciones
                          </h1>
                          <p style={{ color: '#64748B', fontSize: '0.95rem', margin: 0 }}>
                            Bandeja centralizada de postulaciones de membresía, Open to Work y propuestas de artículos.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={refreshSolicitudes}
                          disabled={isLoadingSolicitudes}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.7rem 1.25rem',
                            backgroundColor: '#FFFFFF',
                            color: '#1E1B4B',
                            border: '1px solid rgba(175, 29, 170, 0.25)',
                            borderRadius: '8px',
                            fontWeight: '700',
                            fontSize: '0.82rem',
                            cursor: isLoadingSolicitudes ? 'wait' : 'pointer',
                            boxShadow: '0 2px 8px rgba(175, 29, 170, 0.06)'
                          }}
                        >
                          <RefreshCw size={15} /> {isLoadingSolicitudes ? 'Actualizando...' : 'Actualizar bandeja'}
                        </button>
                      </div>

                      {solicitudesBackendPending && (
                        <div style={{
                          backgroundColor: '#FFFBEB',
                          border: '1px solid #FDE68A',
                          borderRadius: '10px',
                          padding: '1rem 1.25rem',
                          marginBottom: '1.5rem',
                          color: '#92400E',
                          fontSize: '0.86rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem'
                        }}>
                          <AlertTriangle size={18} style={{ color: '#D97706', flexShrink: 0 }} />
                          <span>
                            <strong>Actualización pendiente en HostGator:</strong> Las solicitudes se siguen guardando en MySQL, pero para listarlas y cambiar su estado desde aquí debes subir el paquete actualizado del backend en cPanel.
                          </span>
                        </div>
                      )}

                      {/* MÉTRICAS DE SOLICITUDES */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '1rem', marginBottom: '1.75rem', backgroundColor: '#FFFFFF', padding: '1.5rem 1.75rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)' }}>
                        <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0' }}>
                          <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>TOTAL RECIBIDAS</span>
                          <h2 style={{ fontSize: '2.2rem', color: '#1E1B4B', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{solicitudesList.length}</h2>
                        </div>
                        <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0', paddingLeft: '0.5rem' }}>
                          <span style={{ color: '#92400E', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>PENDIENTES</span>
                          <h2 style={{ fontSize: '2.2rem', color: '#D97706', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{pendingCount}</h2>
                        </div>
                        <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0', paddingLeft: '0.5rem' }}>
                          <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>POSTULACIONES WIC</span>
                          <h2 style={{ fontSize: '2.2rem', color: '#af1daa', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{afiliacionCount}</h2>
                        </div>
                        <div style={{ paddingLeft: '0.5rem' }}>
                          <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>OPEN TO WORK & BLOG</span>
                          <h2 style={{ fontSize: '2.2rem', color: '#1D4ED8', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{otwAndArtCount}</h2>
                        </div>
                      </div>

                      {/* FILTROS */}
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                        {([
                          { key: 'todas', label: `Todas (${solicitudesList.length})` },
                          { key: 'pendientes', label: `Pendientes (${pendingCount})` },
                          { key: 'afiliacion', label: 'Afiliación WIC' },
                          { key: 'opentowork', label: 'Open to Work' },
                          { key: 'articulo', label: 'Propuestas Blog' },
                        ] as const).map((tab) => {
                          const active = solicitudesFilter === tab.key;
                          return (
                            <button
                              key={tab.key}
                              type="button"
                              onClick={() => setSolicitudesFilter(tab.key)}
                              style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '9999px',
                                border: active ? '1px solid #af1daa' : '1px solid #E2E8F0',
                                backgroundColor: active ? '#af1daa' : '#FFFFFF',
                                color: active ? '#FFFFFF' : '#475569',
                                fontWeight: '700',
                                fontSize: '0.78rem',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                              }}
                            >
                              {tab.label}
                            </button>
                          );
                        })}
                      </div>

                      {/* LISTADO */}
                      {filteredSolicitudes.length === 0 ? (
                        <div style={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', padding: '3rem 2rem', textAlign: 'center', color: '#64748B' }}>
                          <Inbox size={38} style={{ color: '#CBD5E1', marginBottom: '0.75rem' }} />
                          <h3 style={{ color: '#1E1B4B', fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.35rem' }}>
                            {isLoadingSolicitudes ? 'Cargando solicitudes...' : 'No hay solicitudes en esta vista'}
                          </h3>
                          <p style={{ fontSize: '0.88rem', margin: 0 }}>
                            Cuando alguien envíe un formulario en Únete a WIC, Open to Work o Contenidos aparecerá aquí automáticamente.
                          </p>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          {filteredSolicitudes.map((sol) => {
                            const tBadge = tipoBadgeMap[sol.tipo_solicitud] || tipoBadgeMap.afiliacion;
                            const sBadge = estadoBadgeMap[sol.estado] || estadoBadgeMap.pendiente;
                            const cleanPhone = (sol.telefono || '').replace(/[^\d+]/g, '');
                            const cleanWa = cleanPhone.replace(/^\+/, '');
                            const isConfirmingDel = confirmDeleteSolicitudId === sol.id;
                            const isUpdating = updatingSolicitudId === sol.id;

                            return (
                              <div
                                key={sol.id}
                                style={{
                                  backgroundColor: isConfirmingDel ? '#FEF2F2' : '#FFFFFF',
                                  borderRadius: '12px',
                                  border: isConfirmingDel ? '1px solid #FECACA' : '1px solid rgba(175, 29, 170, 0.12)',
                                  padding: '1.35rem 1.5rem',
                                  boxShadow: '0 4px 14px rgba(15, 23, 42, 0.03)',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: '0.9rem'
                                }}
                              >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem' }}>
                                  <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.35rem' }}>
                                      <span style={{ backgroundColor: tBadge.bg, color: tBadge.color, padding: '0.2rem 0.6rem', borderRadius: '6px', fontSize: '0.68rem', fontWeight: '800', letterSpacing: '0.5px' }}>
                                        {tBadge.label}
                                      </span>
                                      <span style={{ backgroundColor: sBadge.bg, color: sBadge.color, padding: '0.2rem 0.65rem', borderRadius: '9999px', fontSize: '0.68rem', fontWeight: '800', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: sBadge.dot }} />
                                        {sBadge.label}
                                      </span>
                                      {sol.created_at && (
                                        <span style={{ color: '#94A3B8', fontSize: '0.76rem', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                                          <Clock size={13} /> {formatShortDateEs(sol.created_at)}
                                        </span>
                                      )}
                                    </div>
                                    <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#1E1B4B', margin: 0 }}>
                                      {sol.nombre_completo}
                                    </h3>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', marginTop: '0.35rem', fontSize: '0.83rem', color: '#475569' }}>
                                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                        <Mail size={14} style={{ color: '#af1daa' }} /> {sol.email}
                                      </span>
                                      {sol.telefono && (
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                          <Phone size={14} style={{ color: '#af1daa' }} /> {sol.telefono}
                                        </span>
                                      )}
                                      {sol.empresa && (
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                          <Building2 size={14} style={{ color: '#64748B' }} /> {sol.empresa}
                                        </span>
                                      )}
                                      {sol.cargo_actual && (
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                          <Briefcase size={14} style={{ color: '#64748B' }} /> {sol.cargo_actual}
                                        </span>
                                      )}
                                    </div>
                                  </div>

                                  {/* CONTROLES DE ESTADO Y ACCIONES */}
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                                    <select
                                      disabled={isUpdating}
                                      value={sol.estado}
                                      onChange={async (e) => {
                                        const nextEstado = e.target.value as SolicitudEstado;
                                        setUpdatingSolicitudId(sol.id);
                                        try {
                                          await updateSolicitudEstado(sol.id, nextEstado);
                                          setSolicitudesList(prev => prev.map(item => item.id === sol.id ? { ...item, estado: nextEstado } : item));
                                          showAdminToast('Estado actualizado', `Solicitud de ${sol.nombre_completo} marcada como ${estadoBadgeMap[nextEstado].label.toLowerCase()}.`, 'success');
                                        } catch (err) {
                                          showAdminToast('No se pudo actualizar', err instanceof Error ? err.message : 'Error de conexión', 'error');
                                        } finally {
                                          setUpdatingSolicitudId(null);
                                        }
                                      }}
                                      style={{
                                        padding: '0.45rem 0.75rem',
                                        borderRadius: '8px',
                                        border: '1px solid #CBD5E1',
                                        backgroundColor: '#FFFFFF',
                                        color: '#1E1B4B',
                                        fontWeight: '700',
                                        fontSize: '0.78rem',
                                        cursor: isUpdating ? 'wait' : 'pointer',
                                        outline: 'none'
                                      }}
                                    >
                                      <option value="pendiente">Estado: Pendiente</option>
                                      <option value="en_revision">Estado: En revisión</option>
                                      <option value="aprobada">Estado: Atendida / Aprobada</option>
                                      <option value="rechazada">Estado: Descartada</option>
                                    </select>

                                    <a
                                      href={`mailto:${encodeURIComponent(sol.email)}?subject=${encodeURIComponent('WIC Colombia — Respuesta a tu solicitud')}`}
                                      style={{
                                        padding: '0.45rem 0.8rem',
                                        borderRadius: '8px',
                                        backgroundColor: 'rgba(175, 29, 170, 0.08)',
                                        color: '#af1daa',
                                        fontWeight: '700',
                                        fontSize: '0.76rem',
                                        textDecoration: 'none',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.35rem'
                                      }}
                                    >
                                      <Mail size={14} /> Correo
                                    </a>

                                    {cleanWa.length >= 7 && (
                                      <a
                                        href={`https://wa.me/${cleanWa}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                          padding: '0.45rem 0.8rem',
                                          borderRadius: '8px',
                                          backgroundColor: 'rgba(22, 163, 74, 0.1)',
                                          color: '#15803D',
                                          fontWeight: '700',
                                          fontSize: '0.76rem',
                                          textDecoration: 'none',
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: '0.35rem'
                                        }}
                                      >
                                        <WhatsappIcon size={14} /> WhatsApp
                                      </a>
                                    )}

                                    {sol.linkedin_url && (
                                      <a
                                        href={sol.linkedin_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                          padding: '0.45rem 0.8rem',
                                          borderRadius: '8px',
                                          backgroundColor: '#F1F5F9',
                                          color: '#0F172A',
                                          fontWeight: '700',
                                          fontSize: '0.76rem',
                                          textDecoration: 'none',
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: '0.35rem'
                                        }}
                                      >
                                        <ExternalLink size={14} /> LinkedIn
                                      </a>
                                    )}

                                    {!isConfirmingDel && (
                                      <button
                                        type="button"
                                        title="Eliminar solicitud"
                                        onClick={() => setConfirmDeleteSolicitudId(sol.id)}
                                        style={{
                                          padding: '0.45rem 0.6rem',
                                          borderRadius: '8px',
                                          border: '1px solid #E2E8F0',
                                          backgroundColor: '#FFFFFF',
                                          color: '#94A3B8',
                                          cursor: 'pointer',
                                          display: 'inline-flex',
                                          alignItems: 'center'
                                        }}
                                      >
                                        <Trash2 size={14} />
                                      </button>
                                    )}
                                  </div>
                                </div>

                                {(sol.plan_interes || sol.experiencia_anos || sol.motivo_postulacion) && (
                                  <div style={{ backgroundColor: '#F8FAFC', borderRadius: '8px', padding: '0.8rem 1rem', fontSize: '0.84rem', color: '#334155', lineHeight: '1.55', border: '1px solid #F1F5F9' }}>
                                    {(sol.plan_interes || sol.experiencia_anos) && (
                                      <div style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', marginBottom: sol.motivo_postulacion ? '0.4rem' : 0, fontSize: '0.79rem', fontWeight: '700', color: '#475569' }}>
                                        {sol.plan_interes && <span>Plan: <strong style={{ color: '#af1daa' }}>{sol.plan_interes}</strong></span>}
                                        {sol.experiencia_anos && <span>Experiencia: <strong style={{ color: '#1E1B4B' }}>{sol.experiencia_anos}</strong></span>}
                                      </div>
                                    )}
                                    {sol.motivo_postulacion && (
                                      <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{sol.motivo_postulacion}</p>
                                    )}
                                  </div>
                                )}

                                {isConfirmingDel && (
                                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.65rem', flexWrap: 'wrap', paddingTop: '0.35rem', borderTop: '1px solid #FECACA' }}>
                                    <span style={{ color: '#B91C1C', fontSize: '0.8rem', fontWeight: '700', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                      <AlertTriangle size={15} /> ¿Eliminar definitivamente esta solicitud?
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteSolicitudId(null)}
                                      style={{ padding: '0.4rem 0.85rem', borderRadius: '6px', border: '1px solid #CBD5E1', backgroundColor: '#FFFFFF', color: '#475569', fontSize: '0.76rem', fontWeight: '700', cursor: 'pointer' }}
                                    >
                                      Cancelar
                                    </button>
                                    <button
                                      type="button"
                                      disabled={isUpdating}
                                      onClick={async () => {
                                        setUpdatingSolicitudId(sol.id);
                                        try {
                                          await deleteSolicitud(sol.id);
                                          setSolicitudesList(prev => prev.filter(item => item.id !== sol.id));
                                          setConfirmDeleteSolicitudId(null);
                                          showAdminToast('Solicitud eliminada', `El registro de ${sol.nombre_completo} fue eliminado.`, 'success');
                                        } catch (err) {
                                          showAdminToast('No se pudo eliminar', err instanceof Error ? err.message : 'Error de conexión', 'error');
                                        } finally {
                                          setUpdatingSolicitudId(null);
                                        }
                                      }}
                                      style={{ padding: '0.4rem 0.9rem', borderRadius: '6px', border: 'none', backgroundColor: '#DC2626', color: '#FFFFFF', fontSize: '0.76rem', fontWeight: '700', cursor: 'pointer' }}
                                    >
                                      Sí, eliminar
                                    </button>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* VISTA 1: DASHBOARD GENERAL (SEGÚN MAQUETA SEGUNDA IMAGEN EXACTA) */}
                {adminSubTab === 'dashboard' && (
                  <div>
                    {/* TÍTULO & DESCRIPCIÓN */}
                    <div style={{ marginBottom: '2.5rem' }}>
                      <h1 style={{ color: '#1E1B4B', fontSize: '2.8rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '700', marginBottom: '0.5rem' }}>
                        Dashboard
                      </h1>
                      <p style={{ color: '#64748B', fontSize: '1.05rem' }}>
                        Panel de control para la gestión del cumplimiento normativo y el seguimiento
                      </p>
                    </div>

                    {/* MÉTRICAS SUPERIORES (TOTAL DE MIEMBROS & TOTAL DE ARTÍCULOS) */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
                      
                      {/* MÉTRICA 1: TOTAL DE MIEMBROS */}
                      <div style={{ backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)' }}>
                        <span style={{ color: '#64748B', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                          TOTAL DE MIEMBROS ACTIVOS
                        </span>
                        <h2 style={{ fontSize: '2.8rem', fontFamily: "'Montserrat', sans-serif", color: '#af1daa', fontWeight: '800', margin: '0.5rem 0' }}>
                          {membersList.length}
                        </h2>
                        <div style={{ color: '#15803D', fontSize: '0.8rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <TrendingUp size={15} />
                          <span>
                            {membersList.length > 0
                              ? Math.round((membersList.filter(m => Boolean(m.name && m.role && m.photo && m.complianceExperience && m.linkedin)).length / membersList.length) * 100)
                              : 0}% de perfiles completos
                          </span>
                        </div>
                      </div>

                      {/* MÉTRICA 2: TOTAL DE ARTÍCULOS */}
                      <div style={{ backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)' }}>
                        <span style={{ color: '#64748B', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                          TOTAL DE PUBLICACIONES
                        </span>
                        <h2 style={{ fontSize: '2.8rem', fontFamily: "'Montserrat', sans-serif", color: '#af1daa', fontWeight: '800', margin: '0.5rem 0' }}>
                          {articlesList.length}
                        </h2>
                        <div style={{ color: '#af1daa', fontSize: '0.8rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <FileText size={15} />
                          <span>{articlesList.filter(a => a.status !== 'Borrador').length} publicados · {articlesList.filter(a => a.status === 'Borrador').length} en borrador</span>
                        </div>
                      </div>

                      {/* MÉTRICA 3: SOLICITUDES Y POSTULACIONES */}
                      <div
                        onClick={() => {
                          setAdminSubTab('solicitudes');
                          refreshSolicitudes();
                        }}
                        style={{ backgroundColor: '#FFFFFF', padding: '2rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)', cursor: 'pointer', transition: 'transform 0.2s ease' }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                      >
                        <span style={{ color: '#64748B', fontSize: '0.75rem', fontWeight: '800', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                          SOLICITUDES RECIBIDAS
                        </span>
                        <h2 style={{ fontSize: '2.8rem', fontFamily: "'Montserrat', sans-serif", color: '#af1daa', fontWeight: '800', margin: '0.5rem 0' }}>
                          {solicitudesList.length}
                        </h2>
                        <div style={{ color: solicitudesList.some(s => s.estado === 'pendiente') ? '#D97706' : '#15803D', fontSize: '0.8rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <Inbox size={15} />
                          <span>{solicitudesList.filter(s => s.estado === 'pendiente').length} pendientes de revisión →</span>
                        </div>
                      </div>

                    </div>

                    {/* TARJETAS DE ACCIONES RÁPIDAS (AGREGAR NUEVA SOCIA & CREAR NUEVO CONTENIDO) */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
                      
                      {/* TARJETA 1: AGREGAR NUEVA SOCIA */}
                      <div style={{ backgroundColor: '#FFFFFF', padding: '2.2rem 2rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '260px' }}>
                        <div>
                          <div style={{ width: '40px', height: '4px', backgroundColor: '#af1daa', borderRadius: '2px', marginBottom: '1.25rem' }} />
                          <h3 style={{ fontSize: '1.6rem', fontFamily: "'Montserrat', sans-serif", color: '#1E1B4B', fontWeight: '800', marginBottom: '0.75rem' }}>
                            Agregar nueva socia
                          </h3>
                          <p style={{ color: '#64748B', fontSize: '0.92rem', lineHeight: '1.6', margin: 0 }}>
                            Gestionar nuevas integrantes, subir fotografías institucionales y actualizar credenciales en el directorio oficial.
                          </p>
                        </div>

                        <div style={{ marginTop: '2rem' }}>
                          <button 
                            onClick={() => {
                              setEditingMember(null);
                              setMemberPhoto(null);
                              setMemberTags(['Compliance Bancario', 'Ley de Protección de Datos', 'Fintech']);
                              setMemberIsFounder(false);
                              setNewTagInput('');
                              setIsAddingTag(false);
                              setAdminSubTab('member-editor');
                            }}
                            style={{ 
                              backgroundColor: '#af1daa', 
                              color: '#FFFFFF', 
                              border: 'none', 
                              padding: '0.75rem 1.75rem', 
                              fontWeight: '700', 
                              fontSize: '0.85rem', 
                              cursor: 'pointer', 
                              borderRadius: '8px',
                              letterSpacing: '0.5px',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              boxShadow: '0 4px 12px rgba(175, 29, 170, 0.25)'
                            }}
                          >
                            AGREGAR <ArrowRight size={15} />
                          </button>
                        </div>
                      </div>

                      {/* TARJETA 2: CREAR NUEVO CONTENIDO */}
                      <div style={{ backgroundColor: '#FFFFFF', padding: '2.2rem 2rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '260px' }}>
                        <div>
                          <div style={{ width: '40px', height: '4px', backgroundColor: '#af1daa', borderRadius: '2px', marginBottom: '1.25rem' }} />
                          <h3 style={{ fontSize: '1.6rem', fontFamily: "'Montserrat', sans-serif", color: '#1E1B4B', fontWeight: '800', marginBottom: '0.75rem' }}>
                            Crear nuevo contenido
                          </h3>
                          <p style={{ color: '#64748B', fontSize: '0.92rem', lineHeight: '1.6', margin: 0 }}>
                            Publicar análisis jurídicos, novedades normativas sobre SAGRILAFT, PTEE y artículos de opinión en la web pública.
                          </p>
                        </div>

                        <div style={{ marginTop: '2rem' }}>
                          <button 
                            onClick={() => {
                              setIsPreviewUnsavedNew(false);
                              setEditingArticle(null);
                              setArticleCover(null);
                              setCoverFormat('horizontal');
                              setCoverPos({ x: 50, y: 50 });
                              setEditorStatus('Publicado');
                              setEditorCategory('Gestión de Riesgos');
                              setEditorBlocks(getArticleBlocks(null));
                              setAdminSubTab('blog-editor');
                            }}
                            style={{ 
                              backgroundColor: '#af1daa', 
                              color: '#FFFFFF', 
                              border: 'none', 
                              padding: '0.75rem 1.75rem', 
                              fontWeight: '700', 
                              fontSize: '0.85rem', 
                              cursor: 'pointer', 
                              borderRadius: '8px',
                              letterSpacing: '0.5px',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.5rem',
                              boxShadow: '0 4px 12px rgba(175, 29, 170, 0.25)'
                            }}
                          >
                            CREAR <PenTool size={15} />
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>
                )}

                {/* VISTA 2: LISTADO DEL BLOG ADMIN (SEGÚN MAQUETA IMAGEN EXACTA) */}
                {adminSubTab === 'blog-list' && (
                  <div>
                    {/* ENCABEZADO CON TÍTULO EN SERIF & BOTÓN NUEVO ARTÍCULO */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                      <div>
                        <h1 style={{ color: '#1E1B4B', fontSize: '2.5rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '800', marginBottom: '0.25rem' }}>
                          Blogs & Contenidos
                        </h1>
                        <p style={{ color: '#64748B', fontSize: '0.95rem' }}>
                          Gestión editorial y análisis de publicaciones especializadas de WIC Colombia.
                        </p>
                      </div>
                      <button 
                        className="btn btn-fuchsia"
                        onClick={() => {
                          setIsPreviewUnsavedNew(false);
                          setEditingArticle(null);
                          setArticleCover(null);
                          setCoverFormat('horizontal');
                          setCoverPos({ x: 50, y: 50 });
                          setEditorStatus('Publicado');
                          setEditorCategory('Gestión de Riesgos');
                          setEditorBlocks(getArticleBlocks(null));
                          setAdminSubTab('blog-editor');
                        }}
                        style={{ fontSize: '0.85rem', padding: '0.75rem 1.5rem', backgroundColor: '#af1daa', fontWeight: '700', letterSpacing: '0.5px', borderRadius: '8px' }}
                      >
                        + NUEVO ARTÍCULO
                      </button>
                    </div>

                    {/* TARJETAS DE MÉTRICAS SUPERIORES DE BLOG */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem', backgroundColor: '#FFFFFF', padding: '1.5rem 1.75rem', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)' }}>
                      <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0' }}>
                        <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>ARTÍCULOS TOTALES</span>
                        <h2 style={{ fontSize: '2.2rem', color: '#af1daa', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{articlesList.length}</h2>
                      </div>
                      <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0', paddingLeft: '0.5rem' }}>
                        <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>PUBLICADOS</span>
                        <h2 style={{ fontSize: '2.2rem', color: '#1E1B4B', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{articlesList.filter(a => a.status !== 'Borrador').length}</h2>
                      </div>
                      <div style={{ paddingRight: '1rem', borderRight: '1px solid #E2E8F0', paddingLeft: '0.5rem' }}>
                        <span style={{ color: '#64748B', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>EN BORRADOR</span>
                        <h2 style={{ fontSize: '2.2rem', color: '#1E1B4B', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>{articlesList.filter(a => a.status === 'Borrador').length}</h2>
                      </div>
                      <div style={{ paddingLeft: '0.5rem' }}>
                        <span style={{ color: '#af1daa', fontSize: '0.7rem', fontWeight: '800', letterSpacing: '0.5px' }}>CATEGORÍAS ACTIVAS</span>
                        <h2 style={{ fontSize: '2.2rem', color: '#af1daa', marginTop: '0.25rem', marginBottom: 0, fontWeight: '800', fontFamily: "'Montserrat', sans-serif" }}>
                          {new Set(articlesList.map(a => a.category).filter(Boolean)).size}
                        </h2>
                      </div>
                    </div>

                    {/* TABLA DE PUBLICACIONES CON MINIATURA DE IMAGEN */}
                    <div style={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid rgba(175, 29, 170, 0.12)', overflow: 'hidden', boxShadow: '0 4px 16px rgba(175, 29, 170, 0.04)' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                        <thead>
                          <tr style={{ backgroundColor: '#FAF5FF', borderBottom: '1px solid rgba(175, 29, 170, 0.12)', color: '#64748B', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                            <th style={{ padding: '1rem 1.25rem' }}>CONTENIDO</th>
                            <th style={{ padding: '1rem 0.85rem' }}>ESTADO</th>
                            <th style={{ padding: '1rem 0.85rem' }}>AUTOR</th>
                            <th style={{ padding: '1rem 0.85rem' }}>FECHA</th>
                            <th style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>ACCIONES</th>
                          </tr>
                        </thead>
                        <tbody>
                          {articlesList.map((art, index) => {
                            const isConfirmingArtDelete = confirmDeleteArticleId === art.id;
                            const isDeletingArt = deletingItemId === art.id;
                            return (
                            <tr
                              key={art.id || index}
                              style={{
                                backgroundColor: isConfirmingArtDelete ? '#FEF2F2' : 'transparent',
                                borderBottom: isConfirmingArtDelete ? '1px solid #FECACA' : '1px solid #F1F5F9',
                                transition: 'all 0.2s ease'
                              }}
                            >
                              
                              {/* COLUMNA CONTENIDO CON MINIATURA DE IMAGEN */}
                              <td style={{ padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                                <div style={{ width: '64px', height: '48px', backgroundColor: '#E2E8F0', borderRadius: '4px', overflow: 'hidden', flexShrink: 0, border: isConfirmingArtDelete ? '2px solid #EF4444' : 'none' }}>
                                  <img 
                                    src={art.image || "/Fotos/Imagen para Inicio - Eventos 04.webp"} 
                                    alt={art.title} 
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                  />
                                </div>
                                <div>
                                  <div style={{ fontWeight: '700', color: isConfirmingArtDelete ? '#991B1B' : '#1E1B4B', fontSize: '0.95rem', marginBottom: '0.2rem' }}>{art.title}</div>
                                  <div style={{ color: isConfirmingArtDelete ? '#DC2626' : '#94A3B8', fontSize: '0.7rem', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.5px' }}>{art.category}</div>
                                </div>
                              </td>

                              {isConfirmingArtDelete ? (
                                <td colSpan={4} style={{ padding: '0.85rem 1.25rem', textAlign: 'right' }}>
                                  <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.75rem', flexWrap: 'wrap' }}>
                                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#B91C1C', fontWeight: '700', fontSize: '0.82rem' }}>
                                      <AlertTriangle size={16} style={{ color: '#DC2626', flexShrink: 0 }} />
                                      ¿Seguro que quieres eliminar esta publicación?
                                    </span>
                                    <button
                                      type="button"
                                      disabled={isDeletingArt}
                                      onClick={() => setConfirmDeleteArticleId(null)}
                                      style={{
                                        padding: '0.42rem 0.9rem',
                                        backgroundColor: '#FFFFFF',
                                        color: '#475569',
                                        border: '1px solid #CBD5E1',
                                        borderRadius: '6px',
                                        fontSize: '0.76rem',
                                        fontWeight: '700',
                                        cursor: 'pointer'
                                      }}
                                    >
                                      Cancelar
                                    </button>
                                    <button
                                      type="button"
                                      disabled={isDeletingArt}
                                      onClick={async () => {
                                        setDeletingItemId(art.id);
                                        try {
                                          await deleteArticulo((art as any).db_id || (art as any).slug || art.id);
                                          const fresh = await getArticulos(true);
                                          setArticlesList(fresh);
                                          setConfirmDeleteArticleId(null);
                                          showAdminToast('Publicación eliminada', `"${art.title}" fue eliminada del blog.`, 'success');
                                        } catch (err) {
                                          console.error("Error al eliminar artículo de MySQL:", err);
                                          showAdminToast('No se pudo eliminar la publicación', err instanceof Error ? err.message : 'Error de conexión con la base de datos.', 'error');
                                        } finally {
                                          setDeletingItemId(null);
                                        }
                                      }}
                                      style={{
                                        padding: '0.42rem 0.95rem',
                                        backgroundColor: '#DC2626',
                                        color: '#FFFFFF',
                                        border: 'none',
                                        borderRadius: '6px',
                                        fontSize: '0.76rem',
                                        fontWeight: '700',
                                        cursor: isDeletingArt ? 'wait' : 'pointer',
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.35rem',
                                        boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)'
                                      }}
                                    >
                                      <Trash2 size={14} /> {isDeletingArt ? 'Eliminando...' : 'Sí, eliminar'}
                                    </button>
                                  </div>
                                </td>
                              ) : (
                                <>
                                  {/* COLUMNA ESTADO */}
                                  <td style={{ padding: '1rem 0.85rem' }}>
                                    <span style={{ 
                                      color: art.status === 'Borrador' ? '#D97706' : '#166534', 
                                      fontSize: '0.75rem', 
                                      fontWeight: '700', 
                                      letterSpacing: '0.5px', 
                                      display: 'inline-flex', 
                                      alignItems: 'center', 
                                      gap: '0.35rem' 
                                    }}>
                                      <span style={{ width: '6px', height: '6px', backgroundColor: art.status === 'Borrador' ? '#F59E0B' : '#22C55E', borderRadius: '50%' }} />
                                      {art.status === 'Borrador' ? 'DRAFT' : 'PUBLISHED'}
                                    </span>
                                  </td>

                                  {/* COLUMNA AUTOR */}
                                  <td style={{ padding: '1rem 0.85rem', color: '#64748B', fontWeight: '600' }}>
                                    {art.author}
                                  </td>

                                  {/* COLUMNA FECHA */}
                                  <td style={{ padding: '1rem 0.85rem', color: '#64748B' }}>
                                    {art.date}
                                  </td>

                                  {/* COLUMNA ACCIONES CON ICONOS LINEALES */}
                                  <td style={{ padding: '1rem 1.25rem', textAlign: 'right' }}>
                                    <div style={{ display: 'inline-flex', gap: '0.75rem', color: '#64748B', cursor: 'pointer' }}>
                                      <span onClick={() => {
                                        setIsPreviewUnsavedNew(false);
                                        setEditingArticle(art);
                                        setArticleCover(art.image || null);
                                        setEditorBlocks(getArticleBlocks(art));
                                        setAdminSubTab('blog-editor');
                                      }} title="Editar"><Edit2 size={16} /></span>
                                      <span onClick={() => {
                                        setAdminPreviewOrigin('blog-list');
                                        setSelectedArticle(art);
                                        setActiveTab('contenido');
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                      }} title="Ver en Web"><Eye size={16} /></span>
                                      <span onClick={() => setConfirmDeleteArticleId(art.id)} title="Eliminar" style={{ transition: 'color 0.15s ease' }} onMouseEnter={(e) => e.currentTarget.style.color = '#EF4444'} onMouseLeave={(e) => e.currentTarget.style.color = '#64748B'}><Trash2 size={16} /></span>
                                    </div>
                                  </td>
                                </>
                              )}

                            </tr>
                            );
                          })}
                        </tbody>
                      </table>

                      {/* PAGINACIÓN INFERIOR DE TABLA (100% REAL) */}
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.25rem', borderTop: '1px solid #F1F5F9', color: '#94A3B8', fontSize: '0.75rem' }}>
                        <span>MOSTRANDO {articlesList.length} DE {articlesList.length} ARTÍCULOS</span>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', color: '#af1daa', fontWeight: '700' }}>
                          <span style={{ color: '#af1daa', textDecoration: 'underline' }}>01</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* VISTA 3: EDITOR Y CREADOR DE ARTÍCULO FUNCIONAL */}
                {adminSubTab === 'blog-editor' && (
                  <div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2.5rem', alignItems: 'start' }}>
                      
                      {/* COLUMNA IZQUIERDA: CONTENIDO PRINCIPAL DE LA ENTRADA */}
                      <div>
                        <button 
                          onClick={() => setAdminSubTab('blog-list')} 
                          style={{ background: 'none', border: 'none', color: '#64748B', fontSize: '0.9rem', cursor: 'pointer', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '600' }}
                        >
                          ← Volver al listado de entradas
                        </button>
                        
                        <h1 style={{ color: '#1E1B4B', fontSize: '2.8rem', fontFamily: "'Montserrat', sans-serif", fontWeight: '700', marginBottom: '0.25rem' }}>
                          {editingArticle ? 'Editar Entrada' : 'Nueva Entrada'}
                        </h1>
                        <span style={{ color: '#64748B', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.5px', textTransform: 'uppercase', display: 'block', marginBottom: '0.75rem' }}>
                          ENCABEZADO PRINCIPAL
                        </span>

                        {/* TÍTULO DEL ARTÍCULO */}
                        <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.5rem' }}>
                          <input 
                            id="input-article-title"
                            key={editingArticle ? (editingArticle.id || editingArticle.title) : 'new-article-title'}
                            type="text" 
                            placeholder="Escribe aquí el Título del Artículo..."
                            defaultValue={editingArticle ? editingArticle.title : ''}
                            style={{ 
                              width: '100%', 
                              fontSize: '2.2rem', 
                              fontFamily: "'Montserrat', sans-serif", 
                              color: '#1E1B4B', 
                              border: 'none', 
                              outline: 'none', 
                              backgroundColor: 'transparent' 
                            }}
                          />
                        </div>

                        {/* SELECTOR DE 3 TIPOS DE PORTADA (HORIZONTAL / VERTICAL / CUADRADA) + ENCUADRE POR ARRASTRE */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.65rem' }}>
                          <span style={{ fontSize: '0.73rem', fontWeight: '800', color: '#475569', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                            Formato de Portada
                          </span>
                          <div style={{ display: 'inline-flex', backgroundColor: '#F1F5F9', padding: '0.25rem', borderRadius: '10px', gap: '0.25rem', border: '1px solid #E2E8F0' }}>
                            {([
                              { id: 'horizontal' as CoverFormat, label: '▭ Horizontal' },
                              { id: 'vertical' as CoverFormat, label: '▯ Vertical' },
                              { id: 'cuadrada' as CoverFormat, label: '□ Cuadrada' },
                            ]).map((fmtOpt) => {
                              const active = coverFormat === fmtOpt.id;
                              return (
                                <button
                                  key={fmtOpt.id}
                                  type="button"
                                  onClick={() => setCoverFormat(fmtOpt.id)}
                                  style={{
                                    padding: '0.38rem 0.85rem',
                                    borderRadius: '7px',
                                    border: 'none',
                                    fontSize: '0.76rem',
                                    fontWeight: '700',
                                    cursor: 'pointer',
                                    backgroundColor: active ? '#af1daa' : 'transparent',
                                    color: active ? '#FFFFFF' : '#475569',
                                    boxShadow: active ? '0 2px 8px rgba(175, 29, 170, 0.3)' : 'none',
                                    transition: 'all 0.18s ease'
                                  }}
                                >
                                  {fmtOpt.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* SUBIDA DE IMAGEN DESTACADA INTERACTIVA CON MOVER / ENCUADRAR */}
                        <div 
                          style={{ 
                            borderRadius: '10px', 
                            overflow: 'hidden', 
                            marginBottom: '1.5rem', 
                            boxShadow: '0 4px 14px rgba(0,0,0,0.06)',
                            backgroundColor: '#FAF5FF',
                            minHeight: '200px',
                            width: '100%',
                            maxWidth: coverFormat === 'vertical' ? '380px' : coverFormat === 'cuadrada' ? '400px' : '100%',
                            aspectRatio: (articleCover || editingArticle?.image)
                              ? (coverFormat === 'vertical' ? '4 / 5' : coverFormat === 'cuadrada' ? '1 / 1' : '16 / 9')
                              : undefined,
                            marginLeft: coverFormat === 'horizontal' ? '0' : 'auto',
                            marginRight: coverFormat === 'horizontal' ? '0' : 'auto',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: isDraggingCover ? '2px solid #af1daa' : '2px dashed #af1daa',
                            position: 'relative',
                            cursor: (articleCover || editingArticle?.image) ? (isDraggingCover ? 'grabbing' : 'grab') : 'pointer',
                            userSelect: 'none',
                            touchAction: 'none',
                            transition: 'max-width 0.25s ease'
                          }}
                          onPointerDown={(e) => {
                            if (!(articleCover || editingArticle?.image)) return;
                            if ((e.target as HTMLElement).closest('label, button, input')) return;
                            e.currentTarget.setPointerCapture(e.pointerId);
                            setIsDraggingCover(true);
                            setCoverDragOrigin({
                              clientX: e.clientX,
                              clientY: e.clientY,
                              startX: coverPos.x,
                              startY: coverPos.y,
                            });
                          }}
                          onPointerMove={(e) => {
                            if (!isDraggingCover || !coverDragOrigin) return;
                            const rect = e.currentTarget.getBoundingClientRect();
                            const dx = ((e.clientX - coverDragOrigin.clientX) / Math.max(rect.width, 1)) * 100;
                            const dy = ((e.clientY - coverDragOrigin.clientY) / Math.max(rect.height, 1)) * 100;
                            setCoverPos({
                              x: Math.max(0, Math.min(100, Math.round(coverDragOrigin.startX - dx))),
                              y: Math.max(0, Math.min(100, Math.round(coverDragOrigin.startY - dy))),
                            });
                          }}
                          onPointerUp={() => {
                            setIsDraggingCover(false);
                            setCoverDragOrigin(null);
                          }}
                          onPointerCancel={() => {
                            setIsDraggingCover(false);
                            setCoverDragOrigin(null);
                          }}
                          onClick={() => {
                            if (!articleCover && !editingArticle?.image) {
                              document.getElementById('input-article-file')?.click();
                            }
                          }}
                        >
                          <input 
                            id="input-article-file"
                            type="file" 
                            accept="image/*" 
                            style={{ display: 'none' }} 
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                try {
                                  const opt = await optimizeImageForWeb(file, { maxWidth: 1300, maxHeight: 1300, quality: 0.82 });
                                  setArticleCover(opt.base64);
                                  setCoverPos({ x: 50, y: 50 });
                                  const serverUrl = await uploadImageToServer(opt.base64, 'articulos');
                                  setArticleCover(serverUrl);
                                } catch (err) {
                                  console.error('Error al optimizar/subir portada:', err);
                                  showAdminToast('Error al subir la portada', 'Verifica tu conexión e inténtalo de nuevo.', 'error');
                                }
                              }
                            }}
                          />
                          {(articleCover || editingArticle?.image) ? (
                            <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                              <img 
                                src={articleCover || editingArticle?.image} 
                                alt="Portada Entrada"
                                draggable={false}
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                  objectPosition: `${coverPos.x}% ${coverPos.y}%`,
                                  display: 'block',
                                  pointerEvents: 'none'
                                }} 
                              />
                              {/* INDICADOR DE ARRASTRE Y BOTÓN CENTRAR */}
                              <div style={{
                                position: 'absolute',
                                bottom: '12px',
                                left: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                backgroundColor: 'rgba(10, 17, 40, 0.72)',
                                backdropFilter: 'blur(6px)',
                                color: '#FFFFFF',
                                padding: '5px 11px',
                                borderRadius: '9999px',
                                fontSize: '0.73rem',
                                fontWeight: '700'
                              }}>
                                <span style={{ pointerEvents: 'none' }}>✥ Arrastra la foto para ajustar</span>
                                {(coverPos.x !== 50 || coverPos.y !== 50) && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setCoverPos({ x: 50, y: 50 });
                                    }}
                                    style={{
                                      backgroundColor: '#af1daa',
                                      color: '#FFFFFF',
                                      border: 'none',
                                      borderRadius: '9999px',
                                      padding: '2px 8px',
                                      fontSize: '0.68rem',
                                      fontWeight: '800',
                                      cursor: 'pointer'
                                    }}
                                  >
                                    Centrar
                                  </button>
                                )}
                              </div>

                              <div style={{ 
                                position: 'absolute', 
                                top: '12px', 
                                right: '12px', 
                                display: 'flex', 
                                gap: '8px', 
                                backgroundColor: 'rgba(0,0,0,0.55)', 
                                backdropFilter: 'blur(4px)', 
                                padding: '6px 10px', 
                                borderRadius: '20px' 
                              }}>
                                <label 
                                  title="Cambiar Imagen" 
                                  onClick={(e) => e.stopPropagation()} 
                                  style={{ color: '#FFFFFF', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                                >
                                  <Camera size={18} />
                                  <input 
                                    type="file" 
                                    accept="image/*" 
                                    style={{ display: 'none' }} 
                                    onChange={async (e) => {
                                      const file = e.target.files?.[0];
                                      if (file) {
                                        try {
                                          const opt = await optimizeImageForWeb(file, { maxWidth: 1300, maxHeight: 1300, quality: 0.82 });
                                          setArticleCover(opt.base64);
                                          setCoverPos({ x: 50, y: 50 });
                                          const serverUrl = await uploadImageToServer(opt.base64, 'articulos');
                                          setArticleCover(serverUrl);
                                        } catch (err) {
                                          console.error('Error al cambiar portada:', err);
                                          showAdminToast('Error al subir la imagen', 'Inténtalo nuevamente.', 'error');
                                        }
                                      }
                                    }} 
                                  />
                                </label>
                                <button 
                                  type="button" 
                                  title="Quitar Imagen" 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setArticleCover(null);
                                    if (editingArticle) {
                                      setEditingArticle({ ...editingArticle, image: '' });
                                    }
                                  }} 
                                  style={{ background: 'none', border: 'none', color: '#FF6B6B', cursor: 'pointer', display: 'flex', alignItems: 'center', padding: 0 }}
                                >
                                  <Trash2 size={18} />
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div style={{ textAlign: 'center', color: '#af1daa', padding: '2.5rem' }}>
                              <Camera size={40} style={{ margin: '0 auto 0.6rem' }} />
                              <p style={{ fontWeight: '700', margin: '0 0 0.35rem', fontSize: '1rem' }}>Subir Imagen de Portada</p>
                              <span style={{ color: '#94A3B8', fontSize: '0.85rem' }}>Haz clic aquí para elegir tu portada ({coverFormat})</span>
                            </div>
                          )}
                        </div>

                        {/* BARRA DE HERRAMIENTAS EDITOR EN TEXTO (WYSIWYG INTERACTIVO FOTO 1) */}
                        <div style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'space-between', 
                          backgroundColor: '#FFFFFF', 
                          border: '1px solid #E2E8F0', 
                          borderRadius: '6px', 
                          padding: '0.6rem 1rem', 
                          marginBottom: '1.5rem',
                          flexWrap: 'wrap',
                          gap: '0.75rem'
                        }}>
                          <div style={{ display: 'flex', gap: '1.25rem', color: '#1E1B4B', fontWeight: '700', fontSize: '0.95rem', alignItems: 'center' }}>
                            <span 
                              style={{ cursor: 'pointer', padding: '0.2rem 0.4rem', borderRadius: '4px' }} 
                              title="Agregar Párrafo de texto" 
                              onClick={() => {
                                const newId = `blk-${Date.now()}`;
                                setEditorBlocks(prev => [...prev, { id: newId, type: 'paragraph', text: '' }]);
                              }}
                            >
                              B
                            </span>
                            <span 
                              style={{ cursor: 'pointer', fontStyle: 'italic', padding: '0.2rem 0.4rem', borderRadius: '4px' }} 
                              title="Cursiva / Cita" 
                              onClick={() => {
                                const newId = `blk-${Date.now()}`;
                                setEditorBlocks(prev => [...prev, { id: newId, type: 'quote', text: '' }]);
                              }}
                            >
                              I
                            </span>
                            <span 
                              style={{ cursor: 'pointer', padding: '0.2rem 0.4rem', borderRadius: '4px' }} 
                              title="Agregar Subtítulo o Lista" 
                              onClick={() => {
                                const newId = `blk-${Date.now()}`;
                                setEditorBlocks(prev => [...prev, { id: newId, type: 'heading', text: 'Nuevo Subtítulo' }]);
                              }}
                            >
                              =
                            </span>
                            
                            {/* BOTÓN "" DE CITA DE AUTOR (AGREGA O DESPLAZA A CITA) */}
                            <span 
                              style={{ 
                                cursor: 'pointer', 
                                fontSize: '1.1rem', 
                                padding: '0.2rem 0.5rem',
                                borderRadius: '4px',
                                color: '#af1daa'
                              }} 
                              title="+ Agregar Cita Estratégica del Autor" 
                              onClick={() => {
                                const newId = `blk-${Date.now()}`;
                                setEditorBlocks(prev => [...prev, { id: newId, type: 'quote', text: 'inserta aquí una cita estratégica que resalte la visión del autor' }]);
                              }}
                            >
                              “”
                            </span>

                            {/* BOTÓN ⊞ DE TARJETAS PARALELAS */}
                            <span 
                              style={{ 
                                cursor: 'pointer', 
                                fontSize: '1.1rem',
                                padding: '0.2rem 0.5rem',
                                borderRadius: '4px',
                                color: '#af1daa'
                              }} 
                              title="+ Agregar Tarjetas Dinámicas en Paralelo (2 columnas)" 
                              onClick={() => {
                                const newId = `blk-${Date.now()}`;
                                setEditorBlocks(prev => [...prev, { 
                                  id: newId, 
                                  type: 'cards', 
                                  card1Title: 'Nuevo Pilar Estratégico 1', 
                                  card1Text: 'Descripción del punto de vista o directriz...',
                                  card2Title: 'Nuevo Pilar Estratégico 2', 
                                  card2Text: 'Descripción del punto de vista o directriz...'
                                }]);
                              }}
                            >
                              ⊞
                            </span>
                          </div>

                          <div style={{ display: 'flex', gap: '1.25rem', color: '#64748B', fontSize: '0.85rem' }}>
                            <span 
                              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }} 
                              onClick={() => {
                                const newId = `blk-${Date.now()}`;
                                setEditorBlocks(prev => [...prev, { id: newId, type: 'image', imageUrl: '/Fotos/Imagen para Inicio - 02.webp', imageCaption: 'Pie de foto descriptivo' }]);
                              }}
                            >
                              📷 Imagen
                            </span>
                            <span 
                              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }} 
                              onClick={() => {
                                const newId = `blk-${Date.now()}`;
                                setEditorBlocks(prev => [...prev, { id: newId, type: 'list', items: ['Punto o lineamiento clave 1', 'Punto o lineamiento clave 2'] }]);
                              }}
                            >
                              <List size={15} /> + Lista
                            </span>
                            <span 
                              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }} 
                              onClick={() => {
                                const link = prompt('Ingresa la URL del enlace:');
                                if (link) {
                                  const newId = `blk-${Date.now()}`;
                                  setEditorBlocks(prev => [...prev, { id: newId, type: 'paragraph', text: `Enlace de referencia: [${link}](${link})` }]);
                                }
                              }}
                            >
                              🔗 Enlace
                            </span>
                          </div>
                        </div>

                        {/* LIENZO DE BLOQUES DINÁMICOS MODULARES (REORDENAR, AGREGAR Y ELIMINAR LIBREMENTE) */}
                        <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                          {editorBlocks.map((block, index) => {
                            const isFirst = index === 0;
                            const isLast = index === editorBlocks.length - 1;

                            return (
                              <div 
                                key={block.id || `blk-${index}`}
                                style={{ 
                                  backgroundColor: '#FFFFFF', 
                                  border: '1px solid #E2E8F0', 
                                  borderRadius: '8px', 
                                  padding: '1.25rem 1.5rem',
                                  boxShadow: '0 2px 8px rgba(0,0,0,0.02)',
                                  transition: 'border-color 0.2s ease',
                                  position: 'relative'
                                }}
                              >
                                {/* BARRA SUPERIOR DE CONTROL DEL BLOQUE: TÍTULO, SUBIR, BAJAR, ELIMINAR */}
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', borderBottom: '1px solid #F1F5F9', paddingBottom: '0.65rem' }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <span style={{ 
                                      backgroundColor: block.type === 'quote' ? '#FDF4FF' : block.type === 'cards' ? '#FAF5FF' : block.type === 'heading' ? '#F0FDF4' : block.type === 'list' ? '#FFFBEB' : '#F8FAFC', 
                                      color: block.type === 'quote' || block.type === 'cards' ? '#af1daa' : '#1E1B4B', 
                                      fontSize: '0.72rem', 
                                      fontWeight: '800', 
                                      letterSpacing: '0.5px', 
                                      textTransform: 'uppercase',
                                      padding: '0.3rem 0.65rem',
                                      borderRadius: '4px',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: '0.35rem'
                                    }}>
                                      {block.type === 'paragraph' && <><Type size={13} /> Bloque {index + 1}: Párrafo</>}
                                      {block.type === 'quote' && <><Quote size={13} /> Bloque {index + 1}: Cita Estratégica</>}
                                      {block.type === 'cards' && <><Columns2 size={13} /> Bloque {index + 1}: Tarjetas 2 Columnas</>}
                                      {block.type === 'heading' && <><Heading2 size={13} /> Bloque {index + 1}: Subtítulo</>}
                                      {block.type === 'list' && <><List size={13} /> Bloque {index + 1}: Lista</>}
                                      {block.type === 'image' && <><Camera size={13} /> Bloque {index + 1}: Imagen</>}
                                    </span>
                                  </div>

                                  {/* BOTONES DE REORDENAMIENTO Y GESTIÓN */}
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                                    <button 
                                      type="button"
                                      disabled={isFirst}
                                      onClick={() => {
                                        setEditorBlocks(prev => {
                                          if (index <= 0) return prev;
                                          const copy = [...prev];
                                          const temp = copy[index];
                                          copy[index] = copy[index - 1];
                                          copy[index - 1] = temp;
                                          return copy;
                                        });
                                      }}
                                      title="Mover hacia arriba"
                                      style={{ 
                                        backgroundColor: isFirst ? '#F1F5F9' : '#FAF5FF', 
                                        color: isFirst ? '#94A3B8' : '#af1daa', 
                                        border: '1px solid',
                                        borderColor: isFirst ? '#E2E8F0' : '#E9D5FF',
                                        padding: '0.35rem 0.6rem', 
                                        borderRadius: '4px', 
                                        cursor: isFirst ? 'not-allowed' : 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.25rem',
                                        fontSize: '0.75rem',
                                        fontWeight: '700'
                                      }}
                                    >
                                      <ArrowUp size={14} /> Subir
                                    </button>

                                    <button 
                                      type="button"
                                      disabled={isLast}
                                      onClick={() => {
                                        setEditorBlocks(prev => {
                                          if (index >= prev.length - 1) return prev;
                                          const copy = [...prev];
                                          const temp = copy[index];
                                          copy[index] = copy[index + 1];
                                          copy[index + 1] = temp;
                                          return copy;
                                        });
                                      }}
                                      title="Mover hacia abajo"
                                      style={{ 
                                        backgroundColor: isLast ? '#F1F5F9' : '#FAF5FF', 
                                        color: isLast ? '#94A3B8' : '#af1daa', 
                                        border: '1px solid',
                                        borderColor: isLast ? '#E2E8F0' : '#E9D5FF',
                                        padding: '0.35rem 0.6rem', 
                                        borderRadius: '4px', 
                                        cursor: isLast ? 'not-allowed' : 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.25rem',
                                        fontSize: '0.75rem',
                                        fontWeight: '700'
                                      }}
                                    >
                                      <ArrowDown size={14} /> Bajar
                                    </button>

                                    <button 
                                      type="button"
                                      onClick={() => {
                                        if (editorBlocks.length <= 1) {
                                          showAdminToast('Bloque requerido', 'El artículo debe tener al menos un bloque de contenido.', 'error');
                                          return;
                                        }
                                        setEditorBlocks(prev => prev.filter((_, i) => i !== index));
                                      }}
                                      title="Eliminar este bloque"
                                      style={{ 
                                        backgroundColor: '#FFF1F2', 
                                        color: '#E11D48', 
                                        border: '1px solid #FECDD3', 
                                        padding: '0.35rem 0.6rem', 
                                        borderRadius: '4px', 
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.25rem',
                                        fontSize: '0.75rem',
                                        fontWeight: '700'
                                      }}
                                    >
                                      <Trash2 size={14} /> Eliminar
                                    </button>
                                  </div>
                                </div>

                                {/* CUERPO ESPECÍFICO SEGÚN EL TIPO DE BLOQUE */}
                                <div>
                                  {/* 1. BLOQUE DE PÁRRAFO */}
                                  {block.type === 'paragraph' && (
                                    <div>
                                      <textarea 
                                        rows={4}
                                        value={block.text || ''}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          setEditorBlocks(prev => {
                                            const copy = [...prev];
                                            copy[index] = { ...copy[index], text: val };
                                            return copy;
                                          });
                                        }}
                                        placeholder="Escribe el texto de este párrafo aquí..."
                                        style={{ 
                                          width: '100%', 
                                          padding: '0.85rem 1rem', 
                                          border: '1px solid #E2E8F0', 
                                          borderRadius: '6px',
                                          backgroundColor: '#FFFFFF', 
                                          fontSize: '0.98rem', 
                                          lineHeight: '1.7', 
                                          fontFamily: "'Montserrat', sans-serif",
                                          color: '#1E1B4B',
                                          outline: 'none',
                                          boxSizing: 'border-box'
                                        }}
                                      />
                                    </div>
                                  )}

                                  {/* 2. BLOQUE DE CITA ESTRATÉGICA (DISEÑO IDÉNTICO FOTO 1) */}
                                  {block.type === 'quote' && (
                                    <div style={{ 
                                      backgroundColor: '#FDF4FF', 
                                      borderLeft: '4px solid #af1daa', 
                                      borderRadius: '0 8px 8px 0', 
                                      padding: '1.25rem 1.75rem', 
                                      position: 'relative'
                                    }}>
                                      <input 
                                        type="text"
                                        value={block.text || ''}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          setEditorBlocks(prev => {
                                            const copy = [...prev];
                                            copy[index] = { ...copy[index], text: val };
                                            return copy;
                                          });
                                        }}
                                        placeholder="inserta aquí una cita estratégica que resalte la visión del autor"
                                        style={{ 
                                          width: '90%',
                                          backgroundColor: 'transparent',
                                          border: 'none',
                                          outline: 'none',
                                          color: '#af1daa', 
                                          fontSize: '1.15rem', 
                                          fontFamily: "'Montserrat', sans-serif", 
                                          fontStyle: 'italic',
                                          fontWeight: '600'
                                        }}
                                      />
                                      <span style={{ 
                                        position: 'absolute', 
                                        right: '1.5rem', 
                                        bottom: '0.5rem', 
                                        fontSize: '3.5rem', 
                                        color: 'rgba(143, 0, 141, 0.25)', 
                                        fontFamily: "'Montserrat', sans-serif",
                                        lineHeight: 1,
                                        pointerEvents: 'none'
                                      }}>
                                        ””
                                      </span>
                                    </div>
                                  )}

                                  {/* 3. BLOQUE DE TARJETAS PARALELAS (2 COLUMNAS) */}
                                  {block.type === 'cards' && (
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
                                      {/* TARJETA 1 */}
                                      <div style={{ backgroundColor: '#FAF5FF', borderLeft: '3px solid #af1daa', padding: '1rem 1.25rem', borderRadius: '4px', borderTop: '1px solid #E2E8F0', borderRight: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
                                        <input 
                                          type="text" 
                                          value={block.card1Title || ''}
                                          onChange={(e) => {
                                            const val = e.target.value;
                                            setEditorBlocks(prev => {
                                              const copy = [...prev];
                                              copy[index] = { ...copy[index], card1Title: val };
                                              return copy;
                                            });
                                          }}
                                          placeholder="Título Tarjeta 1"
                                          style={{ width: '100%', color: '#1E1B4B', fontSize: '0.95rem', marginBottom: '0.4rem', fontWeight: '700', border: 'none', outline: 'none', backgroundColor: 'transparent' }}
                                        />
                                        <textarea 
                                          rows={3}
                                          value={block.card1Text || ''}
                                          onChange={(e) => {
                                            const val = e.target.value;
                                            setEditorBlocks(prev => {
                                              const copy = [...prev];
                                              copy[index] = { ...copy[index], card1Text: val };
                                              return copy;
                                            });
                                          }}
                                          placeholder="Texto explicativo..."
                                          style={{ width: '100%', color: '#64748B', fontSize: '0.85rem', lineHeight: '1.5', border: 'none', outline: 'none', backgroundColor: 'transparent', resize: 'none', fontFamily: 'inherit' }}
                                        />
                                      </div>

                                      {/* TARJETA 2 */}
                                      <div style={{ backgroundColor: '#FAF5FF', borderLeft: '3px solid #af1daa', padding: '1rem 1.25rem', borderRadius: '4px', borderTop: '1px solid #E2E8F0', borderRight: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
                                        <input 
                                          type="text" 
                                          value={block.card2Title || ''}
                                          onChange={(e) => {
                                            const val = e.target.value;
                                            setEditorBlocks(prev => {
                                              const copy = [...prev];
                                              copy[index] = { ...copy[index], card2Title: val };
                                              return copy;
                                            });
                                          }}
                                          placeholder="Título Tarjeta 2"
                                          style={{ width: '100%', color: '#1E1B4B', fontSize: '0.95rem', marginBottom: '0.4rem', fontWeight: '700', border: 'none', outline: 'none', backgroundColor: 'transparent' }}
                                        />
                                        <textarea 
                                          rows={3}
                                          value={block.card2Text || ''}
                                          onChange={(e) => {
                                            const val = e.target.value;
                                            setEditorBlocks(prev => {
                                              const copy = [...prev];
                                              copy[index] = { ...copy[index], card2Text: val };
                                              return copy;
                                            });
                                          }}
                                          placeholder="Texto explicativo..."
                                          style={{ width: '100%', color: '#64748B', fontSize: '0.85rem', lineHeight: '1.5', border: 'none', outline: 'none', backgroundColor: 'transparent', resize: 'none', fontFamily: 'inherit' }}
                                        />
                                      </div>
                                    </div>
                                  )}

                                  {/* 4. BLOQUE DE SUBTÍTULO / HEADING */}
                                  {block.type === 'heading' && (
                                    <div>
                                      <input 
                                        type="text"
                                        value={block.text || ''}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          setEditorBlocks(prev => {
                                            const copy = [...prev];
                                            copy[index] = { ...copy[index], text: val };
                                            return copy;
                                          });
                                        }}
                                        placeholder="Escribe el subtítulo de la sección..."
                                        style={{ 
                                          width: '100%', 
                                          padding: '0.5rem 0', 
                                          border: 'none', 
                                          borderBottom: '2px solid #E2E8F0', 
                                          fontSize: '1.3rem', 
                                          fontWeight: '800', 
                                          color: '#1E1B4B', 
                                          fontFamily: "'Montserrat', sans-serif",
                                          outline: 'none',
                                          backgroundColor: 'transparent'
                                        }}
                                      />
                                    </div>
                                  )}

                                  {/* 5. BLOQUE DE LISTA / VIÑETAS */}
                                  {block.type === 'list' && (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                      {(block.items || []).map((item, itemIdx) => (
                                        <div key={itemIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                          <span style={{ color: '#af1daa', fontWeight: '800', fontSize: '1.1rem' }}>•</span>
                                          <input 
                                            type="text"
                                            value={item}
                                            onChange={(e) => {
                                              const val = e.target.value;
                                              setEditorBlocks(prev => {
                                                const copy = [...prev];
                                                const items = [...(copy[index].items || [])];
                                                items[itemIdx] = val;
                                                copy[index] = { ...copy[index], items };
                                                return copy;
                                              });
                                            }}
                                            placeholder={`Elemento ${itemIdx + 1}...`}
                                            style={{ flex: 1, padding: '0.45rem 0.75rem', border: '1px solid #E2E8F0', borderRadius: '4px', fontSize: '0.9rem', color: '#1E1B4B' }}
                                          />
                                          <button 
                                            type="button"
                                            onClick={() => {
                                              setEditorBlocks(prev => {
                                                const copy = [...prev];
                                                const items = (copy[index].items || []).filter((_, i) => i !== itemIdx);
                                                copy[index] = { ...copy[index], items };
                                                return copy;
                                              });
                                            }}
                                            style={{ border: 'none', background: 'none', color: '#94A3B8', cursor: 'pointer', padding: '0.2rem' }}
                                            title="Quitar elemento"
                                          >
                                            <X size={16} />
                                          </button>
                                        </div>
                                      ))}
                                      <button 
                                        type="button"
                                        onClick={() => {
                                          setEditorBlocks(prev => {
                                            const copy = [...prev];
                                            const items = [...(copy[index].items || []), 'Nuevo punto o recomendación'];
                                            copy[index] = { ...copy[index], items };
                                            return copy;
                                          });
                                        }}
                                        style={{ 
                                          alignSelf: 'flex-start', 
                                          background: 'none', 
                                          border: '1px dashed #af1daa', 
                                          color: '#af1daa', 
                                          borderRadius: '4px', 
                                          padding: '0.35rem 0.75rem', 
                                          fontSize: '0.8rem', 
                                          fontWeight: '700', 
                                          cursor: 'pointer', 
                                          display: 'flex', 
                                          alignItems: 'center', 
                                          gap: '0.3rem', 
                                          marginTop: '0.25rem' 
                                        }}
                                      >
                                        <Plus size={14} /> + Agregar elemento a la lista
                                      </button>
                                    </div>
                                  )}

                                  {/* 6. BLOQUE DE IMAGEN */}
                                  {block.type === 'image' && (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <input 
                                          type="text"
                                          value={block.imageUrl || ''}
                                          onChange={(e) => {
                                            const val = e.target.value;
                                            setEditorBlocks(prev => {
                                              const copy = [...prev];
                                              copy[index] = { ...copy[index], imageUrl: val };
                                              return copy;
                                            });
                                          }}
                                          placeholder="URL de la imagen (o presiona Subir)..."
                                          style={{ flex: 1, padding: '0.6rem 0.75rem', border: '1px solid #E2E8F0', borderRadius: '6px', fontSize: '0.85rem' }}
                                        />
                                        <label style={{ backgroundColor: '#FAF5FF', border: '1px solid #af1daa', color: '#af1daa', padding: '0.6rem 1rem', borderRadius: '6px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                          <Camera size={16} /> Subir Foto
                                          <input 
                                            type="file" 
                                            accept="image/*" 
                                            style={{ display: 'none' }}
                                            onChange={async (e) => {
                                              const file = e.target.files?.[0];
                                              if (file) {
                                                try {
                                                  const opt = await optimizeImageForWeb(file, { maxWidth: 1200, maxHeight: 1200, quality: 0.82 });
                                                  const serverUrl = await uploadImageToServer(opt.base64, 'articulos');
                                                  setEditorBlocks(prev => {
                                                    const copy = [...prev];
                                                    copy[index] = { ...copy[index], imageUrl: serverUrl };
                                                    return copy;
                                                  });
                                                } catch (err) {
                                                  console.error('Error al optimizar/subir imagen de bloque:', err);
                                                }
                                              }
                                            }}
                                          />
                                        </label>
                                      </div>
                                      {block.imageUrl && (
                                        <img src={block.imageUrl} alt="Vista previa" style={{ width: '100%', maxHeight: '240px', objectFit: 'cover', borderRadius: '6px' }} />
                                      )}
                                      <input 
                                        type="text"
                                        value={block.imageCaption || ''}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          setEditorBlocks(prev => {
                                            const copy = [...prev];
                                            copy[index] = { ...copy[index], imageCaption: val };
                                            return copy;
                                          });
                                        }}
                                        placeholder="Pie de foto explicativo (opcional)..."
                                        style={{ padding: '0.5rem 0.75rem', border: '1px solid #E2E8F0', borderRadius: '4px', fontSize: '0.85rem', color: '#64748B', fontStyle: 'italic' }}
                                      />
                                    </div>
                                  )}
                                </div>

                                {/* BARRA DE ACCIÓN PARA INSERTAR BLOQUE INMEDIATAMENTE DEBAJO */}
                                <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px dashed #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                                  <span style={{ fontSize: '0.73rem', color: '#94A3B8', fontWeight: '700' }}>
                                    + Insertar bloque debajo:
                                  </span>
                                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                                    {[
                                      { label: 'Párrafo', type: 'paragraph' as ArticleBlockType, icon: <Type size={12} /> },
                                      { label: 'Cita', type: 'quote' as ArticleBlockType, icon: <Quote size={12} /> },
                                      { label: 'Tarjetas 2 Col', type: 'cards' as ArticleBlockType, icon: <Columns2 size={12} /> },
                                      { label: 'Subtítulo', type: 'heading' as ArticleBlockType, icon: <Heading2 size={12} /> },
                                      { label: 'Lista', type: 'list' as ArticleBlockType, icon: <List size={12} /> },
                                      { label: 'Imagen', type: 'image' as ArticleBlockType, icon: <Camera size={12} /> },
                                    ].map((btnItem, bI) => (
                                      <button 
                                        key={bI}
                                        type="button"
                                        onClick={() => {
                                          const newId = `blk-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
                                          let newBlock: ArticleBlock;
                                          if (btnItem.type === 'paragraph') newBlock = { id: newId, type: 'paragraph', text: '' };
                                          else if (btnItem.type === 'quote') newBlock = { id: newId, type: 'quote', text: '' };
                                          else if (btnItem.type === 'cards') newBlock = { id: newId, type: 'cards', card1Title: 'Título Tarjeta 1', card1Text: '', card2Title: 'Título Tarjeta 2', card2Text: '' };
                                          else if (btnItem.type === 'heading') newBlock = { id: newId, type: 'heading', text: 'Nuevo Subtítulo' };
                                          else if (btnItem.type === 'list') newBlock = { id: newId, type: 'list', items: ['Punto 1', 'Punto 2'] };
                                          else newBlock = { id: newId, type: 'image', imageUrl: '/Fotos/Imagen para Inicio - 02.webp', imageCaption: '' };

                                          setEditorBlocks(prev => {
                                            const copy = [...prev];
                                            copy.splice(index + 1, 0, newBlock);
                                            return copy;
                                          });
                                        }}
                                        style={{ 
                                          backgroundColor: '#F8FAFC', 
                                          color: '#475569', 
                                          border: '1px solid #CBD5E1', 
                                          padding: '0.25rem 0.55rem', 
                                          borderRadius: '4px', 
                                          fontSize: '0.72rem', 
                                          fontWeight: '600', 
                                          cursor: 'pointer',
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          gap: '0.25rem'
                                        }}
                                      >
                                        {btnItem.icon} {btnItem.label}
                                      </button>
                                    ))}
                                  </div>
                                </div>

                              </div>
                            );
                          })}

                          {/* CAJA PRINCIPAL PARA AGREGAR NUEVO BLOQUE AL FINAL DEL ARTÍCULO */}
                          <div style={{ border: '2px dashed #CBD5E1', borderRadius: '8px', padding: '1.5rem', textAlign: 'center', backgroundColor: '#FAF5FF' }}>
                            <span style={{ display: 'block', fontSize: '0.85rem', fontWeight: '800', color: '#1E1B4B', marginBottom: '0.75rem', letterSpacing: '0.5px' }}>
                              + AGREGAR NUEVO BLOQUE AL ARTÍCULO
                            </span>
                            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '0.65rem' }}>
                              {[
                                { label: '+ Párrafo', type: 'paragraph' as ArticleBlockType, icon: <Type size={14} /> },
                                { label: '+ Cita Estratégica', type: 'quote' as ArticleBlockType, icon: <Quote size={14} /> },
                                { label: '+ Tarjetas (2 Col)', type: 'cards' as ArticleBlockType, icon: <Columns2 size={14} /> },
                                { label: '+ Subtítulo', type: 'heading' as ArticleBlockType, icon: <Heading2 size={14} /> },
                                { label: '+ Lista de Puntos', type: 'list' as ArticleBlockType, icon: <List size={14} /> },
                                { label: '+ Imagen', type: 'image' as ArticleBlockType, icon: <Camera size={14} /> },
                              ].map((addBtn, aI) => (
                                <button 
                                  key={aI}
                                  type="button"
                                  onClick={() => {
                                    const newId = `blk-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`;
                                    let newBlock: ArticleBlock;
                                    if (addBtn.type === 'paragraph') newBlock = { id: newId, type: 'paragraph', text: '' };
                                    else if (addBtn.type === 'quote') newBlock = { id: newId, type: 'quote', text: 'inserta aquí una cita estratégica que resalte la visión del autor' };
                                    else if (addBtn.type === 'cards') newBlock = { id: newId, type: 'cards', card1Title: 'Nuevo Pilar 1', card1Text: '', card2Title: 'Nuevo Pilar 2', card2Text: '' };
                                    else if (addBtn.type === 'heading') newBlock = { id: newId, type: 'heading', text: 'Nuevo Subtítulo' };
                                    else if (addBtn.type === 'list') newBlock = { id: newId, type: 'list', items: ['Punto o lineamiento clave 1', 'Punto o lineamiento clave 2'] };
                                    else newBlock = { id: newId, type: 'image', imageUrl: '/Fotos/Imagen para Inicio - 02.webp', imageCaption: 'Pie de foto descriptivo' };

                                    setEditorBlocks(prev => [...prev, newBlock]);
                                  }}
                                  style={{ 
                                    backgroundColor: '#FFFFFF', 
                                    color: '#af1daa', 
                                    border: '1px solid #af1daa', 
                                    padding: '0.5rem 0.95rem', 
                                    borderRadius: '6px', 
                                    fontSize: '0.82rem', 
                                    fontWeight: '700', 
                                    cursor: 'pointer',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.4rem',
                                    boxShadow: '0 2px 6px rgba(175, 29, 170, 0.08)'
                                  }}
                                >
                                  {addBtn.icon} {addBtn.label}
                                </button>
                              ))}
                            </div>
                          </div>

                        </div>

                      </div>

                      {/* COLUMNA DERECHA: CONFIGURACIÓN, AUTOR & BOTONES DE PUBLICACIÓN (IDÉNTICO FOTO 1) */}
                      <div style={{ backgroundColor: '#FAF5FF', padding: '1.75rem', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                        
                        {/* ESTADO DE PUBLICACIÓN (DROPDOWN UX/UI PERSONALIZADO) */}
                        <div style={{ marginBottom: '1.75rem', position: 'relative' }}>
                          <label style={{ display: 'block', color: '#1E1B4B', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '0.5rem' }}>
                            ESTADO DE PUBLICACIÓN
                          </label>
                          {(() => {
                            const statusOptions = [
                              { value: 'Publicado', label: 'Publicado Inmediatamente', desc: 'Visible en el portal público', dot: '#22C55E', bg: 'rgba(34, 197, 94, 0.12)' },
                              { value: 'Borrador', label: 'Borrador', desc: 'Guardado privado en intranet', dot: '#F59E0B', bg: 'rgba(245, 158, 11, 0.14)' },
                              { value: 'Programado', label: 'Programado', desc: 'Listo para lanzamiento', dot: '#af1daa', bg: 'rgba(175, 29, 170, 0.12)' },
                            ];
                            const currentOpt = statusOptions.find(o => o.value === editorStatus) || statusOptions[0];
                            return (
                              <div style={{ position: 'relative' }}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setIsStatusDropdownOpen(prev => !prev);
                                    setIsCategoryDropdownOpen(false);
                                  }}
                                  style={{
                                    width: '100%',
                                    padding: '0.72rem 0.9rem',
                                    border: isStatusDropdownOpen ? '1.5px solid #af1daa' : '1px solid #CBD5E1',
                                    borderRadius: '10px',
                                    backgroundColor: '#FFFFFF',
                                    color: '#1E1B4B',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '0.6rem',
                                    cursor: 'pointer',
                                    boxShadow: isStatusDropdownOpen ? '0 0 0 3px rgba(175, 29, 170, 0.12)' : '0 2px 6px rgba(15, 23, 42, 0.04)',
                                    transition: 'all 0.2s ease'
                                  }}
                                >
                                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.86rem', fontWeight: '700', color: '#1E1B4B' }}>
                                    <span style={{
                                      width: '10px',
                                      height: '10px',
                                      borderRadius: '50%',
                                      backgroundColor: currentOpt.dot,
                                      boxShadow: `0 0 0 3px ${currentOpt.bg}`,
                                      flexShrink: 0
                                    }} />
                                    {currentOpt.label}
                                  </span>
                                  <ChevronDown
                                    size={17}
                                    style={{
                                      color: '#af1daa',
                                      transform: isStatusDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                      transition: 'transform 0.2s ease',
                                      flexShrink: 0
                                    }}
                                  />
                                </button>

                                {isStatusDropdownOpen && (
                                  <div style={{
                                    position: 'absolute',
                                    top: 'calc(100% + 6px)',
                                    left: 0,
                                    right: 0,
                                    backgroundColor: '#FFFFFF',
                                    borderRadius: '12px',
                                    border: '1px solid #E2E8F0',
                                    boxShadow: '0 16px 36px rgba(15, 23, 42, 0.14)',
                                    padding: '0.4rem',
                                    zIndex: 60,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '0.2rem'
                                  }}>
                                    {statusOptions.map((opt) => {
                                      const selected = editorStatus === opt.value;
                                      return (
                                        <button
                                          key={opt.value}
                                          type="button"
                                          onClick={() => {
                                            setEditorStatus(opt.value);
                                            setIsStatusDropdownOpen(false);
                                          }}
                                          style={{
                                            width: '100%',
                                            textAlign: 'left',
                                            padding: '0.6rem 0.75rem',
                                            borderRadius: '8px',
                                            border: 'none',
                                            backgroundColor: selected ? '#FAF5FF' : 'transparent',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            gap: '0.5rem',
                                            transition: 'background-color 0.15s ease'
                                          }}
                                          onMouseEnter={(e) => { if (!selected) e.currentTarget.style.backgroundColor = '#F8FAFC'; }}
                                          onMouseLeave={(e) => { if (!selected) e.currentTarget.style.backgroundColor = 'transparent'; }}
                                        >
                                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                            <span style={{ width: '9px', height: '9px', borderRadius: '50%', backgroundColor: opt.dot, flexShrink: 0 }} />
                                            <div>
                                              <div style={{ fontSize: '0.83rem', fontWeight: selected ? '800' : '600', color: selected ? '#af1daa' : '#1E1B4B', lineHeight: 1.25 }}>
                                                {opt.label}
                                              </div>
                                              <div style={{ fontSize: '0.7rem', color: '#64748B', fontWeight: '500', marginTop: '2px' }}>
                                                {opt.desc}
                                              </div>
                                            </div>
                                          </div>
                                          {selected && <CheckCircle2 size={16} style={{ color: '#af1daa', flexShrink: 0 }} />}
                                        </button>
                                      );
                                    })}
                                  </div>
                                )}
                              </div>
                            );
                          })()}

                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.75rem', color: '#334155', fontSize: '0.85rem', fontWeight: '600' }}>
                            <Calendar size={16} style={{ color: '#af1daa' }} />
                            <span>{(!editingArticle?.date || editingArticle.date === '15 de Diciembre, 2026') ? formatLongDateEs() : editingArticle.date}</span>
                          </div>
                        </div>

                        {/* DETALLES DEL AUTOR */}
                        <div style={{ marginBottom: '1.75rem', borderTop: '1px solid #E2E8F0', paddingTop: '1.25rem' }}>
                          <label style={{ display: 'block', color: '#1E1B4B', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '0.75rem' }}>
                            DETALLES DEL AUTOR
                          </label>
                          
                          <div style={{ marginBottom: '0.85rem' }}>
                            <span style={{ display: 'block', color: '#64748B', fontSize: '0.7rem', fontWeight: '700', marginBottom: '0.25rem' }}>NOMBRE DEL AUTOR</span>
                            <input 
                              id="input-article-author"
                              key={editingArticle ? editingArticle.author : 'new-author'}
                              type="text" 
                              placeholder="Ej. Sheila Silva Mayo" 
                              defaultValue={editingArticle ? editingArticle.author : ''}
                              style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #E2E8F0', borderRadius: '6px', fontSize: '0.85rem', backgroundColor: '#FFFFFF', color: '#1E1B4B', fontWeight: '600', boxSizing: 'border-box' }}
                            />
                          </div>

                          <div>
                            <span style={{ display: 'block', color: '#64748B', fontSize: '0.7rem', fontWeight: '700', marginBottom: '0.25rem' }}>CARGO</span>
                            <input 
                              id="input-article-role"
                              key={editingArticle ? editingArticle.role : 'new-author-role'}
                              type="text" 
                              placeholder="Ej. Abogado de LG ABOGADOS" 
                              defaultValue={editingArticle ? editingArticle.role : ''}
                              style={{ width: '100%', padding: '0.6rem 0.75rem', border: '1px solid #E2E8F0', borderRadius: '6px', fontSize: '0.85rem', backgroundColor: '#FFFFFF', color: '#1E1B4B', fontWeight: '600', boxSizing: 'border-box' }}
                            />
                          </div>
                        </div>

                        {/* ETIQUETAS / CATEGORÍA CONECTADAS AL CATÁLOGO PÚBLICO (DROPDOWN PERSONALIZADO) */}
                        <div style={{ marginBottom: '2rem', borderTop: '1px solid #E2E8F0', paddingTop: '1.25rem', position: 'relative' }}>
                          <label style={{ display: 'block', color: '#1E1B4B', fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.5px', marginBottom: '0.75rem' }}>
                            ETIQUETAS / CATEGORÍA
                          </label>

                          <div style={{ position: 'relative', marginBottom: '1rem' }}>
                            <button
                              type="button"
                              onClick={() => {
                                setIsCategoryDropdownOpen(prev => !prev);
                                setIsStatusDropdownOpen(false);
                              }}
                              style={{
                                width: '100%',
                                padding: '0.7rem 0.9rem',
                                border: isCategoryDropdownOpen ? '1.5px solid #af1daa' : '1px solid #CBD5E1',
                                borderRadius: '10px',
                                backgroundColor: '#FFFFFF',
                                color: '#1E1B4B',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '0.5rem',
                                cursor: 'pointer',
                                boxShadow: isCategoryDropdownOpen ? '0 0 0 3px rgba(175, 29, 170, 0.12)' : '0 2px 6px rgba(15, 23, 42, 0.04)',
                                transition: 'all 0.2s ease'
                              }}
                            >
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: '700', color: '#1E1B4B' }}>
                                <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#af1daa', flexShrink: 0 }} />
                                {editorCategory}
                              </span>
                              <ChevronDown
                                size={17}
                                style={{
                                  color: '#af1daa',
                                  transform: isCategoryDropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                  transition: 'transform 0.2s ease',
                                  flexShrink: 0
                                }}
                              />
                            </button>

                            {isCategoryDropdownOpen && (
                              <div style={{
                                position: 'absolute',
                                top: 'calc(100% + 6px)',
                                left: 0,
                                right: 0,
                                maxHeight: '240px',
                                overflowY: 'auto',
                                backgroundColor: '#FFFFFF',
                                borderRadius: '12px',
                                border: '1px solid #E2E8F0',
                                boxShadow: '0 16px 36px rgba(15, 23, 42, 0.14)',
                                padding: '0.35rem',
                                zIndex: 60
                              }}>
                                {[
                                  'Gestión de Riesgos',
                                  'Compliance',
                                  'Buen Gobierno Corporativo',
                                  'ESG',
                                  'Anti-Corrupción',
                                  'SAGRILAFT & PTEE',
                                  'Ética e Integridad',
                                  'Compliance Penal',
                                  'Tax Compliance',
                                  'Protección de Datos'
                                ].map((catName) => {
                                  const selected = editorCategory === catName;
                                  return (
                                    <button
                                      key={catName}
                                      type="button"
                                      onClick={() => {
                                        setEditorCategory(catName);
                                        setIsCategoryDropdownOpen(false);
                                      }}
                                      style={{
                                        width: '100%',
                                        textAlign: 'left',
                                        padding: '0.55rem 0.75rem',
                                        borderRadius: '8px',
                                        border: 'none',
                                        backgroundColor: selected ? '#FAF5FF' : 'transparent',
                                        color: selected ? '#af1daa' : '#334155',
                                        fontWeight: selected ? '700' : '600',
                                        fontSize: '0.83rem',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        gap: '0.5rem'
                                      }}
                                      onMouseEnter={(e) => { if (!selected) e.currentTarget.style.backgroundColor = '#F8FAFC'; }}
                                      onMouseLeave={(e) => { if (!selected) e.currentTarget.style.backgroundColor = 'transparent'; }}
                                    >
                                      <span>{catName}</span>
                                      {selected && <CheckCircle2 size={15} style={{ color: '#af1daa', flexShrink: 0 }} />}
                                    </button>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* BOTONES DE ACCIÓN FUNCIONALES */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                          <button 
                            type="button"
                            onClick={async () => {
                              const titleVal = (document.getElementById('input-article-title') as HTMLInputElement)?.value?.trim();
                              const authorVal = (document.getElementById('input-article-author') as HTMLInputElement)?.value?.trim();
                              const roleVal = (document.getElementById('input-article-role') as HTMLInputElement)?.value?.trim();
                              const catVal = editorCategory || 'Gestión de Riesgos';
                              const statusVal = editorStatus || 'Publicado';

                              const newTitle = titleVal || (editingArticle ? editingArticle.title : "NUEVA PUBLICACIÓN");
                              const newAuthor = authorVal || (editingArticle ? editingArticle.author : "WIC COLOMBIA");
                              const newRole = roleVal || (editingArticle ? editingArticle.role : "ESPECIALISTA EN COMPLIANCE");
                              let newImg = articleCover || editingArticle?.image || "/Fotos/Imagen para Inicio - 02.webp";

                              const firstP = editorBlocks.find(b => b.type === 'paragraph')?.text || '';
                              const firstQuote = editorBlocks.find(b => b.type === 'quote')?.text || '';
                              const secondP = editorBlocks.filter(b => b.type === 'paragraph')[1]?.text || '';
                              const firstCards = editorBlocks.find(b => b.type === 'cards');
                              const thirdP = editorBlocks.filter(b => b.type === 'paragraph')[2]?.text || '';

                              const summaryVal = firstP.length > 0 ? (firstP.slice(0, 180) + "...") : "Publicación sobre ética y cumplimiento normativo.";

                              try {
                                if (newImg.startsWith('data:image/')) {
                                  newImg = await uploadImageToServer(newImg, 'articulos');
                                  setArticleCover(newImg);
                                }
                                newImg = buildImageUrlWithMeta(newImg, coverPos.x, coverPos.y, coverFormat);

                                const isNewArt = !editingArticle || isPreviewUnsavedNew || editingArticle.id === 'preview-current';
                                const validDate = (!editingArticle?.date || editingArticle.date === '15 de Diciembre, 2026' || editingArticle.date === 'Hoy')
                                  ? formatLongDateEs()
                                  : editingArticle.date;

                                const articlePayload: Article = {
                                  id: isNewArt ? `new-${Date.now()}` : editingArticle!.id,
                                  title: newTitle,
                                  category: catVal,
                                  categories: [catVal],
                                  author: newAuthor,
                                  authorPhoto: editingArticle?.authorPhoto || "/Fotos/Miembros/ADRIANA PATRICIA GOMEZ BARAJAS.webp",
                                  role: newRole,
                                  date: validDate,
                                  readTime: "4 min de lectura",
                                  summary: summaryVal,
                                  image: newImg,
                                  status: statusVal,
                                  blocks: editorBlocks,
                                  content: firstP,
                                  quote: firstQuote,
                                  paragraph2: secondP,
                                  card1Title: firstCards?.card1Title,
                                  card1Text: firstCards?.card1Text,
                                  card2Title: firstCards?.card2Title,
                                  card2Text: firstCards?.card2Text,
                                  paragraph3: thirdP
                                };

                                await saveArticulo({ ...articlePayload, db_id: isNewArt ? undefined : (editingArticle as any)?.db_id, slug: isNewArt ? undefined : (editingArticle as any)?.slug }, { isNew: isNewArt });
                                const freshArts = await getArticulos(true);
                                if (freshArts.length > 0) setArticlesList(freshArts);
                                setIsPreviewUnsavedNew(false);

                                showAdminToast(
                                  statusVal === 'Borrador' ? '¡Borrador guardado exitosamente!' : '¡Artículo publicado exitosamente!',
                                  `"${newTitle}" ya está guardado en la base de datos de WIC.`,
                                  'success'
                                );
                                setAdminSubTab('blog-list');
                              } catch (err) {
                                console.error("Error al persistir artículo en MySQL:", err);
                                showAdminToast('Error al publicar artículo', err instanceof Error ? err.message : 'Error de conexión con la base de datos.', 'error');
                              }
                            }}
                            style={{ 
                              width: '100%', 
                              padding: '0.85rem', 
                              backgroundColor: '#af1daa', 
                              color: '#FFFFFF', 
                              border: 'none', 
                              borderRadius: '6px', 
                              fontWeight: '700', 
                              fontSize: '0.9rem',
                              letterSpacing: '1px',
                              cursor: 'pointer',
                              boxShadow: '0 4px 12px rgba(175, 29, 170, 0.3)'
                            }}
                          >
                            PUBLICAR
                          </button>

                          <button 
                            type="button"
                            onClick={async () => {
                              const titleVal = (document.getElementById('input-article-title') as HTMLInputElement)?.value?.trim();
                              const authorVal = (document.getElementById('input-article-author') as HTMLInputElement)?.value?.trim();
                              const roleVal = (document.getElementById('input-article-role') as HTMLInputElement)?.value?.trim();
                              const catVal = editorCategory || 'Gestión de Riesgos';

                              const newTitle = titleVal || (editingArticle ? editingArticle.title : "BORRADOR DE PUBLICACIÓN");
                              const newAuthor = authorVal || (editingArticle ? editingArticle.author : "WIC COLOMBIA");
                              const newRole = roleVal || (editingArticle ? editingArticle.role : "ESPECIALISTA EN COMPLIANCE");
                              let newImg = articleCover || editingArticle?.image || "/Fotos/Imagen para Inicio - 02.webp";

                              const firstP = editorBlocks.find(b => b.type === 'paragraph')?.text || '';
                              const firstQuote = editorBlocks.find(b => b.type === 'quote')?.text || '';
                              const secondP = editorBlocks.filter(b => b.type === 'paragraph')[1]?.text || '';
                              const firstCards = editorBlocks.find(b => b.type === 'cards');
                              const thirdP = editorBlocks.filter(b => b.type === 'paragraph')[2]?.text || '';

                              const summaryVal = firstP.length > 0 ? (firstP.slice(0, 180) + "...") : "Borrador en desarrollo...";

                              try {
                                if (newImg.startsWith('data:image/')) {
                                  newImg = await uploadImageToServer(newImg, 'articulos');
                                  setArticleCover(newImg);
                                }
                                newImg = buildImageUrlWithMeta(newImg, coverPos.x, coverPos.y, coverFormat);

                                const isNewArt = !editingArticle || isPreviewUnsavedNew || editingArticle.id === 'preview-current';
                                const validDate = (!editingArticle?.date || editingArticle.date === '15 de Diciembre, 2026' || editingArticle.date === 'Hoy')
                                  ? formatLongDateEs()
                                  : editingArticle.date;

                                const draftPayload: Article = {
                                  id: isNewArt ? `draft-${Date.now()}` : editingArticle!.id,
                                  title: newTitle,
                                  category: catVal,
                                  categories: [catVal],
                                  author: newAuthor,
                                  authorPhoto: editingArticle?.authorPhoto || "/Fotos/Miembros/ADRIANA PATRICIA GOMEZ BARAJAS.webp",
                                  role: newRole,
                                  date: validDate,
                                  readTime: "4 min de lectura",
                                  summary: summaryVal,
                                  image: newImg,
                                  status: "Borrador",
                                  blocks: editorBlocks,
                                  content: firstP,
                                  quote: firstQuote,
                                  paragraph2: secondP,
                                  card1Title: firstCards?.card1Title,
                                  card1Text: firstCards?.card1Text,
                                  card2Title: firstCards?.card2Title,
                                  card2Text: firstCards?.card2Text,
                                  paragraph3: thirdP
                                };

                                await saveArticulo({ ...draftPayload, db_id: isNewArt ? undefined : (editingArticle as any)?.db_id, slug: isNewArt ? undefined : (editingArticle as any)?.slug }, { isNew: isNewArt });
                                const freshArts = await getArticulos(true);
                                if (freshArts.length > 0) setArticlesList(freshArts);
                                setIsPreviewUnsavedNew(false);

                                showAdminToast('¡Borrador guardado exitosamente!', `"${newTitle}" quedó almacenado en la base de datos.`, 'success');
                                setAdminSubTab('blog-list');
                              } catch (err) {
                                console.error("Error al persistir borrador en MySQL:", err);
                                showAdminToast('Error al guardar borrador', err instanceof Error ? err.message : 'Error de conexión con la base de datos.', 'error');
                              }
                            }}
                            style={{ 
                              width: '100%', 
                              padding: '0.85rem', 
                              backgroundColor: 'transparent', 
                              color: '#af1daa', 
                              border: '1.5px solid #af1daa', 
                              borderRadius: '6px', 
                              fontWeight: '700', 
                              fontSize: '0.9rem',
                              letterSpacing: '1px',
                              cursor: 'pointer' 
                            }}
                          >
                            GUARDAR (BORRADOR)
                          </button>
                        </div>

                        <div style={{ textAlign: 'center' }}>
                          <a 
                            href="#preview" 
                            onClick={(e) => { 
                              e.preventDefault(); 
                              const titleVal = (document.getElementById('input-article-title') as HTMLInputElement)?.value?.trim() || editingArticle?.title || "Vista Previa de Entrada";
                              const authorVal = (document.getElementById('input-article-author') as HTMLInputElement)?.value?.trim() || editingArticle?.author || "WIC COLOMBIA";
                              const roleVal = (document.getElementById('input-article-role') as HTMLInputElement)?.value?.trim() || editingArticle?.role || "Líder de Cumplimiento";
                              const catVal = editorCategory || editingArticle?.category || "Gestión de Riesgos";

                              const firstP = editorBlocks.find(b => b.type === 'paragraph')?.text || '';
                              const firstQuote = editorBlocks.find(b => b.type === 'quote')?.text || '';
                              const secondP = editorBlocks.filter(b => b.type === 'paragraph')[1]?.text || '';
                              const firstCards = editorBlocks.find(b => b.type === 'cards');
                              const thirdP = editorBlocks.filter(b => b.type === 'paragraph')[2]?.text || '';

                              const rawCover = articleCover || editingArticle?.image || "/Fotos/Imagen para Inicio - 02.webp";
                              const framedCover = buildImageUrlWithMeta(rawCover, coverPos.x, coverPos.y, coverFormat);
                              const validDate = (!editingArticle?.date || editingArticle.date === '15 de Diciembre, 2026')
                                ? formatLongDateEs()
                                : editingArticle.date;

                              const previewArt: Article = {
                                ...(editingArticle || {}),
                                id: editingArticle?.id || 'preview-current',
                                title: titleVal,
                                category: catVal,
                                categories: [catVal],
                                author: authorVal,
                                authorPhoto: editingArticle?.authorPhoto || "/Fotos/Miembros/ADRIANA PATRICIA GOMEZ BARAJAS.webp",
                                role: roleVal,
                                date: validDate,
                                readTime: "4 min de lectura",
                                summary: firstP.slice(0, 180) + "...",
                                image: framedCover,
                                status: editorStatus || "Publicado",
                                blocks: editorBlocks,
                                content: firstP,
                                quote: firstQuote,
                                paragraph2: secondP,
                                card1Title: firstCards?.card1Title,
                                card1Text: firstCards?.card1Text,
                                card2Title: firstCards?.card2Title,
                                card2Text: firstCards?.card2Text,
                                paragraph3: thirdP
                              };

                              if (!editingArticle) {
                                setIsPreviewUnsavedNew(true);
                              }
                              setEditingArticle(previewArt);
                              setAdminPreviewOrigin('blog-editor');
                              setSelectedArticle(previewArt);
                              setActiveTab('contenido');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }} 
                            style={{ color: '#64748B', fontSize: '0.85rem', fontWeight: '600', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}
                          >
                            Ver vista previa pública <ExternalLink size={14} />
                          </a>
                        </div>

                      </div>

                    </div>
                  </div>
                )}

                <div style={{ marginTop: '2.5rem', textAlign: 'center', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                  {(adminSubTab === 'member-editor' || adminSubTab === 'blog-editor') && (
                    <button 
                      onClick={() => setAdminSubTab(adminSubTab === 'member-editor' ? 'members-list' : 'blog-list')}
                      style={{ background: 'none', border: 'none', color: '#af1daa', fontSize: '0.9rem', fontWeight: '700', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      ← Volver al Listado de {adminSubTab === 'member-editor' ? 'Miembros' : 'Blog'}
                    </button>
                  )}
                  <button 
                    onClick={() => {
                      setActiveTab('inicio');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    style={{ background: 'none', border: 'none', color: '#64748B', fontSize: '0.9rem', cursor: 'pointer', textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
                  >
                    <Globe size={16} /> Volver a la Web Pública de WIC
                  </button>
                </div>
              </main>
            </div>
          ) : (
            /* FORMULARIO DE LOGIN SI NO HA INICIADO SESIÓN */
            <div style={{ 
              backgroundColor: '#FCF8FF', 
              minHeight: '100vh', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              padding: '2rem 1rem'
            }}>
            <div style={{ 
              backgroundColor: '#FFFFFF', 
              width: '100%', 
              maxWidth: '430px', 
              borderRadius: '6px', 
              boxShadow: '0 10px 30px rgba(0,0,0,0.06)', 
              overflow: 'hidden',
              position: 'relative'
            }}>
              {/* FRANJA DE CORONA SUPERIOR MORADA */}
              <div style={{ height: '6px', backgroundColor: '#af1daa' }} />

              <div style={{ padding: '2.5rem 2rem 2.5rem 2rem' }}>
                <h1 style={{ 
                  color: '#1E1B4B', 
                  fontSize: '2.2rem', 
                  fontFamily: "'Montserrat', sans-serif", 
                  fontWeight: '600', 
                  marginBottom: '0.4rem' 
                }}>
                  Iniciar Sesión
                </h1>
                <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '1.75rem' }}>
                  Acceso exclusivo y seguro para administradores y directivas de WIC Colombia.
                </p>

                {isLoggedIn ? (
                  <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                    <div style={{ 
                      width: '64px', 
                      height: '64px', 
                      backgroundColor: '#DCFCE7', 
                      color: '#166534', 
                      borderRadius: '50%', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      margin: '0 auto 1.25rem auto',
                      fontSize: '1.75rem',
                      fontWeight: 'bold',
                      boxShadow: '0 4px 14px rgba(22, 101, 52, 0.15)'
                    }}>
                      ✓
                    </div>
                    <span style={{ 
                      display: 'inline-block',
                      backgroundColor: '#F3E8FF',
                      color: '#af1daa',
                      padding: '0.3rem 0.85rem',
                      borderRadius: '9999px',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      letterSpacing: '0.5px',
                      textTransform: 'uppercase',
                      marginBottom: '0.6rem'
                    }}>
                      Sesión Activa
                    </span>
                    <h3 style={{ color: '#0F172A', marginBottom: '0.4rem', fontSize: '1.3rem', fontWeight: '800' }}>{currentAdminUser}</h3>
                    <p style={{ color: '#64748B', fontSize: '0.88rem', marginBottom: '1.75rem' }}>
                      Tu cuenta directiva se encuentra autenticada y lista para gestionar miembros y contenidos.
                    </p>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      <button 
                        className="btn btn-fuchsia"
                        onClick={() => {
                          setAdminSubTab('dashboard');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        style={{ width: '100%', backgroundColor: '#af1daa', padding: '0.85rem', fontWeight: '700', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                      >
                        <LayoutDashboard size={18} /> Ir al Panel de Control
                      </button>

                      <button 
                        onClick={handleLogout}
                        style={{ 
                          width: '100%', 
                          padding: '0.75rem', 
                          backgroundColor: 'transparent', 
                          color: '#EF4444', 
                          border: '1px solid #FCA5A5', 
                          borderRadius: '6px', 
                          fontWeight: '700', 
                          fontSize: '0.88rem', 
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.4rem',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FEF2F2'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <LogOut size={16} /> Cerrar Sesión
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleLogin}>
                    {/* MENSAJE DE ERROR SI CREDENCIALES SON INVÁLIDAS */}
                    {loginError && (
                      <div style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.65rem',
                        backgroundColor: '#FEF2F2',
                        border: '1px solid #FCA5A5',
                        borderRadius: '8px',
                        padding: '0.85rem 1rem',
                        marginBottom: '1.5rem',
                        color: '#991B1B',
                        fontSize: '0.85rem',
                        lineHeight: '1.4'
                      }}>
                        <AlertTriangle size={18} style={{ color: '#EF4444', flexShrink: 0, marginTop: '2px' }} />
                        <div>
                          <strong style={{ display: 'block', marginBottom: '0.15rem' }}>Acceso denegado</strong>
                          <span>{loginError}</span>
                        </div>
                      </div>
                    )}

                    {/* INPUT CORREO */}
                    <div style={{ marginBottom: '1.5rem' }}>
                      <label style={{ 
                        display: 'block', 
                        color: '#64748B', 
                        fontSize: '0.75rem', 
                        fontWeight: '700', 
                        letterSpacing: '0.5px',
                        marginBottom: '0.4rem',
                        textTransform: 'uppercase'
                      }}>
                        CORREO ELECTRÓNICO INSTITUCIONAL
                      </label>
                      <div style={{ position: 'relative' }}>
                        <input 
                          type="email"
                          required
                          value={loginEmail}
                          onChange={(e) => {
                            setLoginEmail(e.target.value);
                            if (loginError) setLoginError('');
                          }}
                          placeholder="admin@wiccolombia.com"
                          style={{ 
                            width: '100%', 
                            padding: '0.75rem 2.5rem 0.75rem 0.85rem', 
                            border: loginError ? '1.5px solid #EF4444' : '1px solid #E2E8F0', 
                            borderRadius: '6px', 
                            fontSize: '0.95rem',
                            backgroundColor: '#FAF5FF',
                            color: '#1E1B4B',
                            outline: 'none',
                            transition: 'border-color 0.2s ease'
                          }}
                        />
                        <Mail size={18} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }} />
                      </div>
                    </div>

                    {/* INPUT CONTRASEÑA */}
                    <div style={{ marginBottom: '1.5rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                        <label style={{ 
                          color: '#64748B', 
                          fontSize: '0.75rem', 
                          fontWeight: '700', 
                          letterSpacing: '0.5px',
                          textTransform: 'uppercase'
                        }}>
                          CONTRASEÑA DIRECTIVA
                        </label>
                        <button
                          type="button"
                          onClick={() => showAdminToast('Recuperación de credenciales', 'Contacta al soporte institucional en informes@wiccolombia.com', 'success')}
                          style={{ background: 'none', border: 'none', color: '#af1daa', fontSize: '0.8rem', fontWeight: '600', cursor: 'pointer', padding: 0 }}
                        >
                          ¿Olvidó su clave?
                        </button>
                      </div>
                      <div style={{ position: 'relative' }}>
                        <input 
                          type={showPassword ? "text" : "password"}
                          required
                          value={loginPassword}
                          onChange={(e) => {
                            setLoginPassword(e.target.value);
                            if (loginError) setLoginError('');
                          }}
                          placeholder="Ingresa tu clave de acceso"
                          style={{ 
                            width: '100%', 
                            padding: '0.75rem 2.75rem 0.75rem 0.85rem', 
                            border: loginError ? '1.5px solid #EF4444' : '1px solid #E2E8F0', 
                            borderRadius: '6px', 
                            fontSize: '0.95rem',
                            backgroundColor: '#FAF5FF',
                            color: '#1E1B4B',
                            outline: 'none',
                            transition: 'border-color 0.2s ease'
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          style={{
                            position: 'absolute',
                            right: '10px',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            background: 'none',
                            border: 'none',
                            color: '#94A3B8',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            padding: '4px'
                          }}
                          title={showPassword ? "Ocultar contraseña" : "Ver contraseña"}
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>

                    {/* CHECKBOX */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.75rem' }}>
                      <input 
                        type="checkbox" 
                        id="remember" 
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        style={{ cursor: 'pointer', accentColor: '#af1daa', width: '16px', height: '16px' }} 
                      />
                      <label htmlFor="remember" style={{ color: '#64748B', fontSize: '0.85rem', cursor: 'pointer', userSelect: 'none' }}>
                        Recordar mi sesión en este dispositivo
                      </label>
                    </div>

                    {/* BOTÓN INGRESAR */}
                    <button 
                      type="submit"
                      disabled={isLoggingIn}
                      style={{ 
                        width: '100%', 
                        padding: '0.9rem', 
                        backgroundColor: '#af1daa', 
                        color: '#FFFFFF', 
                        border: 'none', 
                        borderRadius: '6px', 
                        fontSize: '0.92rem', 
                        fontWeight: '700', 
                        letterSpacing: '1px',
                        cursor: isLoggingIn ? 'wait' : 'pointer',
                        opacity: isLoggingIn ? 0.75 : 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        boxShadow: '0 4px 14px rgba(175, 29, 170, 0.35)',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => { if (!isLoggingIn) e.currentTarget.style.backgroundColor = '#90128c'; }}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#af1daa'}
                    >
                      <LockIcon size={16} /> {isLoggingIn ? 'VERIFICANDO ACCESO...' : <>INGRESAR AL PANEL <span>→</span></>}
                    </button>

                    {/* PIE DE SEGURIDAD INSTITUCIONAL */}
                    <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid #F1F5F9', textAlign: 'center' }}>
                      <p style={{ color: '#94A3B8', fontSize: '0.78rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem', margin: 0 }}>
                        <ShieldCheck size={14} style={{ color: '#af1daa' }} /> Acceso protegido. Sistema de autenticación directiva WIC Colombia.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        )

      }
    </>
  );
}
