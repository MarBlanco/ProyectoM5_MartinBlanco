// Modal
// Componente reutilizable que muestra una ventana emergente.
// Permite mostrar distintos contenidos y cerrarla cuando sea necesario.

import type { ReactNode } from "react"; // Permite recibir contenido de React.
import "./Modal.css"; // Carga los estilos del modal.

// Definimos las propiedades que recibe el componente.
interface ModalProps {
    isOpen: boolean;       // Indica si el modal está abierto.
    onClose: () => void;   // Función que permite cerrarlo.
    title?: string;        // Título opcional.
    children: ReactNode;   // Contenido que mostramos dentro.
}

// Creamos el componente Modal y recibimos sus propiedades.
export function Modal({
    isOpen,
    onClose,
    title,
    children,
}: ModalProps) {

    // Si está cerrado, no mostramos nada.
    if (!isOpen) {
        return null;
    }

    return (
        // Fondo que cubre toda la pantalla. Al hacer clic, cierra el modal.
        <div className="modal-overlay" onClick={onClose}>

            {/* Ventana principal. Evita que el clic se propague al fondo. */}
            <div
                className="modal-content"
                onClick={(event) => event.stopPropagation()}
            >

                {/* Encabezado del modal. */}
                <header className="modal-header">

                    {/* Muestra el título solamente si existe. */}
                    {title && <h2>{title}</h2>}

                    {/* Botón para cerrar el modal. */}
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar ventana"
                    >
                        ×
                    </button>
                </header>

                {/* Aquí mostramos el contenido recibido mediante children. */}
                <div className="modal-body">
                    {children}
                </div>
            </div>
        </div>
    );
}
