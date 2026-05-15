using Insurance.Data;
using Insurance.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

[Route("api/[controller]")]
[ApiController]
public class AuthorizationController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly IConfiguration _configuration;

    public AuthorizationController(AppDbContext context, IConfiguration configuration)
    {
        _context = context;
        _configuration = configuration;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginInfo login)
    {
        var user = await _context.User.FirstOrDefaultAsync(u => u.username == login.username);

        if (user == null || !BCrypt.Net.BCrypt.Verify(login.password, user.password_hash))
        {
            return Unauthorized("Неверный логин или пароль");
        }

        var secretKey = _configuration["JwtSettings:SecretKey"];
        var key = Encoding.ASCII.GetBytes(secretKey);

        var tokenHandler = new JwtSecurityTokenHandler();
        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(new[] 
            { 
                new System.Security.Claims.Claim(ClaimTypes.Name, user.username),
                new System.Security.Claims.Claim(ClaimTypes.Role, user.role) 
            }),
            Expires = DateTime.UtcNow.AddDays(7),
            SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
        };

        var token = tokenHandler.CreateToken(tokenDescriptor);
        var tokenString = tokenHandler.WriteToken(token);

        return Ok(new
        {
            Username = user.username,
            Role = user.role,
            Token = tokenString
        });
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegInfo regInfo)
    {
        if (!string.Equals(regInfo.role, "Client", StringComparison.OrdinalIgnoreCase))
        {
            var currentUserRole = User.FindFirst(ClaimTypes.Role)?.Value;
            if (currentUserRole != "Admin")
            {
                return StatusCode(403, "Недостаточно прав.");
            }
        }

        bool loginTaken = await _context.User.AnyAsync(u => u.username == regInfo.username);
        if (loginTaken) return BadRequest("Этот логин уже занят другим пользователем.");

        Client? clientToLink = null;

        if (string.Equals(regInfo.role, "Client", StringComparison.OrdinalIgnoreCase))
        {
            if (string.IsNullOrEmpty(regInfo.email)) return BadRequest("Для регистрации клиента необходим Email.");

            clientToLink = await _context.Client.FirstOrDefaultAsync(c => c.email == regInfo.email);

            if (clientToLink == null)
            {
                return BadRequest("Клиент с такой почтой не найден в базе. Пожалуйста, обратитесь в офис для заключения договора.");
            }

            if (clientToLink.user_id != null)
            {
                return BadRequest("К данному клиенту уже привязан аккаунт на сайте.");
            }
        }

        var newUser = new User
        {
            username = regInfo.username,
            password_hash = BCrypt.Net.BCrypt.HashPassword(regInfo.password),
            role = regInfo.role
        };

        _context.User.Add(newUser);

        await _context.SaveChangesAsync();

        if (clientToLink != null)
        {
            clientToLink.user_id = newUser.user_id;
            _context.Client.Update(clientToLink);
            await _context.SaveChangesAsync();
        }

        return Ok(new { message = "Регистрация прошла успешно!" });
    }

    [HttpGet("menu")]
    [Authorize]
    public IActionResult GetMenu()
    {
        var role = User.FindFirst(ClaimTypes.Role)?.Value;

        if (string.IsNullOrEmpty(role)) return Unauthorized();

        var menu = new List<MenuItem>();

        switch (role.ToLower())
        {
            case "admin":
                menu.Add(new MenuItem { Title = "Регистрация сотрудников", Icon = "UserAddOutlined", Link = "/staff-register", Desc = "Создать учетную запись", Type = "transport" });
                menu.Add(new MenuItem { Title = "Управление пользователями", Icon = "SolutionOutlined", Link = "/users", Desc = "Контроль доступа", Type = "realty" });
                menu.Add(new MenuItem { Title = "Реестр выплат", Icon = "DollarOutlined", Link = "/payouts", Desc = "Финансовая отчетность", Type = "health" });
                menu.Add(new MenuItem { Title = "Аналитика", Icon = "BarChartOutlined", Link = "/stats", Desc = "Статистика компании", Type = "travel" });
                break;

            case "manager":
                menu.Add(new MenuItem { Title = "Клиенты", Icon = "UserOutlined", Link = "/clients", Desc = "Работа с базой", Type = "realty" });
                menu.Add(new MenuItem { Title = "Новый полис", Icon = "FileTextOutlined", Link = "/policies", Desc = "Оформление договора", Type = "transport" });
                menu.Add(new MenuItem { Title = "История оплат", Icon = "DollarOutlined", Link = "/payments", Desc = "Контроль транзакций", Type = "health" });
                break;

            case "client":
                menu.Add(new MenuItem { Title = "Мои страховки", Icon = "FileTextOutlined", Link = "/my-policies", Desc = "Список активных полисов", Type = "transport" });
                menu.Add(new MenuItem { Title = "Оплата онлайн", Icon = "DollarOutlined", Link = "/my-payments", Desc = "Быстрое продление", Type = "health" });
                menu.Add(new MenuItem { Title = "Служба поддержки", Icon = "CustomerServiceOutlined", Link = "/support", Desc = "Связь с оператором", Type = "realty" });
                break;
        }
        return Ok(menu);
    }

    [HttpGet("verify-role")]
    [Authorize]
    public IActionResult VerifyRole()
    {
        var role = User.FindFirst(System.Security.Claims.ClaimTypes.Role)?.Value;
        return Ok(new { Role = role });
    }
}