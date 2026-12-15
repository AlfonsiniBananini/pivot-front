import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Link, useNavigate } from 'react-router-dom';
import './AdminDashboard.css';
import { apiUrl } from '../api';
import { confirmToast, promptToast } from '../utils/toastDialogs';
import { TbArrowLeft, TbCircleCheck, TbCircleX, TbCrown, TbMail, TbSparkles, TbUser } from 'react-icons/tb';

function AdminDashboard() {
    const navigate = useNavigate();
    const [usuario, setUsuario] = useState(null);
    const [pendientes, setPendientes] = useState([]);
    const [procesandoId, setProcesandoId] = useState(null);

    useEffect(() => {
        const usuarioGuardado = localStorage.getItem('usuarioPivot');
        const sessionToken = localStorage.getItem('pivotSessionToken');
        if (!usuarioGuardado) {
            navigate('/login', { replace: true });
            return;
        }

        let user;
        try {
            user = JSON.parse(usuarioGuardado);
        } catch {
            localStorage.removeItem('usuarioPivot');
            localStorage.removeItem('pivotSessionToken');
            navigate('/login', { replace: true });
            return;
        }

        if (!user || user.rol !== 'admin') {
            toast.error('Acceso exclusivo para administradores.');
            navigate('/', { replace: true });
            return;
        }
        if (!sessionToken) {
            toast.error('Inicia sesión nuevamente para validar tu sesión de administrador.');
            localStorage.removeItem('usuarioPivot');
            navigate('/login', { replace: true });
            return;
        }

        setUsuario(user);
        fetch(apiUrl('admin/businesses/pending'), {
            headers: { Authorization: `Bearer ${sessionToken}` },
        })
            .then(async (res) => {
                const data = await res.json();
                if (res.status === 401) {
                    localStorage.removeItem('usuarioPivot');
                    localStorage.removeItem('pivotSessionToken');
                    toast.error(data.error || 'La sesión expiró. Inicia sesión nuevamente.');
                    navigate('/login', { replace: true });
                    return null;
                }
                return data;
            })
            .then(data => {
                if (Array.isArray(data)) {
                    setPendientes(data);
                } else if (data) {
                    console.error('Error del servidor:', data.error);
                    toast.error(data.error || 'No se pudieron cargar las solicitudes.');
                }
            })
            .catch(err => {
                console.error('Error al cargar pendientes:', err);
                toast.error('No se pudieron cargar las solicitudes.');
            });
    }, [navigate]);

    const procesarNegocio = async (idNegocio, accion) => {
        if (procesandoId !== null) return;
        setProcesandoId(idNegocio);

        try {
            let razon = '';
            if (accion === 'rechazado') {
                razon = await promptToast({
                    title: 'Rechazar negocio',
                    message: 'Escribe la razón del rechazo. El proveedor podrá verla.',
                    placeholder: 'Motivo del rechazo',
                    submitText: 'Rechazar',
                });
                if (razon === null) return;
            } else {
                const confirmado = await confirmToast({
                    title: 'Aprobar negocio',
                    message: '¿Estás seguro de que quieres aprobar este lugar?',
                    confirmText: 'Aprobar',
                });
                if (!confirmado) return;
            }

            const respuesta = await fetch(apiUrl(`admin/businesses/${encodeURIComponent(idNegocio)}`), {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('pivotSessionToken') || ''}`,
                },
                body: JSON.stringify({
                    accion,
                    razon,
                }),
            });
            const data = await respuesta.json();

            if (respuesta.status === 401) {
                localStorage.removeItem('usuarioPivot');
                localStorage.removeItem('pivotSessionToken');
                toast.error(data.error || 'La sesión expiró. Inicia sesión nuevamente.');
                navigate('/login', { replace: true });
                return;
            }
            if (data.success) {
                toast.success(data.mensaje || 'La solicitud se actualizó correctamente.');
                setPendientes((actuales) => actuales.filter((negocio) => negocio.id_negocio !== idNegocio));
            } else {
                toast.error(data.error || 'No se pudo procesar la solicitud.');
            }
        } catch (err) {
            console.error('Error al procesar el negocio:', err);
            toast.error('No se pudo conectar con el servidor.');
        } finally {
            setProcesandoId(null);
        }
    };

    if (!usuario) return null;

    return (
        <div className="admin-container">
            <div className="admin-header">
                <Link to="/" className="btn-regresar-fav" style={{ textDecoration: 'none', color: '#555', fontWeight: 'bold' }}>
                    <TbArrowLeft aria-hidden="true" /> Regresar
                </Link>
                <h1 className="admin-title"><TbCrown aria-hidden="true" /> Panel de Aprobación</h1>
                <p style={{ color: '#666' }}>Revisa las solicitudes de los proveedores antes de que aparezcan en PIVOT.</p>
            </div>

            {pendientes.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '50px', backgroundColor: '#f8fafc', borderRadius: '12px' }}>
                    <h2 style={{ color: '#94a3b8' }}><TbSparkles aria-hidden="true" /> Todo limpio por aquí</h2>
                    <p style={{ color: '#64748b' }}>No hay solicitudes pendientes de revisión.</p>
                </div>
            ) : (
                <div className="pending-grid">
                    {pendientes.map((negocio) => (
                        <div className="pending-card" key={negocio.id_negocio}>
                            <img src={negocio.imagen} alt={negocio.nombre_negocio} className="pending-img" />

                            <div className="pending-info">
                                <span className="pending-category">{negocio.categoria}</span>
                                <h3 style={{ margin: '10px 0', color: '#1e293b' }}>{negocio.nombre_negocio}</h3>
                                <p style={{ color: '#475569', fontSize: '14px', lineHeight: '1.4' }}>
                                    {negocio.descripcion}
                                </p>

                                <div className="pending-provider">
                                    <strong><TbUser aria-hidden="true" /> Subido por:</strong> {negocio.subido_por} <br />
                                    <strong><TbMail aria-hidden="true" /> Correo:</strong> {negocio.correo_proveedor}
                                </div>
                            </div>

                            <div className="pending-actions">
                                <button
                                    className="btn-reject"
                                    disabled={procesandoId !== null}
                                    onClick={() => procesarNegocio(negocio.id_negocio, 'rechazado')}
                                >
                                    {procesandoId === negocio.id_negocio
                                        ? 'Procesando...'
                                        : <><TbCircleX aria-hidden="true" /> Rechazar</>}
                                </button>
                                <button
                                    className="btn-approve"
                                    disabled={procesandoId !== null}
                                    onClick={() => procesarNegocio(negocio.id_negocio, 'aprobado')}
                                >
                                    {procesandoId === negocio.id_negocio
                                        ? 'Procesando...'
                                        : <><TbCircleCheck aria-hidden="true" /> Aprobar</>}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default AdminDashboard;