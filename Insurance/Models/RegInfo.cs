using System.ComponentModel.DataAnnotations;

namespace Insurance.Models
{
    public class RegInfo
    {
        public string username { get; set; }
        public string email { get; set; }
        public string password { get; set; }
        public string role { get; set; }
    }
}
