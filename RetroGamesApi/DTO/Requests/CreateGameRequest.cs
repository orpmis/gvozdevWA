namespace RetroGamesApi.DTO.Requests
{
	public class CreateGameRequest
	{
		public string Title { get; set; } = string.Empty;
		public string Platform { get; set; } = string.Empty;
		public string Genre { get; set; } = string.Empty;
		public int ReleaseYear { get; set; }
		public double Rating { get; set; }
		public string? CoverImageUrl { get; set; }
		public string? Description { get; set; }
	}
}
