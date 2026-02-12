using LojadeProdutos.Application.DTOs;
using LojadeProdutos.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace LojadeProdutos.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProdutosController : ControllerBase
    {
        private readonly IProdutoService _service;

        public ProdutosController(IProdutoService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProdutoResponseDto>>> ObterTodos(
            [FromQuery] string? categoria,
            [FromQuery] bool? ativo)
        {
            var produtos = await _service.ObterTodosAsync(categoria, ativo);
            return Ok(produtos);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ProdutoResponseDto>> ObterPorId(Guid id)
        {
            var produto = await _service.ObterPorIdAsync(id);
            if (produto == null) return NotFound();
            return Ok(produto);
        }

        [HttpGet("categorias")]
        public async Task<ActionResult<IEnumerable<string>>> ObterCategorias()
        {
            var categorias = await _service.ObterCategoriasAsync();
            return Ok(categorias);
        }

        [HttpPost]
        public async Task<ActionResult<ProdutoResponseDto>> Criar([FromBody] CriarProdutoDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var produto = await _service.CriarAsync(dto);

            return CreatedAtAction(
                nameof(ObterPorId),
                new { id = produto.Id },
                produto
            );
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Atualizar(Guid id, [FromBody] AtualizarProdutoDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            await _service.AtualizarAsync(id, dto);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Remover(Guid id)
        {
            await _service.RemoverAsync(id);
            return NoContent();
        }
    }
}
