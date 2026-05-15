using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Insurance.Models
{
    [Table("insured_object")]
    public class InsuredObject
    {
        [Key] public int object_id { get; set; }
        public string object_type { get; set; }
        public string description { get; set; }
    }
}
