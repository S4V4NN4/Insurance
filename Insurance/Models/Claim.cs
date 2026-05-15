using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;


namespace Insurance.Models
{
    public class Claim
    {
        [Key] public int claim_id { get; set; }
        public int service_id { get; set; }
        public DateTime claim_date { get; set; }
        public string claim_status { get; set; }
        public string description { get; set; }

        [ForeignKey("service_id")] public InsuranceService InsuranceService { get; set; }
    }
}
