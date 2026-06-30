using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace RetroGamesApi.Models
{
	[Table("games")]
	public class Game
	{
		[Column("id")]
		public Guid Id { get; set; }

		[Column("title")]
		public string Title { get; set; } = string.Empty;

		[Column("platform")]
		public string Platform { get; set; } = string.Empty;

		[Column("genre")]
		public string Genre { get; set; } = string.Empty;

		[Column("releaseyear")]
		public int ReleaseYear { get; set; }

		[Column("rating")]
		public double Rating { get; set; }

		[Column("coverimageurl")]
		public string? CoverImageUrl { get; set; }

		[Column("description")]
		public string? Description { get; set; }

		[Column("createdat")]
		public DateTime CreatedAt { get; set; }

		[Column("updatedat")]
		public DateTime? UpdatedAt { get; set; }
	}
}
