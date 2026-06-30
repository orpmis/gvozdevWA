using Microsoft.EntityFrameworkCore;
using RetroGamesApi.Data;
using RetroGamesApi.DTO.Requests;
using RetroGamesApi.DTO.Response;
using RetroGamesApi.Models;

namespace RetroGamesApi.Services
{
	public class GameService : IGameService
	{
		private readonly AppDbContext _context;

		public GameService(AppDbContext context)
		{
			_context = context;
		}

		public async Task<PagedResult<GameResponse>> GetAllGamesAsync(
			int page,
			int pageSize,
			string? sortBy,
			string? sortOrder,
			string? searchTerm)
		{
			var query = _context.Games.AsQueryable();

			if (!string.IsNullOrEmpty(searchTerm))
			{
				query = query.Where(g =>
					g.Title.Contains(searchTerm) ||
					g.Description!.Contains(searchTerm));
			}

			sortBy = sortBy?.ToLower() ?? "title";
			sortOrder = sortOrder?.ToLower() ?? "asc";

			query = sortBy switch
			{
				"title" => sortOrder == "asc"
					? query.OrderBy(g => g.Title)
					: query.OrderByDescending(g => g.Title),
				"rating" => sortOrder == "asc"
					? query.OrderBy(g => g.Rating)
					: query.OrderByDescending(g => g.Rating),
				"releaseyear" => sortOrder == "asc"
					? query.OrderBy(g => g.ReleaseYear)
					: query.OrderByDescending(g => g.ReleaseYear),
				"createdat" => sortOrder == "asc"
					? query.OrderBy(g => g.CreatedAt)
					: query.OrderByDescending(g => g.CreatedAt),
				_ => query.OrderBy(g => g.Title)
			};

			var totalCount = await query.CountAsync();

			var items = await query
				.Skip((page - 1) * pageSize)
				.Take(pageSize)
				.ToListAsync();

			var itemDtos = items.Select(g => new GameResponse
			{
				Id = g.Id,
				Title = g.Title,
				Platform = g.Platform,
				Genre = g.Genre,
				ReleaseYear = g.ReleaseYear,
				Rating = g.Rating,
				CoverImageUrl = g.CoverImageUrl,
				Description = g.Description,
				CreatedAt = g.CreatedAt,
				UpdatedAt = g.UpdatedAt
			}).ToList();

			return new PagedResult<GameResponse>
			{
				Items = itemDtos,
				Page = page,
				PageSize = pageSize,
				TotalCount = totalCount
			};
		}

		public async Task<GameResponse?> GetGameByIdAsync(Guid id)
		{
			var game = await _context.Games
				.FirstOrDefaultAsync(g => g.Id == id);

			if (game == null) return null;

			return new GameResponse
			{
				Id = game.Id,
				Title = game.Title,
				Platform = game.Platform,
				Genre = game.Genre,
				ReleaseYear = game.ReleaseYear,
				Rating = game.Rating,
				CoverImageUrl = game.CoverImageUrl,
				Description = game.Description,
				CreatedAt = game.CreatedAt,
				UpdatedAt = game.UpdatedAt
			};
		}

		public async Task<GameResponse> CreateGameAsync(CreateGameRequest request)
		{
			var game = new Game
			{
				Id = Guid.NewGuid(),
				Title = request.Title,
				Platform = request.Platform,
				Genre = request.Genre,
				ReleaseYear = request.ReleaseYear,
				Rating = request.Rating,
				CoverImageUrl = request.CoverImageUrl,
				Description = request.Description,
				CreatedAt = DateTime.UtcNow
			};

			_context.Games.Add(game);
			await _context.SaveChangesAsync();

			return new GameResponse
			{
				Id = game.Id,
				Title = game.Title,
				Platform = game.Platform,
				Genre = game.Genre,
				ReleaseYear = game.ReleaseYear,
				Rating = game.Rating,
				CoverImageUrl = game.CoverImageUrl,
				Description = game.Description,
				CreatedAt = game.CreatedAt,
				UpdatedAt = game.UpdatedAt
			};
		}

		public async Task<GameResponse?> UpdateGameAsync(Guid id, UpdateGameRequest request)
		{
			var game = await _context.Games.FindAsync(id);
			if (game == null) return null;

			if (!string.IsNullOrEmpty(request.Title))
				game.Title = request.Title;

			if (!string.IsNullOrEmpty(request.Platform))
				game.Platform = request.Platform;

			if (!string.IsNullOrEmpty(request.Genre))
				game.Genre = request.Genre;

			if (request.ReleaseYear.HasValue)
				game.ReleaseYear = request.ReleaseYear.Value;

			if (request.Rating.HasValue)
				game.Rating = request.Rating.Value;

			if (!string.IsNullOrEmpty(request.CoverImageUrl))
				game.CoverImageUrl = request.CoverImageUrl;

			if (!string.IsNullOrEmpty(request.Description))
				game.Description = request.Description;

			game.UpdatedAt = DateTime.UtcNow;

			await _context.SaveChangesAsync();

			return new GameResponse
			{
				Id = game.Id,
				Title = game.Title,
				Platform = game.Platform,
				Genre = game.Genre,
				ReleaseYear = game.ReleaseYear,
				Rating = game.Rating,
				CoverImageUrl = game.CoverImageUrl,
				Description = game.Description,
				CreatedAt = game.CreatedAt,
				UpdatedAt = game.UpdatedAt
			};
		}

		public async Task<bool> DeleteGameAsync(Guid id)
		{
			var game = await _context.Games.FindAsync(id);
			if (game == null) return false;

			_context.Games.Remove(game);
			await _context.SaveChangesAsync();

			return true;
		}
	}
}
