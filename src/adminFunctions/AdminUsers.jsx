import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDebounce } from 'use-debounce';
import toast from 'react-hot-toast';
import { TbArrowLeft, TbChevronLeft, TbChevronRight, TbLock, TbRefresh, TbSearch, TbUserCheck, TbUserCog, TbUserX, TbUsers } from 'react-icons/tb';
import { apiUrl } from '../api';
import { confirmToast } from '../utils/toastDialogs';
import './AdminUsers.css';

function AdminUsers() {
    const navigate = useNavigate();
    const [sessionToken, setSessionToken] = useState('');
    const [consulta, setConsulta] = useState('');
    const [consultaDebounced] = useDebounce(consulta, 300);
    const [rol, setRol] = useState('todos');
    const [estado, setEstado] = useState('todos');
    const [pagina, setPagina] = useState(1);
    const [usuarios, setUsuarios] = useState([]);
    const [paginacion, setPaginacion] = useState({ pagina: 1, total: 0, totalPaginas: 0 });
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [recarga, setRecarga] = useState(0);
    const [procesandoId, setProcesandoId] = useState(null);

    useEffect(() => {
        const usuarioGuardado = localStorage.getItem('usuarioPivot');
        const token = localStorage.getItem('pivotSessionToken');
        if (!usuarioGuardado) {
            navigate('/login');
            return;
        }

        try {
            const usuario = JSON.parse(usuarioGuardado);
            if (usuario.rol !== 'admin') {
                toast.error('Acceso exclusivo para administradores.');
                navigate('/');
                return;
            }
        } catch {
            localStorage.removeItem('usuarioPivot');
            localStorage.removeItem('pivotSessionToken');
            navigate('/login');
            return;
        }

        if (!token) {
            toast.error('Inicia sesión nuevamente para administrar usuarios.');
            localStorage.removeItem('usuarioPivot');
            navigate('/login');
            return;
        }
        setSessionToken(token);
    }, [navigate]);

    useEffect(() => {
        if (!sessionToken) return undefined;

        const controller = new AbortController();
        const parametros = new URLSearchParams({
            q: consultaDebounced.trim(),
            rol,
            estado,
            pagina: String(pagina),
            limite: '20',
        });

        setCargando(true);
        setError('');
        fetch(apiUrl(`admin/users?${parametros.toString()}`), {
            headers: { Authorization: `Bearer ${sessionToken}` },
            signal: controller.signal,
        })
            .then(async (response) => {
                const data = await response.json();
                if (!response.ok || !data.success) {
                    if (response.status === 401) {
                        localStorage.removeItem('pivotSessionToken');
                        localStorage.removeItem('usuarioPivot');
                        toast.error(data.error || 'La sesión expiró. Inicia sesión nuevamente.');
                        navigate('/login');
                    }
                    throw new Error(data.error || 'No se pudieron cargar los usuarios.');
                }
                return data;
            })
            .then((data) => {
                setUsuarios(data.data);
                setPaginacion(data.pagination);
            })
            .catch((fetchError) => {
                if (fetchError.name === 'AbortError') return;
                console.error('Error al cargar usuarios:', fetchError);
                setError(fetchError.message || 'No se pudieron cargar los usuarios.');
                setUsuarios([]);
            })
            .finally(() => {
                if (!controller.signal.aborted) setCargando(false);
            });

        return () => controller.abort();
    }, [sessionToken, consultaDebounced, rol, estado, pagina, recarga, navigate]);

    const cambiarRol = async (usuario, nuevoRol) => {
        if (procesandoId !== null || nuevoRol === usuario.rol) return;
        const confirmado = await confirmToast({
            title: 'Cambiar rol de usuario',
            message: `¿Quieres cambiar a ${usuario.nombre_completo} al rol ${nuevoRol === 'proveedor' ? 'Proveedor' : 'Turista'}?`,
            confirmText: 'Cambiar rol',
        });
        if (!confirmado) return;

        setProcesandoId(usuario.id_usuario);
        try {
            const response = await fetch(apiUrl(`admin/users/${encodeURIComponent(usuario.id_usuario)}/role`), {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${sessionToken}`,
                },
                body: JSON.stringify({ rol: nuevoRol }),
            });
            const data = await response.json();
            if (!response.ok || !data.success) {
                if (response.status === 401) {
                    localStorage.removeItem('pivotSessionToken');
                    localStorage.removeItem('usuarioPivot');
                    toast.error(data.error || 'La sesión expiró. Inicia sesión nuevamente.');
                    navigate('/login', { replace: true });
                    return;
                }
                throw new Error(data.error || 'No se pudo cambiar el rol.');
            }
            toast.success(data.mensaje || 'El rol se actualizó correctamente.');
            setRecarga((actual) => actual + 1);
        } catch (actionError) {
            console.error('Error al cambiar el rol:', actionError);
            toast.error(actionError.message || 'No se pudo cambiar el rol.');
        } finally {
            setProcesandoId(null);
        }
    };

    const cambiarEstado = async (usuario) => {
        if (procesandoId !== null) return;
        const activar = usuario.estado === 'suspendido';
        const confirmado = await confirmToast({
            title: activar ? 'Reactivar cuenta' : 'Suspender cuenta',
            message: activar
                ? `¿Quieres reactivar la cuenta de ${usuario.nombre_completo}?`
                : `¿Quieres suspender la cuenta de ${usuario.nombre_completo}? No podrá iniciar sesión y sus datos se conservarán.`,
            confirmText: activar ? 'Reactivar' : 'Suspender',
        });
        if (!confirmado) return;

        setProcesandoId(usuario.id_usuario);
        try {
            const response = await fetch(apiUrl(`admin/users/${encodeURIComponent(usuario.id_usuario)}/status`), {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${sessionToken}`,
                },
                body: JSON.stringify({ activo: activar }),
            });
            const data = await response.json();
            if (!response.ok || !data.success) {
                if (response.status === 401) {
                    localStorage.removeItem('pivotSessionToken');
                    localStorage.removeItem('usuarioPivot');
                    toast.error(data.error || 'La sesión expiró. Inicia sesión nuevamente.');
                    navigate('/login', { replace: true });
                    return;
                }
                throw new Error(data.error || 'No se pudo actualizar el estado de la cuenta.');
            }
            toast.success(data.mensaje || 'El estado de la cuenta se actualizó.');
            setRecarga((actual) => actual + 1);
        } catch (actionError) {
            console.error('Error al cambiar el estado de la cuenta:', actionError);
            toast.error(actionError.message || 'No se pudo actualizar la cuenta.');
        } finally {
            setProcesandoId(null);
        }
    };

    const cambiarConsulta = (value) => {
        setConsulta(value);
        setPagina(1);
    };

    const cambiarRolFiltro = (value) => {
        setRol(value);
        setPagina(1);
    };

    const cambiarEstadoFiltro = (value) => {
        setEstado(value);
        setPagina(1);
    };

    return (
        <main className="admin-users-page">
            <header className="admin-users-header">
                <Link to="/" className="admin-users-back"><TbArrowLeft aria-hidden="true" /> Regresar</Link>
                <div className="admin-users-title-row">
                    <span className="admin-users-title-icon"><TbUsers aria-hidden="true" /></span>
                    <div>
                        <p className="admin-users-eyebrow">Administración</p>
                        <h1>Usuarios</h1>
                    </div>
                </div>
                <p className="admin-users-description">
                    Busca cuentas, administra roles y suspende o reactiva usuarios. Las cuentas administradoras están protegidas.
                </p>
            </header>

            <section className="admin-users-toolbar" aria-label="Filtros de usuarios">
                <label className="admin-users-search">
                    <TbSearch aria-hidden="true" />
                    <input
                        type="search"
                        value={consulta}
                        onChange={(event) => cambiarConsulta(event.target.value)}
                        placeholder="Buscar por nombre, correo o ID"
                        aria-label="Buscar usuarios"
                    />
                </label>
                <label className="admin-users-filter">
                    <span>Rol</span>
                    <select value={rol} onChange={(event) => cambiarRolFiltro(event.target.value)}>
                        <option value="todos">Todos los roles</option>
                        <option value="turista">Turista</option>
                        <option value="proveedor">Proveedor</option>
                        <option value="admin">Administrador</option>
                    </select>
                </label>
                <label className="admin-users-filter">
                    <span>Estado</span>
                    <select value={estado} onChange={(event) => cambiarEstadoFiltro(event.target.value)}>
                        <option value="todos">Todas las cuentas</option>
                        <option value="activos">Activas</option>
                        <option value="suspendidos">Suspendidas</option>
                    </select>
                </label>
                <button
                    type="button"
                    className="admin-users-refresh"
                    onClick={() => setRecarga((actual) => actual + 1)}
                    disabled={cargando}
                    aria-label="Actualizar lista"
                >
                    <TbRefresh aria-hidden="true" />
                </button>
            </section>

            <div className="admin-users-summary">
                <span>{cargando ? 'Cargando cuentas…' : `${paginacion.total} cuentas encontradas`}</span>
            </div>

            {error ? (
                <section className="admin-users-empty admin-users-error" role="alert">
                    <TbUserX aria-hidden="true" />
                    <h2>No se pudo cargar la lista</h2>
                    <p>{error}</p>
                    <button type="button" onClick={() => setRecarga((actual) => actual + 1)}>Intentar de nuevo</button>
                </section>
            ) : !cargando && usuarios.length === 0 ? (
                <section className="admin-users-empty">
                    <TbUserCog aria-hidden="true" />
                    <h2>No hay usuarios para mostrar</h2>
                    <p>Prueba con otros términos o cambia los filtros.</p>
                </section>
            ) : (
                <section className="admin-users-list" aria-label="Lista de usuarios" aria-busy={cargando}>
                    {usuarios.map((usuario) => (
                        <article className={`admin-user-card ${usuario.estado}`} key={usuario.id_usuario}>
                            <div className="admin-user-avatar" aria-hidden="true">
                                {(usuario.nombre_completo || 'U').trim().charAt(0).toUpperCase()}
                            </div>
                            <div className="admin-user-details">
                                <div className="admin-user-name-line">
                                    <h2>{usuario.nombre_completo}</h2>
                                    <span className={`admin-user-status ${usuario.estado}`}>
                                        {usuario.estado === 'activo' ? 'Activa' : 'Suspendida'}
                                    </span>
                                </div>
                                <p>{usuario.correo}</p>
                                <span className="admin-user-meta">ID #{usuario.id_usuario} · Rol: {usuario.rol}</span>
                            </div>
                            <div className="admin-user-actions">
                                {usuario.protegido ? (
                                    <span className="admin-user-protected"><TbLock aria-hidden="true" /> Admin protegido</span>
                                ) : (
                                    <>
                                        <label className="admin-user-role">
                                            <span>Rol</span>
                                            <select
                                                value={usuario.rol === 'proveedor' ? 'proveedor' : 'turista'}
                                                onChange={(event) => cambiarRol(usuario, event.target.value)}
                                                disabled={procesandoId !== null}
                                                aria-label={`Cambiar rol de ${usuario.nombre_completo}`}
                                            >
                                                <option value="turista">Turista</option>
                                                <option value="proveedor">Proveedor</option>
                                            </select>
                                        </label>
                                        <button
                                            type="button"
                                            className={`admin-user-state-action ${usuario.estado === 'activo' ? 'suspend' : 'restore'}`}
                                            onClick={() => cambiarEstado(usuario)}
                                            disabled={procesandoId !== null}
                                        >
                                            {usuario.estado === 'activo'
                                                ? <><TbUserX aria-hidden="true" /> Suspender</>
                                                : <><TbUserCheck aria-hidden="true" /> Reactivar</>}
                                        </button>
                                    </>
                                )}
                            </div>
                        </article>
                    ))}
                </section>
            )}

            {paginacion.totalPaginas > 1 && (
                <nav className="admin-users-pagination" aria-label="Paginación de usuarios">
                    <button
                        type="button"
                        onClick={() => setPagina((actual) => Math.max(1, actual - 1))}
                        disabled={pagina <= 1 || cargando}
                    >
                        <TbChevronLeft aria-hidden="true" /> Anterior
                    </button>
                    <span>Página {pagina} de {paginacion.totalPaginas}</span>
                    <button
                        type="button"
                        onClick={() => setPagina((actual) => Math.min(paginacion.totalPaginas, actual + 1))}
                        disabled={pagina >= paginacion.totalPaginas || cargando}
                    >
                        Siguiente <TbChevronRight aria-hidden="true" />
                    </button>
                </nav>
            )}
        </main>
    );
}

export default AdminUsers;
