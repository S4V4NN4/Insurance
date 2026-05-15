using System.ComponentModel.DataAnnotations;

namespace Insurance.Models
{
    public class Provider
    {
        [Key] public int provider_id { get; set; }
        public string provider_name { get; set; }
        public string provider_license { get; set; }
        public string provider_type { get; set; }
    }
}
