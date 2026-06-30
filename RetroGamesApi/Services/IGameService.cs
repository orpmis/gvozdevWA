using RetroGamesApi.DTO.Response;
using RetroGamesApi.DTO.Requests;

namespace RetroGamesApi.Services
{
	// Service Layer .
	public interface IGameService
	{
		Task<PagedResult<GameResponse>> GetAllGamesAsync(
			int page,
			int pageSize,
			string? sortBy,
			string? sortOrder,
			string? searchTerm);

		Task<GameResponse?> GetGameByIdAsync(Guid id);

		Task<GameResponse> CreateGameAsync(CreateGameRequest request);

		Task<GameResponse?> UpdateGameAsync(Guid id, UpdateGameRequest request);

		Task<bool> DeleteGameAsync(Guid id);
	}
}
