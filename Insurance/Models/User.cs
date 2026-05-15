using System.ComponentModel.DataAnnotations;

namespace Insurance.Models
{
    public class User
    {
        [Key] public int user_id { get; set; }
        public string username { get; set; }
        public string password_hash { get; set; }
        public string role { get; set; }
    }
}
