using Insurance.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;

namespace Insurance.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ClientController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ClientController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("my-detailed-info")]
        [Authorize(Roles = "Client,client")]
        public async Task<IActionResult> GetMyDetailedInfo()
        {
            try
            {
                var username = User.FindFirst(System.Security.Claims.ClaimTypes.Name)?.Value ?? User.Identity?.Name;
                if (string.IsNullOrEmpty(username)) return Unauthorized("Не удалось определить пользователя");

                var userRecord = await _context.User.FirstOrDefaultAsync(u => u.username == username);
                if (userRecord == null) return NotFound("Пользователь не найден");

                var client = await _context.Client.FirstOrDefaultAsync(c => c.user_id == userRecord.user_id);

                if (client == null) return NotFound("Профиль клиента не найден в системе");

                var policies = await _context.Policy
                    .Where(p => p.client_id == client.client_id)
                    .Select(p => new
                    {
                        p.policy_id,
                        p.start_date,
                        p.end_date,
                        p.status,
                        ClientName = p.Client != null ? p.Client.full_name : "Не указано",
                        Services = _context.InsuranceService
                            .Where(s => s.policy_id == p.policy_id)
                            .Select(s => new
                            {
                                s.service_name,
                                s.cost,
                                ObjectType = s.InsuredObject != null ? s.InsuredObject.object_type : "Объект",
                                ObjectDescription = s.InsuredObject != null ? s.InsuredObject.description : "",
                                Claims = _context.Claim
                                    .Where(c => c.service_id == s.service_id)
                                    .Select(c => new
                                    {
                                        c.claim_date,
                                        c.claim_status,
                                        c.description
                                    }).ToList()
                            }).ToList()
                    })
                    .ToListAsync();

                return Ok(policies);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Внутренняя ошибка сервера: {ex.Message}");
            }
        }
    }
}