using Microsoft.EntityFrameworkCore;
using RetroGamesApi.Data;
using RetroGamesApi.Services;

namespace RetroGamesApi
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            var cs = Environment.GetEnvironmentVariable("ConnectionStrings_DefaultConnection");

            builder.Services.AddDbContext<AppDbContext>(opt => opt.UseNpgsql(cs));

            // DI scope.
			builder.Services.AddScoped<IGameService, GameService>();

            // CORS
			builder.Services.AddCors(options =>
			{
				options.AddPolicy("AllowAll",
					policy =>
					{
						policy.AllowAnyOrigin()
							  .AllowAnyMethod()
							  .AllowAnyHeader();
					});
			});

			builder.Services.AddControllers();
            // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();

            var app = builder.Build();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

			app.UseCors("AllowAll");
			app.UseHttpsRedirection();

            app.UseAuthorization();


            app.MapControllers();

            app.Run();
        }
    }
}
