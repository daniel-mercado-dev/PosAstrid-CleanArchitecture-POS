using MediatR;
using PosAstrid.Domain.Abstractions;
using PosAstrid.Domain.Events;

namespace PosAstrid.Application.Features.Ventas.EventHandlers
{
    public class VentaRegistradaHandler : INotificationHandler<VentaRegistradaDomainEvent>
    {
        private readonly ITicketPrintQueue _cola;

        public VentaRegistradaHandler(ITicketPrintQueue cola)
        {
            _cola = cola;
        }

        public async Task Handle(VentaRegistradaDomainEvent notification, CancellationToken cancellationToken)
        {
            await _cola.EncolarAsync(new TicketPrintJob(notification.VentaId), cancellationToken);
            Console.WriteLine($"[ENCOLADO] Venta {notification.VentaId} enviada a la cola de impresión.");
        }
    }
}