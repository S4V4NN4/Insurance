using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Insurance.Models
{
    public class Policy
    {
        [Key] public int policy_id { get; set; }
        public int client_id { get; set; }
        public DateTime start_date { get; set; }
        public DateTime end_date { get; set; }
        public string status { get; set; }

        [ForeignKey("client_id")] public Client Client { get; set; }
    }
}
