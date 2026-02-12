namespace LojadeProdutos.Domain.Entities
{
    public class Produto
    {
        public Guid Id { get; private set; }
        public string Nome { get; private set; } = null!;
        public string? Descricao { get; private set; }
        public decimal Preco { get; private set; }
        public int Estoque { get; private set; }
        public string Categoria { get; private set; } = null!;
        public string? ImagemUrl { get; private set; }
        public bool Ativo { get; private set; }
        public DateTime DataCadastro { get; private set; }

        protected Produto() { }

        public Produto(string nome, string? descricao, decimal preco, int estoque, string categoria, string? imagemUrl)
        {
            Id = Guid.NewGuid();
            DataCadastro = DateTime.UtcNow;
            Ativo = true;

            AtualizarDados(nome, descricao, preco, estoque, categoria, imagemUrl);
        }

        public void AtualizarDados(string nome, string? descricao, decimal preco, int estoque, string categoria, string? imagemUrl)
        {
            if (string.IsNullOrWhiteSpace(nome))
                throw new ArgumentException("Nome é obrigatório.");

            if (preco <= 0)
                throw new ArgumentException("Preço deve ser maior que zero.");

            if (estoque < 0)
                throw new ArgumentException("Estoque não pode ser negativo.");

            Nome = nome;
            Descricao = descricao;
            Preco = preco;
            Estoque = estoque;
            Categoria = categoria;
            ImagemUrl = imagemUrl;
        }
        public void Desativar()
        {
            Ativo = false;
        }

        public void Ativar()
        {
            Ativo = true;
        }

    }
}
