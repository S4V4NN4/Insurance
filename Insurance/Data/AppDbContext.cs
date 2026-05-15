using Insurance.Models;
using Microsoft.EntityFrameworkCore;

namespace Insurance.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Client> Client { get; set; }
        public DbSet<Claim> Claim { get; set; }
        public DbSet<Expertise> Expertise { get; set; }
        public DbSet<InsuranceService> InsuranceService { get; set; }
        public DbSet<InsuredObject> InsuredObject { get; set; }
        public DbSet<Payment> Payment { get; set; }
        public DbSet<Payout> Payout { get; set; }
        public DbSet<Policy> Policy { get; set; }
        public DbSet<Provider> Provider { get; set; }
        public DbSet<User> User { get; set; }
    }
}
