

using EMS.Interfaces;
using EMS.Repositories;
using EMS.CommandHandlers;
using EMS.QueryHandlers;
using EMS.Data;
using Microsoft.EntityFrameworkCore;
using EMS.Services;


namespace EMS
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.
           

            builder.Services.AddControllers();
            
           

            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();
            builder.Services.AddScoped<AddEmployeeHandler>();
            builder.Services.AddScoped<UpdateEmployeeHandler>();
            builder.Services.AddScoped<DeleteEmployeeHandler>();
            builder.Services.AddScoped<GetAllEmployeesHandler>();
            builder.Services.AddScoped<GetEmployeeByIdHandler>();
            builder.Services.AddScoped<IEmployeeRepository, EmployeeRepository>();
            builder.Services.AddScoped<IEmployeeService, EmployeeService>();
            builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        ServerVersion.AutoDetect(builder.Configuration.GetConnectionString("DefaultConnection"))
    ));
            builder.Services.AddCors(options =>
            {
                options.AddPolicy("AllowAll",
                    policy => policy.AllowAnyOrigin()
                                    .AllowAnyMethod()
                                    .AllowAnyHeader());
            });

            
            var app = builder.Build();
            

            app.UseSwagger();
            app.UseSwaggerUI();


           

            app.UseHttpsRedirection();

            app.UseCors("AllowAll");

            app.UseAuthorization();


            app.MapControllers();

            app.Run();
        }
    }
}
