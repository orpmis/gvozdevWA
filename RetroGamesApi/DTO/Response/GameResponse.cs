namespace RetroGamesApi.DTO.Response
{
	public class GameResponse
	{
		public Guid Id { get; set; }
		public string Title { get; set; } = string.Empty;
		public string Platform { get; set; } = string.Empty;
		public string Genre { get; set; } = string.Empty;
		public int ReleaseYear { get; set; }
		public double Rating { get; set; }
		public string? CoverImageUrl { get; set; }
		public string? Description { get; set; }
		public DateTime CreatedAt { get; set; }
		public DateTime? UpdatedAt { get; set; }
	}
}
