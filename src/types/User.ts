// define la estructura de un usuario registrado o autenticado en nuestro E-commerce
// User representa los datos básicos del usuario
// Sirve para que AuthContext pueda manejar informacion del usuario


export interface User {
    id: string;
    name: string;
    email: string;
}
