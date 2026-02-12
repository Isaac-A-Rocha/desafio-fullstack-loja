using LojadeProdutos.Application.DTOs;
using LojadeProdutos.Application.Interfaces;
using LojadeProdutos.Domain.Entities;

namespace LojadeProdutos.Application.Services
{
    public class ProdutoService : IProdutoService
    {
        private readonly IProdutoRepository _repository;

        public ProdutoService(IProdutoRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<ProdutoResponseDto>> ObterTodosAsync(string? categoria, bool? ativo)
        {
            var produtos = await _repository.ObterTodosAsync();

            if (ativo.HasValue)
                produtos = produtos.Where(p => p.Ativo == ativo.Value);
            else
                produtos = produtos.Where(p => p.Ativo);

            if (!string.IsNullOrWhiteSpace(categoria))
                produtos = produtos.Where(p => p.Categoria == categoria);

            return produtos.Select(MapToResponse);
        }



        public async Task<ProdutoResponseDto?> ObterPorIdAsync(Guid id)
        {
            var produto = await _repository.ObterPorIdAsync(id);
            if (produto == null) return null;
            return MapToResponse(produto);
        }

        public async Task<IEnumerable<string>> ObterCategoriasAsync()
        {
            var produtos = await _repository.ObterTodosAsync();

            return produtos
                .Where(p => p.Ativo)
                .Select(p => p.Categoria)
                .Distinct()
                .ToList();
        }

        public async Task<ProdutoResponseDto> CriarAsync(CriarProdutoDto dto)
        {
            var produto = new Produto(
                dto.Nome,
                dto.Descricao,
                dto.Preco,
                dto.Estoque,
                dto.Categoria,
                dto.ImagemUrl
            );

            await _repository.AdicionarAsync(produto);

            return MapToResponse(produto);
        }

        public async Task AtualizarAsync(Guid id, AtualizarProdutoDto dto)
        {
            var produto = await _repository.ObterPorIdAsync(id);
            if (produto == null) throw new Exception("Produto não encontrado");

            
            produto.AtualizarDados(dto.Nome, dto.Descricao, dto.Preco, dto.Estoque, dto.Categoria, dto.ImagemUrl);

            
            if (dto.Ativo && !produto.Ativo)
            {
                produto.Ativar(); 
            }
            else if (!dto.Ativo && produto.Ativo)
            {
                produto.Desativar();
            }

            await _repository.AtualizarAsync(produto);
        }

        public async Task RemoverAsync(Guid id)
        {
            var produto = await _repository.ObterPorIdAsync(id);
            if (produto == null) return;

            produto.Desativar();
            await _repository.AtualizarAsync(produto);
        }

        private static ProdutoResponseDto MapToResponse(Produto produto)
        {
            return new ProdutoResponseDto
            {
                Id = produto.Id,
                Nome = produto.Nome,
                Descricao = produto.Descricao,
                Preco = produto.Preco,
                Estoque = produto.Estoque,
                Categoria = produto.Categoria,
                ImagemUrl = produto.ImagemUrl,
                Ativo = produto.Ativo
            };
        }
    }
}
