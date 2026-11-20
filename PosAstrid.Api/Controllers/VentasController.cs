using Microsoft.AspNetCore.Mvc;
using PosAstrid.Api.DTOs;
using PosAstrid.Domain.Repositories;
using PosAstrid.Infrastructure.Services;

namespace PosAstrid.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class VentasController : ControllerBase
{
    private readonly RegistrarVentaService _registrarVenta;
    private readonly IVentaRepository _ventas;

    public VentasController(RegistrarVentaService registrarVenta, IVentaRepository ventas)
    {
        _registrarVenta = registrarVenta;
        _ventas = ventas;
    }

    [HttpPost]
    public async Task<IActionResult> Registrar(RegistrarVentaRequest request, CancellationToken ct)
    {
        var items = (request.Items ?? [])
            .Select(i => new VentaItemInput(i.ProductoId, i.Producto, i.Cantidad, i.Precio))
            .ToList();

        var input = new RegistrarVentaInput(
            request.UsuarioId,
            request.MetodoPago,
            request.ClienteId,
            items
        );

        var resultado = await _registrarVenta.EjecutarAsync(input, ct);

        if (!resultado.Exito)
            return StatusCode(resultado.StatusCode, new { success = false, mensaje = resultado.Mensaje });

        return Ok(new { success = true, turno = resultado.Turno, total = resultado.Total });
    }

    [HttpGet]
    public async Task<IActionResult> ObtenerTodas(CancellationToken ct)
    {
        var ventas = await _ventas.GetAllAsync(ct);

        var resultado = ventas.Select(v => new
        {
            v.Id,
            v.UsuarioId,
            v.ClienteId,
            v.MetodoPago,
            v.MontoTotal,
            Items = v.Detalles.Select(d => new
            {
                d.Id,
                d.ProductoId,
                d.ProductoNombre,
                d.Cantidad,
                d.PrecioUnitario
            })
        });

        return Ok(resultado);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> ObtenerPorId(int id, CancellationToken ct)
    {
        var venta = await _ventas.GetByIdAsync(id, ct);

        if (venta is null)
            return NotFound(new { success = false, mensaje = $"No se encontró la venta con ID {id}." });

        return Ok(new
        {
            venta.Id,
            venta.UsuarioId,
            venta.ClienteId,
            venta.MetodoPago,
            venta.MontoTotal,
            Items = venta.Detalles.Select(d => new
            {
                d.Id,
                d.ProductoId,
                d.Producto,
                d.Cantidad,
                d.PrecioUnitario
            })
        });
    }
}