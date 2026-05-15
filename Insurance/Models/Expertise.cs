using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Insurance.Models
{
    public class Expertise
    {
        [Key] public int expertise_id { get; set; }
        public int claim_id { get; set; }
        public DateTime expertise_date { get; set; }
        public string expertise_info { get; set; }
        public decimal total_amount { get; set; }

        [ForeignKey("claim_id")] public Claim Claim { get; set; }
    }
}
