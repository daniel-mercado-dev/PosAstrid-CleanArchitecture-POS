using PosAstrid.Domain.Abstractions;

namespace PosAstrid.Domain.Entities
{
    public sealed class Usuario : Entity    
    {
        public string NombreCompleto { get; private set; } = string.Empty;
        public string Username { get; private set; } = string.Empty;
        public string PasswordHash { get; private set; } = string.Empty;
        public string Rol { get; private set; } = "Administrador"; // Administrador, Cajero, etc.
        public bool Activo { get; private set; } = true;

        // Campo de auditoría muy útil en la vida real
        public DateTime FechaCreacion { get; private set; } = DateTime.UtcNow;

        // Relación con las ventas realizadas por este usuario
        private readonly List<VentaCabecera> _ventas = new();
        public IReadOnlyCollection<VentaCabecera> Ventas => _ventas.AsReadOnly();

        // 1. Constructor para registrar un nuevo usuario obligatoriamente con sus datos base
        private Usuario(string nombreCompleto, string username, string passwordHash, string rol = "Cajero",bool activo = true)
        {
            NombreCompleto = nombreCompleto;
            Username = username;
            PasswordHash = passwordHash;
            Rol = rol;
            Activo = activo;
            FechaCreacion = DateTime.UtcNow;
        }

        // 2. Constructor protegido obligatorio para que Entity Framework Core lea de la BD
        private Usuario() { }

        public static Usuario Crear(
            string nombreCompleto,
            string username,
            string passwordHash,
            string rol = "Cajero",
            bool activo = true)
        {
            ValidarDatosBase(nombreCompleto, rol);

            if (string.IsNullOrWhiteSpace(username))
                throw new ArgumentException("El nombre de usuario es obligatorio.", nameof(username));

            if (string.IsNullOrWhiteSpace(passwordHash))
                throw new ArgumentException("La contraseña cifrada es obligatoria.", nameof(passwordHash));

            return new Usuario(
                nombreCompleto.Trim(),
                username.Trim(),
                passwordHash,
                rol.Trim(),
                activo);
        }

        public void ActualizarInformacion(string nombreCompleto, string rol, bool activo)
        {
            ValidarDatosBase(nombreCompleto, rol);
            NombreCompleto = nombreCompleto.Trim();
            Rol = rol.Trim();
            Activo = activo;
        }

        public void CambiarPassword(string nuevoPasswordHash)
        {
            if (string.IsNullOrWhiteSpace(nuevoPasswordHash))
                throw new ArgumentException("La nueva contraseña cifrada es obligatoria.", nameof(nuevoPasswordHash));

            PasswordHash = nuevoPasswordHash;
        }

        public void CambiarEstado(bool estado)
        {
            Activo = estado;
        }

        private static void ValidarDatosBase(string nombreCompleto, string rol)
        {
            if (string.IsNullOrWhiteSpace(nombreCompleto))
                throw new ArgumentException("El nombre completo es obligatorio.", nameof(nombreCompleto));

            if (string.IsNullOrWhiteSpace(rol))
                throw new ArgumentException("El rol del usuario es obligatorio.", nameof(rol));
        }
    }
}