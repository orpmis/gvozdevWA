using Microsoft.EntityFrameworkCore;
using RetroGamesApi.Models;

namespace RetroGamesApi.Data
{
	public class AppDbContext : DbContext
	{
		public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
		{
		}

		public DbSet<Game> Games { get; set; }

		protected override void OnModelCreating(ModelBuilder modelBuilder)
		{
			base.OnModelCreating(modelBuilder);

			modelBuilder.Entity<Game>(entity =>
			{
				entity.Property(e => e.Title)
					.IsRequired()
					.HasMaxLength(200);

				entity.Property(e => e.Platform)
					.IsRequired()
					.HasMaxLength(50);

				entity.Property(e => e.Genre)
					.IsRequired()
					.HasMaxLength(50);

				entity.Property(e => e.Rating)
					.IsRequired()
					.HasPrecision(3, 1);

				entity.Property(e => e.CreatedAt);

				entity.HasIndex(e => e.Title);
				entity.HasIndex(e => e.Platform);
				entity.HasIndex(e => e.Rating);
			});
		}
	}
}
