using Microsoft.EntityFrameworkCore;

using PosAstrid.Domain.Abstractions;
using PosAstrid.Domain.Entities;
using PosAstrid.Domain.Repositories;

namespace PosAstrid.Infrastructure.Services;

public sealed record VentaItemInput(int? ProductoId, string Producto, int Cantidad, decimal Precio);

public sealed record RegistrarVentaInput(
    int UsuarioId,
    string MetodoPago,
    int? ClienteId,
    IReadOnlyList<VentaItemInput> Items);

public sealed record RegistrarVentaResultado(
    bool Exito,
    int StatusCode,
    string Mensaje,
    int? Turno = null,
    decimal? Total = null
);

public sealed class RegistrarVentaService
{
    private readonly IVentaRepository _ventas;
    private readonly IUnitOfWork _unitOfWork;

    public RegistrarVentaService(IVentaRepository ventas, IUnitOfWork unitOfWork)
    {
        _ventas = ventas;
        _unitOfWork = unitOfWork;
    }

  public async Task<RegistrarVentaResultado> EjecutarAsync(RegistrarVentaInput input, CancellationToken ct)
{
    try
    {
        if (input.Items is null || input.Items.Count == 0)
            return new RegistrarVentaResultado(false, 400, "La venta no tiene items.");

        var venta = VentaCabecera.Crear(input.UsuarioId, input.MetodoPago, input.ClienteId);

        foreach (var item in input.Items)
            venta.AgregarDetalle(item.ProductoId, item.Producto, item.Cantidad, item.Precio);

        await _ventas.AddAsync(venta, ct);
        await _unitOfWork.SaveChangesAsync(ct);   // EF asigna el Id

        venta.MarcarRegistrada();                 // evento con Id y total reales
        await _unitOfWork.SaveChangesAsync(ct);   // publica el evento al handler

        return new RegistrarVentaResultado(true, 200, "Venta registrada.", venta.Id, venta.MontoTotal);
    }
    catch (ArgumentException ex)
    {
        return new RegistrarVentaResultado(false, 400, ex.Message);
    }
    catch (DbUpdateException)
    {
        return new RegistrarVentaResultado(false, 400, "No se pudo guardar. Verifica que el usuario, cliente o producto existan.");
    }
}
}