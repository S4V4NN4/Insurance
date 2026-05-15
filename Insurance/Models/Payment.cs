using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Insurance.Models
{
    public class Payment
    {
        [Key] public int payment_id { get; set; }
        public int policy_id { get; set; }
        public DateTime payment_date { get; set; }
        public decimal payment_amount { get; set; }

        [ForeignKey("policy_id")] public Policy Policy { get; set; }
    }
}
