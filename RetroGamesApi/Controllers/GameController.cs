using Microsoft.AspNetCore.Mvc;
using RetroGamesApi.DTO.Requests;
using RetroGamesApi.Services;

namespace RetroGamesApi.Controllers
{
	[ApiController]
	[Route("api/[controller]")]
	public class GameController : ControllerBase
	{
		private readonly IGameService _gameService;

		public GameController(IGameService gameService)
		{
			_gameService = gameService;
		}

		/// <summary>
		/// Получить список игр с пагинацией, сортировкой и поиском
		/// </summary>
		[HttpGet]
		public async Task<IActionResult> GetAll(
			[FromQuery] int page = 1,
			[FromQuery] int pageSize = 10,
			[FromQuery] string? sortBy = "title",
			[FromQuery] string? sortOrder = "asc",
			[FromQuery] string? search = null)
		{
			if (page < 1) page = 1;
			if (pageSize < 1) pageSize = 10;
			if (pageSize > 50) pageSize = 50;

			var result = await _gameService.GetAllGamesAsync(page, pageSize, sortBy, sortOrder, search);
			return Ok(result);
		}

		/// <summary>
		/// Получить игру по ID
		/// </summary>
		[HttpGet("{id}")]
		public async Task<IActionResult> GetById(Guid id)
		{
			var game = await _gameService.GetGameByIdAsync(id);
			if (game == null)
				return NotFound($"Игра с ID {id} не найдена");

			return Ok(game);
		}

		/// <summary>
		/// Создать новую игру
		/// </summary>
		[HttpPost]
		public async Task<IActionResult> Create([FromBody] CreateGameRequest request)
		{
			try
			{
				var game = await _gameService.CreateGameAsync(request);
				return CreatedAtAction(nameof(GetById), new { id = game.Id }, game);
			}
			catch (Exception ex)
			{
				return BadRequest(new { error = ex.Message });
			}
		}

		/// <summary>
		/// Обновить игру
		/// </summary>
		[HttpPut("{id}")]
		public async Task<IActionResult> Update(Guid id, [FromBody] UpdateGameRequest request)
		{
			var game = await _gameService.UpdateGameAsync(id, request);
			if (game == null)
				return NotFound($"Игра с ID {id} не найдена");

			return Ok(game);
		}

		/// <summary>
		/// Удалить игру
		/// </summary>
		[HttpDelete("{id}")]
		public async Task<IActionResult> Delete(Guid id)
		{
			var result = await _gameService.DeleteGameAsync(id);
			if (!result)
				return NotFound($"Игра с ID {id} не найдена");

			return NoContent();
		}
	}
}
