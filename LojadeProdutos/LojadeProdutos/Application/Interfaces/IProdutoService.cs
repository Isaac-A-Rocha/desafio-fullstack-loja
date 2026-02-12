using LojadeProdutos.Application.DTOs;

namespace LojadeProdutos.Application.Interfaces
{
    public interface IProdutoService
    {
        Task<IEnumerable<ProdutoResponseDto>> ObterTodosAsync(string? categoria, bool? ativo);
        Task<ProdutoResponseDto?> ObterPorIdAsync(Guid id);
        Task<ProdutoResponseDto> CriarAsync(CriarProdutoDto dto);
        Task AtualizarAsync(Guid id, AtualizarProdutoDto dto);
        Task RemoverAsync(Guid id);
        Task<IEnumerable<string>> ObterCategoriasAsync();
    }
}
