namespace RetroGamesApi.DTO.Requests
{
	public class UpdateGameRequest
	{
		public string? Title { get; set; }
		public string? Platform { get; set; }
		public string? Genre { get; set; }
		public int? ReleaseYear { get; set; }
		public double? Rating { get; set; }
		public string? CoverImageUrl { get; set; }
		public string? Description { get; set; }
	}
}
