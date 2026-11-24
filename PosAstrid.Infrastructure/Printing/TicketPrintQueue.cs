using System.Threading.Channels;
using PosAstrid.Domain.Abstractions;
using Microsoft.Extensions.Configuration;
namespace PosAstrid.Infrastructure.Printing;

public sealed class TicketPrintQueue : ITicketPrintQueue
{
    private readonly Channel<TicketPrintJob> _channel;

    public TicketPrintQueue(IConfiguration config)
    {


var capacidad = int.TryParse(config["CapacidadCola"], out var c) && c > 0 ? c : 200;
 Console.WriteLine($"Capacidad cola: {capacidad}");
_channel = Channel.CreateBounded<TicketPrintJob>(new BoundedChannelOptions(capacidad)
        {
            FullMode = BoundedChannelFullMode.Wait
        });
    }

    public ChannelReader<TicketPrintJob> Reader => _channel.Reader;

    public ValueTask EncolarAsync(TicketPrintJob job, CancellationToken ct = default)
        => _channel.Writer.WriteAsync(job, ct);
}