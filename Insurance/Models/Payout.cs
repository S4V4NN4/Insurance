using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Insurance.Models
{
    public class Payout
    {
        [Key] public int payout_id { get; set; }
        public int expertise_id { get; set; }
        public int provider_id { get; set; }
        public decimal payout_amount { get; set; }
        public DateTime payout_date { get; set; }
        public string payout_type { get; set; }

        [ForeignKey("expertise_id")] public Expertise Expertise { get; set; }
        [ForeignKey("provider_id")] public Provider Provider { get; set; }
    }
}
