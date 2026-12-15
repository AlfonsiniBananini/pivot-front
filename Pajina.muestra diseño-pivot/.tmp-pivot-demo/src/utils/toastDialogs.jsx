import toast from 'react-hot-toast';

export const confirmToast = ({
    title,
    message,
    confirmText = 'Aceptar',
    cancelText = 'Cancelar',
    variant = 'default',
}) => new Promise((resolve) => {
    toast.custom(
        ({ id }) => {
            const close = (confirmed) => {
                toast.dismiss(id);
                resolve(confirmed);
            };

            return (
                <div className={`custom-confirmation-toast ${variant === 'danger' ? 'is-danger' : ''}`} role="group" aria-labelledby={`${id}-title`}>
                    <div className="custom-confirmation-toast-copy">
                        <strong id={`${id}-title`}>{title}</strong>
                        <p>{message}</p>
                    </div>
                    <div className="custom-confirmation-toast-actions">
                        <button type="button" className="toast-dialog-button toast-dialog-cancel" onClick={() => close(false)}>
                            {cancelText}
                        </button>
                        <button type="button" className="toast-dialog-button toast-dialog-confirm" onClick={() => close(true)}>
                            {confirmText}
                        </button>
                    </div>
                </div>
            );
        },
        { duration: Infinity, position: 'top-center' }
    );
});

export const promptToast = ({
    title,
    message,
    placeholder = '',
    submitText = 'Continuar',
    cancelText = 'Cancelar',
}) => new Promise((resolve) => {
    toast.custom(
        ({ id }) => {
            const close = (result) => {
                toast.dismiss(id);
                resolve(result);
            };

            const submit = (event) => {
                event.preventDefault();
                const form = event.currentTarget;
                const campo = form.elements.namedItem('reason');
                const respuesta = new FormData(form).get('reason').trim();

                if (!respuesta) {
                    campo.setCustomValidity('Escribe una razón para continuar.');
                    campo.reportValidity();
                    return;
                }

                close(respuesta);
            };

            return (
                <form className="custom-confirmation-toast prompt-toast" onSubmit={submit} aria-labelledby={`${id}-title`}>
                    <div className="custom-confirmation-toast-copy">
                        <strong id={`${id}-title`}>{title}</strong>
                        <p>{message}</p>
                    </div>
                    <label className="toast-dialog-label" htmlFor={`${id}-input`}>Motivo</label>
                    <textarea
                        id={`${id}-input`}
                        name="reason"
                        autoFocus
                        onChange={(event) => event.currentTarget.setCustomValidity('')}
                        placeholder={placeholder}
                        rows={3}
                        required
                    />
                    <div className="custom-confirmation-toast-actions">
                        <button type="button" className="toast-dialog-button toast-dialog-cancel" onClick={() => close(null)}>
                            {cancelText}
                        </button>
                        <button type="submit" className="toast-dialog-button toast-dialog-confirm toast-dialog-danger">
                            {submitText}
                        </button>
                    </div>
                </form>
            );
        },
        { duration: Infinity, position: 'top-center' }
    );
});
