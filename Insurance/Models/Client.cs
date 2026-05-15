using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Insurance.Models
{
    public class Client
    {
        [Key] public int client_id { get; set; }
        public int? user_id { get; set; }
        public string full_name { get; set; }
        public DateTime join_date { get; set; }
        public string address { get; set; }
        public string email { get; set; }
        [ForeignKey("user_id")] public User User { get; set; }
    }
}
