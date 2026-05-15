using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Insurance.Models
{
    [Table("insurance_service")]
    public class InsuranceService
    {
        [Key] public int service_id { get; set; }
        public int policy_id { get; set; }
        public int object_id { get; set; }
        public string service_name { get; set; }
        public decimal cost { get; set; }

        [ForeignKey("policy_id")] public Policy Policy { get; set; }
        [ForeignKey("object_id")] public InsuredObject InsuredObject { get; set; }
    }
}
