using LojadeProdutos.Domain.Entities;
using Microsoft.EntityFrameworkCore;


namespace LojadeProdutos.Infrastructure.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Produto> Produtos => Set<Produto>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Produto>(entity =>
            {
                entity.HasKey(p => p.Id);

                entity.Property(p => p.Nome)
                      .IsRequired()
                      .HasMaxLength(100);

                entity.Property(p => p.Descricao)
                      .HasMaxLength(500);

                entity.Property(p => p.Preco)
                      .HasPrecision(18, 2);

                entity.Property(p => p.Estoque)
                      .IsRequired();

                entity.Property(p => p.Categoria)
                      .IsRequired()
                      .HasMaxLength(50);

                entity.Property(p => p.ImagemUrl)
                      .HasMaxLength(300);

                entity.Property(p => p.Ativo)
                      .IsRequired();

                entity.Property(p => p.DataCadastro)
                      .IsRequired();
            });

        }
    }
}
